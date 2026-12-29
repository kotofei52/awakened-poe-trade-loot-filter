import { Rectangle, screen } from 'electron'
import { uIOhook, UiohookMouseEvent } from 'uiohook-napi'
import type { OverlayWindow } from './OverlayWindow'
import type { GameWindow } from './GameWindow'
import type { ServerEvents } from '../server'

// lets a pinned widget be clicked while the game has focus:
// the overlay is active only while the cursor is over the widget
export class PinnedAreas {
  private areas = new Map<number, Rectangle>()
  private pausedUntil = 0

  constructor (
    server: ServerEvents,
    private overlay: OverlayWindow,
    private poeWindow: GameWindow
  ) {
    server.onEventAnyClient('OVERLAY->MAIN::pinned-area', ({ id, area }) => {
      if (area) {
        this.areas.set(id, (process.platform === 'win32')
          // NOTE: bug in electron accepting only integers
          ? screen.dipToScreenRect(null, {
            x: Math.round(area.x),
            y: Math.round(area.y),
            width: Math.round(area.width),
            height: Math.round(area.height)
          })
          : area)
      } else {
        this.areas.delete(id)
      }

      uIOhook.removeListener('mousemove', this.handleMouseMove)
      if (this.areas.size) {
        uIOhook.addListener('mousemove', this.handleMouseMove)
      } else if (this.overlay.isHover) {
        this.overlay.assertGameActive()
      }
    })
  }

  // don't take the focus back while keys are being sent to the game
  pause () {
    this.pausedUntil = Date.now() + 350
  }

  private readonly handleMouseMove = (e: UiohookMouseEvent) => {
    const isInside = [...this.areas.values()].some(r =>
      e.x > r.x && e.x < r.x + r.width &&
      e.y > r.y && e.y < r.y + r.height)

    if (isInside) {
      if (this.poeWindow.isActive && !this.overlay.isInteractable && Date.now() > this.pausedUntil) {
        this.overlay.isHover = true
        this.overlay.assertOverlayActive()
      }
    } else if (this.overlay.isHover) {
      this.overlay.assertGameActive()
    }
  }
}
