<template>
  <div class="relative">
    <button
      :class="filterClasses"
      @click="toggleDropdown"
    >
      <span>{{ selectedOption?.label || placeholder }}</span>
      <Icon 
        name="dropdown" 
        :class="dropdownIconClasses"
      />
    </button>
    
    <div 
      v-if="isOpen"
      class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50"
    >
      <div class="py-2">
        <div 
          v-for="option in options"
          :key="option.id"
          :class="getOptionClasses(option)"
          @click="selectOption(option)"
        >
          <div class="flex items-center justify-between w-full px-3 py-2">
            <span>{{ option.label }}</span>
            <Icon 
              v-if="selectedOption?.id === option.id"
              name="check" 
              class="w-4 h-4 text-blue-600"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface FilterOption {
  id: string
  label: string
  count?: number
}

interface Props {
  options: FilterOption[]
  selectedOption?: FilterOption
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Выберите опцию'
})

const emit = defineEmits<{
  'update:selectedOption': [option: FilterOption | undefined]
}>()

const isOpen = ref(false)

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const selectOption = (option: FilterOption) => {
  emit('update:selectedOption', option)
  isOpen.value = false
}

const filterClasses = computed(() => [
  'w-full flex items-center justify-between px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 hover:bg-gray-100 transition-colors'
])

const dropdownIconClasses = computed(() => [
  'w-4 h-4 text-gray-500 transition-transform',
  isOpen.value ? 'rotate-180' : ''
])

const getOptionClasses = (option: FilterOption) => [
  'hover:bg-gray-50 cursor-pointer transition-colors',
  props.selectedOption?.id === option.id ? 'bg-gray-50' : ''
]

// Закрытие при клике вне компонента
onClickOutside(document.body, () => {
  isOpen.value = false
})
</script>
