<template>
  <div class="max-w-md p-2">
    <input class="bg-gray-900 rounded px-1 w-48 mb-2" :placeholder="t('widget.title')"
      v-model="title" />
    <ui-checkbox class="mb-2" v-model="markLastClicked">{{ t('regex_panel.mark_last_clicked') }}</ui-checkbox>
    <dnd-container tag="div" class="flex flex-col gap-y-2"
      v-model="entries" item-key="id"
      handle="[data-qa=drag-handle]" :animation="200" :force-fallback="true">
      <template #item="{ element: entry }">
        <div class="grid gap-0.5" style="grid-template-columns: auto 1fr auto auto;">
          <button class="leading-none cursor-move bg-gray-700 rounded-l w-6 h-6" data-qa="drag-handle">
            <i class="fas fa-grip-vertical text-gray-400" />
          </button>
          <input v-model="entry.text"
            :placeholder="t('stash_search.search_text')"
            class="px-1 col-span-2 leading-6"
            :class="(entry.text.length > 250) ? 'bg-red-800' : 'bg-gray-900'">
          <button class="leading-none rounded-r bg-gray-700 w-6 h-6" @click="removeEntry(entry.id)">
            <i class="fas fa-times text-gray-400" />
          </button>
          <input v-model="entry.name"
            :placeholder="t('stash_search.friendly_name')"
            class="bg-gray-900 px-1 col-start-2 leading-6 rounded">
        </div>
      </template>
    </dnd-container>
    <button class="btn mt-2" style="min-width: 6rem;"
      @click="addEntry">{{ t('Add') }}</button>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import DndContainer from 'vuedraggable'
import UiCheckbox from '@/web/ui/UiCheckbox.vue'
import { configProp, configModelValue } from '../settings/utils.js'
import type { RegexPanelWidget } from './widget.js'

export default defineComponent({
  name: 'regex_panel.name',
  components: { DndContainer, UiCheckbox },
  props: configProp<RegexPanelWidget>(),
  setup (props) {
    const { t } = useI18n()

    // Opened from the main menu (Shift + Space) there is no widget selected:
    // edit the first regex panel widget, create it on first use.
    if (!props.configWidget) {
      const existing = props.config.widgets.find(w => w.wmType === 'regex-panel')
      if (!existing) {
        props.config.widgets.push({
          wmId: Math.max(0, ...props.config.widgets.map(_ => _.wmId)) + 1,
          wmType: 'regex-panel',
          wmTitle: '',
          wmWants: 'show',
          wmZorder: null,
          wmFlags: [],
          anchor: { pos: 'tl', x: 35, y: 72 },
          toggleKey: 'Alt + W',
          showInGame: false,
          markLastClicked: true,
          entries: [{ id: 1, name: '', text: '' }]
        } as RegexPanelWidget)
      }
    }

    const widget = computed<RegexPanelWidget>(() => {
      if (props.configWidget) return props.configWidget
      return props.config.widgets.find(w => w.wmType === 'regex-panel') as RegexPanelWidget
    })

    return {
      t,
      title: configModelValue(() => widget.value, 'wmTitle'),
      markLastClicked: computed({
        get: () => widget.value.markLastClicked !== false,
        set: (value: boolean) => { widget.value.markLastClicked = value }
      }),
      entries: configModelValue(() => widget.value, 'entries'),
      removeEntry (id: number) {
        widget.value.entries = widget.value.entries.filter(_ => _.id !== id)
      },
      addEntry () {
        widget.value.entries.push({
          id: Math.max(0, ...widget.value.entries.map(_ => _.id)) + 1,
          text: '',
          name: ''
        })
      }
    }
  }
})
</script>
