<template>
  <div 
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50"
    @click="closeModal"
  >
    <div 
      class="bg-white rounded-t-3xl w-full max-w-md max-h-[80vh] overflow-hidden"
      @click.stop
    >
      <!-- Header -->
      <div class="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 class="text-lg font-medium text-gray-900">{{ title }}</h3>
        <button 
          @click="closeModal"
          class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Icon name="close" class="w-5 h-5 text-gray-500" />
        </button>
      </div>
      
      <!-- Content -->
      <div class="p-4 overflow-y-auto">
        <slot />
      </div>
      
      <!-- Footer -->
      <div class="p-4 border-t border-gray-200">
        <Button 
          variant="primary" 
          size="xl"
          class="w-full"
          @click="applyFilter"
        >
          Применить
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean
  title?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Фильтр'
})

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
  'apply': []
}>()

const closeModal = () => {
  emit('update:isOpen', false)
}

const applyFilter = () => {
  emit('apply')
  closeModal()
}
</script>
