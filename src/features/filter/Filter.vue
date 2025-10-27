<template>
  <div>
    <!-- Filter Button -->
    <button
      :class="filterButtonClasses"
      @click="openModal"
    >
      <span>{{ selectedOption?.label || 'Все товары и услуги' }}</span>
      <Icon 
        name="dropdown" 
        :class="dropdownIconClasses"
      />
    </button>
    
    <!-- Modal -->
    <Modal 
      :is-open="isModalOpen"
      title="Товары и услуги"
      @update:is-open="isModalOpen = $event"
      @apply="applyFilter"
    >
      <div class="space-y-4">
        <!-- All Products -->
        <div 
          :class="getOptionClasses('all')"
          @click="selectOption('all')"
        >
          <div class="flex items-center justify-between w-full px-3 py-2">
            <span>Все товары и услуги</span>
            <Icon 
              v-if="selectedOption?.id === 'all'"
              name="check" 
              class="w-4 h-4 text-blue-600"
            />
          </div>
        </div>
        
        <!-- Category 1 -->
        <div class="px-3 py-2">
          <h4 class="text-sm font-medium text-gray-500 mb-2">Категория 1</h4>
          <div class="space-y-1">
            <div 
              :class="getOptionClasses('coffins')"
              @click="selectOption('coffins')"
            >
              <div class="flex items-center justify-between w-full px-3 py-2">
                <div class="flex items-center gap-2">
                  <span>Гробы</span>
                  <span class="text-gray-500">5</span>
                </div>
              </div>
            </div>
            <div 
              :class="getOptionClasses('urns')"
              @click="selectOption('urns')"
            >
              <div class="flex items-center justify-between w-full px-3 py-2">
                <div class="flex items-center gap-2">
                  <span>Урны</span>
                  <span class="text-gray-500">12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Category 2 -->
        <div class="px-3 py-2">
          <h4 class="text-sm font-medium text-gray-500 mb-2">Категория 2</h4>
          <div class="space-y-1">
            <div 
              :class="getOptionClasses('slippers')"
              @click="selectOption('slippers')"
            >
              <div class="flex items-center justify-between w-full px-3 py-2">
                <div class="flex items-center gap-2">
                  <span>Тапки</span>
                  <span class="text-gray-500">2</span>
                </div>
              </div>
            </div>
            <div 
              :class="getOptionClasses('blanket')"
              @click="selectOption('blanket')"
            >
              <div class="flex items-center justify-between w-full px-3 py-2">
                <div class="flex items-center gap-2">
                  <span>Покрывало</span>
                  <span class="text-gray-500">1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
interface FilterOption {
  id: string
  label: string
  count?: number
}

const isModalOpen = ref(false)

const selectedOption = ref<FilterOption>({
  id: 'all',
  label: 'Все товары и услуги'
})

const filterOptions = {
  all: { id: 'all', label: 'Все товары и услуги' },
  coffins: { id: 'coffins', label: 'Гробы', count: 5 },
  urns: { id: 'urns', label: 'Урны', count: 12 },
  slippers: { id: 'slippers', label: 'Тапки', count: 2 },
  blanket: { id: 'blanket', label: 'Покрывало', count: 1 }
}

const openModal = () => {
  isModalOpen.value = true
}

const selectOption = (optionId: string) => {
  selectedOption.value = filterOptions[optionId]
}

const applyFilter = () => {
  // Emit filter change event
  console.log('Filter applied:', selectedOption.value)
}

const filterButtonClasses = computed(() => [
  'w-full flex items-center justify-between px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 hover:bg-gray-100 transition-colors'
])

const dropdownIconClasses = computed(() => [
  'w-4 h-4 text-gray-500 transition-transform',
  isModalOpen.value ? 'rotate-180' : ''
])

const getOptionClasses = (optionId: string) => [
  'hover:bg-gray-50 cursor-pointer transition-colors rounded-xl',
  selectedOption.value?.id === optionId ? 'bg-gray-50' : ''
]
</script>
