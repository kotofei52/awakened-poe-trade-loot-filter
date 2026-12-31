import type { Widget, Anchor } from '../overlay/widgets.js'

export interface RegexPanelWidget extends Widget {
  anchor: Anchor
  toggleKey: string | null
  // Whether the panel is shown over the game while the overlay is closed.
  // Independently of this, the panel is always shown when the overlay is open.
  showInGame?: boolean
  // Mark the last clicked entry with a dot while the panel stays open.
  markLastClicked?: boolean
  entries: Array<{
    id: number
    name: string
    text: string
  }>
}
