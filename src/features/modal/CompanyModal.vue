<template>
  <div 
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    @click="closeModal"
  >
    <div 
      class="bg-white rounded-3xl w-full max-w-md overflow-hidden"
      @click.stop
    >
      <!-- Header -->
      <div class="p-6 text-center">
        <!-- Logo -->
        <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
          <span class="text-white font-bold text-xl">Н</span>
        </div>
        
        <!-- Title -->
        <h2 class="text-2xl font-semibold text-gray-900 mb-2">Наследие</h2>
        
        <!-- Verification -->
        <p class="text-sm text-gray-600 mb-6">Документы проверены: 8 из 10 человек</p>
        
        <!-- Action Buttons -->
        <div class="space-y-3">
          <Button 
            variant="primary" 
            size="xl"
            class="w-full"
          >
            Показать, кому доверяю
          </Button>
          
          <div class="grid grid-cols-3 gap-2">
            <Button 
              variant="secondary" 
              size="md"
              class="text-xs"
            >
              Товары и услуги
            </Button>
            <Button 
              variant="secondary" 
              size="md"
              class="text-xs"
            >
              Агенство
            </Button>
            <Button 
              variant="secondary" 
              size="md"
              class="text-xs"
            >
              О компании
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:isOpen': [value: boolean]
}>()

const closeModal = () => {
  emit('update:isOpen', false)
}
</script>
