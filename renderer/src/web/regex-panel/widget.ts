import type { Widget, Anchor } from '../overlay/widgets.js'

export interface RegexPanelWidget extends Widget {
  anchor: Anchor
  toggleKey: string | null
  entries: Array<{
    id: number
    name: string
    text: string
  }>
}
