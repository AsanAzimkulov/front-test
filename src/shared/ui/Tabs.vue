<template>
  <div class="flex gap-2">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      :class="getTabClasses(tab)"
      @click="selectTab(tab.id)"
    >
      <span>{{ tab.label }}</span>
      <span v-if="tab.count !== undefined" class="text-gray-500">{{ tab.count }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
interface Tab {
  id: string
  label: string
  count?: number
}

interface Props {
  tabs: Tab[]
  activeTab?: string
}

const props = withDefaults(defineProps<Props>(), {
  activeTab: ''
})

const emit = defineEmits<{
  'update:activeTab': [tabId: string]
}>()

const activeTabId = computed({
  get: () => props.activeTab || props.tabs[0]?.id,
  set: (value) => emit('update:activeTab', value)
})

const selectTab = (tabId: string) => {
  activeTabId.value = tabId
}

const getTabClasses = (tab: Tab) => {
  const isActive = activeTabId.value === tab.id
  
  return [
    'flex items-center gap-1 px-3 py-2 rounded-xl font-medium text-sm transition-colors',
    isActive 
      ? 'bg-gray-100 text-gray-900 border border-gray-900' 
      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
  ].join(' ')
}
</script>
