import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Own, Row, Status } from '../types'

// Signalman's panels: a Task board above the parent's prompt, a This task line
// above each child's, and sidebar titles, all at no token cost. Roles come from
// STATE (D-22): the parent runs in the project's main folder, a child in a
// worktree that holds `.claude/signalman/tasks/<id>/`. Anywhere else, or in a
// project without a Signalman profile, the module does nothing.

const STATUS_LINE = /^(🟠|🔵|🔴|🟢|💬) ([A-Z][A-Z /]*[A-Z]) · (.+)$/u
const FINISHED = /^(DONE|STOPPED|ARCHIVED|CLOSED)\b/i
const PARENT_ONLY = ['LIVE ON DEV', 'MERGED', 'LIVE ON STABLE']
const STATES: [string, string][] = [
  ['AWAITING YOUR REVIEW', '🔵'],
  ['PR READY', '🔵'],
  ['IN PROGRESS', '🟠'],
  ['CHANGES REQUESTED', '🟠'],
  ['NOT LIVE / BLOCKED', '🔴'],
  ['BLOCKED', '🔴'],
  ['LIVE ON DEV', '🟢'],
  ['MERGED', '🟢'],
  ['LIVE ON STABLE', '🟢'],
  ['DISCUSSING', '💬'],
]
const LOOK: Record<string, { color: string; rank: number }> = {
  '🔵': { color: 'suggestion', rank: 0 },
  '🔴': { color: 'error', rank: 1 },
  '🟠': { color: 'warning', rank: 2 },
  '🟢': { color: 'success', rank: 3 },
}
const look = (emoji: string) => LOOK[emoji] ?? { color: 'subtle', rank: 4 }
const word = (state: string) => state.charAt(0) + state.slice(1).toLowerCase()
const link = (id: string) => `claude://claude.ai/epitaxy/${id}`

const rows = atom({ plugin: 'signalman', key: 'rows' } as const, [], { shape: 'rows-1' })
const isOpen = atom({ plugin: 'signalman', key: 'isOpen' } as const, true)
const own = atom({ plugin: 'signalman', key: 'own' } as const, null, { shape: 'own-1' })
const parentId = atom({ plugin: 'signalman', key: 'parentId' } as const, '')
// A pressed button's row shows this until the child's state changes.
const pending = atom({ plugin: 'signalman', key: 'pending' } as const, {})

// An entry of active-task.json or session-registry.json, old shapes included.
type Entry = {
  taskId?: string
  taskName?: string
  shortName?: string
  childSessionId?: string
  state?: string
  role?: string
  branch?: string
  worktree?: string
}

// Module state. A reload runs this file again; `ensure` rebuilds it on the
// first event that reaches the new copy.
let role: 'parent' | 'child' | 'none' | null = null
let top = ''
let state = ''
let ticket = ''
let promote = true
let windows = false
let worktrees: Record<string, string> = {}
let worktreesAt = 0
let lines: string[] = []
let lastError = ''
let lastRows = -1
const seen: Record<string, string> = {}

const slash = (p: string) => p.trim().replace(/\\/g, '/').replace(/\/+$/, '')
const same = (a: string, b: string) => (windows ? a.toLowerCase() === b.toLowerCase() : a === b)
// A file log beside the state files, so anyone can read whether the mod loaded
// and what failed: one line at load, one per error (repeats of the same error skipped).
async function log($: EngineInterface, text: string) {
  $.ui.log(`signalman: ${text}`, { to: 'debug' })
  if (state === '') return
  const line = `${new Date(await $.clock.now()).toISOString()} ${role ?? '?'} ${(await $.session.id()).slice(0, 14)} ${text}`
  lines = [...lines, line].slice(-200)
  try {
    const path = `${state}/mod-log.txt`
    const before = (await $.fs.exists(path)) ? await $.fs.read(path) : ''
    const kept = (typeof before === 'string' ? before : '').split('\n').filter(l => l !== '').slice(-300)
    await $.fs.write(path, [...kept, line].join('\n') + '\n')
  } catch {
    // A child may not be allowed to write into the main folder: keep its own log.
    try {
      await $.fs.write(`${top}/.claude/signalman/mod-log.txt`, lines.join('\n') + '\n')
    } catch {}
  }
}

async function fail($: EngineInterface, text: string) {
  if (text === lastError) return
  lastError = text
  await log($, text)
}

async function json<T>($: EngineInterface, path: string, fallback: T): Promise<T> {
  try {
    const text = await $.fs.read(path)
    return typeof text === 'string' ? (JSON.parse(text) as T) ?? fallback : fallback
  } catch {
    return fallback
  }
}

// The state an entry's own `state` field names, as a status, e.g. "IN PROGRESS (stage 1)".
function fromEntry(entry: Entry): Status {
  const text = (entry.state ?? '').toUpperCase()
  const found = STATES.find(([s]) => text.startsWith(s))
  if (found === undefined) return { emoji: '', state: 'WAITING', detail: 'starting' }
  const detail = (entry.state ?? '').slice(found[0].length).replace(/^[\s(]+|[\s)]+$/g, '')
  return { emoji: found[1], state: found[0], detail }
}

// Worktree folders by branch, for entries written before `worktree` was recorded.
async function worktreeOf($: EngineInterface, branch: string | undefined): Promise<string | undefined> {
  if (branch === undefined) return undefined
  const now = await $.clock.now()
  if (now - worktreesAt > 30000) {
    worktreesAt = now
    const r = await $.process.run(['git', 'worktree', 'list', '--porcelain'], { cwd: top })
    const found: Record<string, string> = {}
    let path = ''
    for (const line of r.stdout.split('\n')) {
      if (line.startsWith('worktree ')) path = slash(line.slice(9))
      if (line.startsWith('branch refs/heads/')) found[line.slice(18).trim()] = path
    }
    worktrees = found
  }
  return worktrees[branch]
}

const statusPath = (worktree: string, id: string) => `${slash(worktree)}/.claude/signalman/tasks/${id}/status.json`

async function tickParent($: EngineInterface) {
  const registry = await json<Entry[]>($, `${state}/session-registry.json`, [])
  const active = await json<Entry | null>($, `${state}/active-task.json`, null)
  const byId = new Map<string, Entry>()
  for (const entry of [...(Array.isArray(registry) ? registry : []), ...(active ? [active] : [])]) {
    if (entry.childSessionId === undefined || entry.taskId === undefined) continue
    byId.set(entry.childSessionId, { ...byId.get(entry.childSessionId), ...entry })
  }

  const fresh: Row[] = []
  for (const [id, entry] of byId) {
    if (entry.role !== undefined && entry.role !== 'child') continue
    if (FINISHED.test(entry.state ?? '')) continue
    const told = fromEntry(entry)
    const worktree = entry.worktree ?? (await worktreeOf($, entry.branch))
    const file = worktree === undefined ? null : await json<Status | null>($, statusPath(worktree, entry.taskId!), null)
    const status = file === null || PARENT_ONLY.includes(told.state) ? told : file
    const name = entry.shortName ?? entry.taskName ?? ''
    fresh.push({ id, ticket: entry.taskId!, name, status })

    const key = `${status.emoji} ${status.state}`
    if (seen[id] === key) continue
    const first = seen[id] === undefined
    seen[id] = key
    if (!first) await update($, pending, p => Object.fromEntries(Object.entries(p).filter(([k]) => k !== id)))
    // The parent titles the states it sets itself; the mod titles what the child reports.
    if (status !== file || status.emoji === '') continue
    try {
      await $.tool.call({
        tool: 'mcp__ccd_session_mgmt__set_session_title',
        session_id: id,
        title: `${status.emoji} ${status.state} · ${entry.taskId}_${name}`,
      } as never)
    } catch (err) {
      await fail($, `title for ${id} failed: ${String(err)}`)
    }
  }
  if (fresh.length !== lastRows) await log($, `board: ${fresh.length} child row(s)`)
  lastRows = fresh.length
  await update($, rows, () => fresh)
}

async function tickChild($: EngineInterface) {
  if (ticket === '') {
    const tasks = `${top}/.claude/signalman/tasks`
    if (!(await $.fs.exists(tasks))) return
    const dirs = (await $.fs.list(tasks)).filter(d => d.kind === 'dir')
    if (dirs.length === 0) return
    let pick = dirs[0]!.name
    for (const d of dirs) if (await $.fs.exists(`${tasks}/${d.name}/progress.md`)) pick = d.name
    ticket = pick
  }
  const board = await json<{ parentSessionId?: string }>($, `${state}/panel.json`, {})
  if (board.parentSessionId !== undefined) await update($, parentId, () => board.parentSessionId!)
  const current = await read($, own)
  if (current !== null && current.name !== '') return
  const registry = await json<Entry[]>($, `${state}/session-registry.json`, [])
  const active = await json<Entry | null>($, `${state}/active-task.json`, null)
  const entry = [...(active ? [active] : []), ...(Array.isArray(registry) ? registry : [])].find(e => e.taskId === ticket)
  const status = current?.status ?? (await json<Status | null>($, statusPath(top, ticket), null))
  await update($, own, () => ({ ticket, name: entry?.shortName ?? entry?.taskName ?? '', status }))
}

async function tick($: EngineInterface) {
  if (role === 'parent') await tickParent($)
  if (role === 'child') await tickChild($)
}

async function claimParent($: EngineInterface) {
  await $.fs.write(`${state}/panel.json`, JSON.stringify({ parentSessionId: await $.session.id() }) + '\n')
}

async function ensure($: EngineInterface) {
  if (role !== null) return
  role = 'none'
  try {
    await start($)
  } catch (err) {
    await log($, `load failed: ${String(err)}`)
  }
}

async function start($: EngineInterface) {
  const cwd = slash(await $.session.cwd())
  windows = /^[a-z]:\//i.test(cwd)
  const r = await $.process.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir', '--show-toplevel'], { cwd })
  if (r.exitCode !== 0) return
  const [common = '', toplevel = ''] = r.stdout.split('\n').map(slash)
  const main = common.slice(0, common.lastIndexOf('/'))
  top = toplevel
  state = `${main}/.claude/signalman`
  if (!(await $.fs.exists(`${state}/profile.md`))) {
    if (await $.fs.exists(state)) await log($, `loaded, no profile in ${state}: doing nothing`)
    return
  }
  const profile = await $.fs.read(`${state}/profile.md`)
  promote = !(typeof profile === 'string' && /Production branch:\s*`?none\b/i.test(profile))
  role = same(top, main) ? 'parent' : 'child'
  await log($, `loaded: role=${role} state=${state} cwd=${cwd} top=${top}`)
  if (role === 'parent') await claimParent($)
  await tick($).catch(err => fail($, `tick failed: ${String(err)}`))
  $.clock.every(2000, () => {
    void tick($).catch(err => fail($, `tick failed: ${String(err)}`))
  })
}

// Hands a deep link to the OS, like a link clicked outside the app: the only way
// a child can bring up its parent (`open_session_in` reaches only sessions it started).
async function openLink($: EngineInterface, url: string) {
  let argv = ['cmd', '/c', 'start', '', url]
  if (!windows) {
    const os = await $.process.run(['uname', '-s'])
    argv = [os.stdout.trim() === 'Darwin' ? 'open' : 'xdg-open', url]
  }
  const r = await $.process.run(argv)
  if (r.exitCode !== 0) await log($, `open ${url}: exit ${r.exitCode} ${r.stderr.slice(0, 200)}`)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const started = await next(e)
    await ensure($)
    return started
  })

  on('turn.complete', async ($, e, next) => {
    const ran = await next(e)
    await ensure($)
    if (role === 'parent') {
      // The session that last acted in the main folder is the one children go back to.
      await claimParent($)
      // A review ends with the parent's reply, not with a child state change.
      await update($, pending, p => Object.fromEntries(Object.entries(p).filter(([, v]) => !v.startsWith('Reviewing'))))
      return ran
    }
    if (role !== 'child' || e.agentId !== undefined) return ran
    await tickChild($)
    if (ticket === '') return ran
    // Save the status line the model already wrote, for the parent's board.
    const messages = await $.session.messages()
    const last = [...messages].reverse().find(m => m.role === 'assistant' && m.text.trim() !== '')
    const match = last?.text
      .split('\n')
      .map(l => l.trim().replace(/^[`*_]+|[`*_]+$/g, ''))
      .map(l => l.match(STATUS_LINE))
      .find(m => m !== null)
    if (!match) return ran
    const status: Status = { emoji: match[1]!, state: match[2]!, detail: match[3]!.trim() }
    await $.fs.write(statusPath(top, ticket), JSON.stringify(status) + '\n')
    await update($, own, o => ({ ticket, name: o?.name ?? '', status }))
    return ran
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    await ensure($)
    if (role === 'none' || e.props.hasSurvey) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)

    // The separator: a green line of box-drawing characters, cut to the panel's
    // width so it never wraps (an SVG draws nothing in the band).
    const rule = (
      <Box marginTop="md" width="100%">
        <Text color="success" wrap="truncate">
          {'─'.repeat(Math.max(20, e.props.bodyColumns ?? 120))}
        </Text>
      </Box>
    )

    if (role === 'child') {
      const mine = await read($, own)
      if (mine === null || mine.status === null) return next(e)
      const s = mine.status
      const l = look(s.emoji)
      const parent = await read($, parentId)
      const hint = s.emoji === '🔵' ? 'approve in the parent' : s.detail
      return (
        <Box flexDirection="column" paddingX={1} paddingTop="sm">
          <Text weight="semibold">Signalman · This task</Text>
          <Box justifyContent="space-between" alignItems="center" gap="md" marginTop="sm">
            <Box gap="md" alignItems="center">
              <Text color={l.color}>●</Text>
              <Text mono weight="medium">
                {mine.ticket}
              </Text>
              {mine.name !== '' && <Text>{mine.name}</Text>}
              <Text>
                <Text color={l.color} weight="medium">
                  {word(s.state)}
                </Text>
                <Text dimColor> — {hint}</Text>
              </Text>
            </Box>
            {parent !== '' && (
              <Button key="parent" variant="secondary" label="Go to parent" onPress={() => openLink($, link(parent))} />
            )}
          </Box>
          {rule}
        </Box>
      )
    }

    const list = await read($, rows)
    if (list.length === 0) return next(e)
    const busy = await read($, pending)
    const open = await read($, isOpen)

    const send = (id: string, label: string, text: string) => async () => {
      await update($, pending, p => ({ ...p, [id]: label }))
      await $.prompt.submit({ text })
    }
    const fill = (text: string) => async () => {
      await $.prompt.fill({ text })
    }
    const show = (id: string) => async () => {
      try {
        await $.tool.call({ tool: 'mcp__ccd_window__open_session_in', session_id: id, target: 'focus' } as never)
      } catch (err) {
        await log($, `open ${id} failed: ${String(err)}`)
      }
    }
    // The approval each gate waits for; the parent reads the words after the id.
    const gate = (r: Row): [string, string] | null => {
      if (r.status.state === 'AWAITING YOUR REVIEW') return ['Approve', `APPROVE TASK ${r.ticket}`]
      if (r.status.state === 'PR READY') return ['Approve merge', `APPROVE TASK ${r.ticket} merge`]
      if (r.status.state === 'LIVE ON DEV' && promote) return ['Approve promote', `APPROVE TASK ${r.ticket} promote`]
      return null
    }
    const needsYou = (r: Row) => r.status.emoji === '🔵' || gate(r) !== null
    const rank = (r: Row) => (needsYou(r) ? 0 : look(r.status.emoji).rank)
    const sorted = [...list].sort((a, b) => rank(a) - rank(b))
    const counts: [string, string, number][] = [
      ['🔵', 'need you', list.filter(needsYou).length],
      ['🟠', 'working', list.filter(r => r.status.emoji === '🟠').length],
      ['🔴', 'stuck', list.filter(r => r.status.emoji === '🔴').length],
      ['🟢', 'done', list.filter(r => r.status.emoji === '🟢' && !needsYou(r)).length],
    ]

    return (
      <Box flexDirection="column" paddingX={1} paddingTop="sm">
        <Box justifyContent="space-between" alignItems="center">
          <Text weight="semibold">Signalman · Task board</Text>
          <Box gap="md" alignItems="center">
            {counts.map(([emoji, label, n]) => (
              <Text key={emoji} color={n > 0 ? look(emoji).color : undefined} dimColor={n === 0}>
                ● {n} {label}
              </Text>
            ))}
            <Button key="toggle" variant="secondary" label={open ? 'Hide' : 'Show'} onPress={() => update($, isOpen, v => !v)} />
          </Box>
        </Box>
        {open && (
          <Box flexDirection="column" marginTop="md" rowGap="md">
            {sorted.map(r => {
              const l = look(r.status.emoji)
              const quiet = !needsYou(r) && r.status.emoji !== '🔴'
              const approve = gate(r)
              const asks = r.status.emoji === '🔵' && busy[r.id] === undefined
              return (
                <Box key={r.id} flexDirection="column" rowGap="sm">
                  <Box gap="md" alignItems="center">
                    <Text color={l.color}>●</Text>
                    <Text mono weight="medium" dimColor={quiet}>
                      {r.ticket}
                    </Text>
                    <Text dimColor={quiet}>{r.name}</Text>
                    <Text>
                      <Text color={l.color} weight="medium">
                        {word(r.status.state)}
                      </Text>
                      {r.status.detail !== '' && <Text dimColor> — {r.status.detail}</Text>}
                    </Text>
                  </Box>
                  <Box gap="sm" alignItems="center" paddingLeft={3}>
                    {busy[r.id] !== undefined && (
                      <Text color="suggestion" italic>
                        {busy[r.id]}
                      </Text>
                    )}
                    {approve !== null && busy[r.id] === undefined && (
                      <Button
                        key="approve"
                        variant="primary"
                        label={approve[0]}
                        onPress={send(r.id, 'Approving… sent', approve[1])}
                      />
                    )}
                    {asks && (
                      <Button key="review" variant="secondary" label="Review" onPress={send(r.id, 'Reviewing… sent', `REVIEW TASK ${r.ticket}`)} />
                    )}
                    {asks && <Button key="changes" variant="secondary" label="Changes…" onPress={fill(`REQUEST CHANGES ${r.ticket} `)} />}
                    <Button key="open" variant="secondary" label="Open" onPress={show(r.id)} />
                  </Box>
                </Box>
              )
            })}
          </Box>
        )}
        {rule}
      </Box>
    )
  })
}
