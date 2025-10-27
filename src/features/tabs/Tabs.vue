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
    'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
    isActive 
      ? 'bg-gray-100 text-gray-900' 
      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
  ].join(' ')
}
</script>
