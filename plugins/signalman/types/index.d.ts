// A child's status, as its status line says it: `🔵 AWAITING YOUR REVIEW · step 1 done`.
export type Status = { emoji: string; state: string; detail: string }

// One row of the parent's Task board.
export type Row = {
  id: string
  ticket: string
  name: string
  status: Status
}

// What the child's panel shows about its own ticket.
export type Own = { ticket: string; name: string; status: Status | null }

declare module 'claude-code' {
  interface PluginState {
    signalman: {
      rows: Row[]
      isOpen: boolean
      own: Own | null
      parentId: string
      pending: Record<string, string>
    }
  }
}
