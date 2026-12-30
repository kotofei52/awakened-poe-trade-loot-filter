<template>
  <Widget :config="config" move-handles="corners" :inline-edit="false" actions-in-overlay-only :hideable="false">
    <div ref="panel" class="widget-default-style p-1 flex flex-col overflow-y-auto min-h-0" style="min-width: 8rem;">
      <div class="text-gray-100 p-1 truncate">{{ config.wmTitle || t('regex_panel.name') }}</div>
      <div class="flex flex-col gap-y-1 overflow-y-auto min-h-0">
        <button v-for="entry in config.entries" :key="entry.id"
          @click="stashSearch(entry.text)" :class="$style.searchBtn">{{ entry.name || entry.text }}</button>
      </div>
    </div>
  </Widget>
</template>

<script lang="ts">
import type { WidgetSpec } from '../overlay/interfaces.js'
import type { RegexPanelWidget } from './widget.js'

export default {
  widget: {
    type: 'regex-panel',
    instances: 'multi',
    trNameKey: 'regex_panel.name',
    defaultInstances: (): RegexPanelWidget[] => [{
      wmId: 0,
      wmType: 'regex-panel',
      wmTitle: '',
      wmWants: 'show',
      wmZorder: null,
      wmFlags: [],
      // under the stash search field, right of the stash
      anchor: { pos: 'tl', x: 35, y: 72 },
      toggleKey: 'Alt + W',
      showInGame: false,
      entries: [{ id: 1, name: '', text: '' }]
    }]
  } satisfies WidgetSpec
}
</script>

<script setup lang="ts">
import { inject, ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { MainProcess } from '@/web/background/IPC'
import { saveConfig } from '@/web/Config'
import type { WidgetManager } from '../overlay/interfaces.js'

import Widget from '../overlay/Widget.vue'

const props = defineProps<{
  config: RegexPanelWidget
}>()

const wm = inject<WidgetManager>('wm')!

if (props.config.wmFlags[0] === 'uninitialized') {
  props.config.wmFlags = []
  // under the stash search field, right of the stash
  props.config.anchor = { pos: 'tl', x: 35, y: 72 }
  props.config.toggleKey = 'Alt + W'
  props.config.showInGame = false
  props.config.entries = [{ id: 1, name: '', text: '' }]
  wm.show(props.config.wmId)
}

function stashSearch (text: string) {
  if (!text) return
  MainProcess.sendEvent({
    name: 'CLIENT->MAIN::user-action',
    payload: { action: 'stash-search', text }
  })
}

const hotkeyController = MainProcess.onEvent('MAIN->CLIENT::widget-action', (e) => {
  if (e.target !== `regex-panel-toggle:${props.config.wmId}`) return

  // The hotkey toggles the panel over the game only; opening the overlay
  // (Shift + Space) always shows the panel while the widget exists.
  props.config.showInGame = !props.config.showInGame
  saveConfig()
})

// tell the main process where the panel is, so it can be clicked
const panel = ref<HTMLElement | null>(null)
let sentArea = 'null'

function sendArea (rect: DOMRect | null) {
  const area = (rect && rect.width && rect.height)
    ? { x: window.screenX + rect.x, y: window.screenY + rect.y, width: rect.width, height: rect.height }
    : null
  if (JSON.stringify(area) === sentArea) return
  sentArea = JSON.stringify(area)

  MainProcess.sendEvent({
    name: 'OVERLAY->MAIN::pinned-area',
    payload: { id: props.config.wmId, area }
  })
}

let timerId: ReturnType<typeof setInterval>
onMounted(() => {
  timerId = setInterval(() => {
    sendArea(panel.value!.getBoundingClientRect())
  }, 200)
})
onUnmounted(() => {
  clearInterval(timerId)
  hotkeyController.abort()
  sendArea(null)
})

const { t } = useI18n()
</script>

<style lang="postcss" module>
.searchBtn {
  flex-shrink: 0;
  @apply rounded;
  @apply max-w-sm;
  @apply p-2 leading-4;
  @apply text-gray-100 bg-gray-800;
  text-align: left;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  &:hover {
    @apply bg-gray-700;
  }
}
</style>
