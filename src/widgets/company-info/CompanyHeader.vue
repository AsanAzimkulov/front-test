<template>
  <div class="bg-white rounded-3xl p-6 mb-8">
    <!-- Company Info - Centered -->
    <div class="text-center mb-6">
      <!-- Logo -->
      <div class="w-20 h-20 bg-black rounded-xl mx-auto mb-4 flex items-center justify-center">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 12H20V20H12V12Z" fill="#D4AF37" />
          <path d="M28 12H36V20H28V12Z" fill="#D4AF37" />
          <path d="M12 28H20V36H12V28Z" fill="#D4AF37" />
          <path d="M28 28H36V36H28V28Z" fill="#D4AF37" />
          <path d="M18 8H30V14H18V8Z" fill="#D4AF37" />
          <path d="M18 34H30V40H18V34Z" fill="#D4AF37" />
          <path d="M8 18H14V30H8V18Z" fill="#D4AF37" />
          <path d="M34 18H40V30H34V18Z" fill="#D4AF37" />
          <path d="M18 16H30V32H18V16Z" fill="#D4AF37" />
          <path d="M16 18H32V30H16V18Z" fill="#D4AF37" />
        </svg>
      </div>
      
      <!-- Company Name -->
      <h2 class="text-xl font-semibold text-gray-900 mb-2">Наследие</h2>
      
      <!-- Third Row - Three Elements -->
      <div class="flex items-center justify-center gap-2 text-sm text-gray-600 mb-4">
        <!-- Documents Verified -->
        <div class="flex items-center gap-1">
          <Icon name="check" :size="16" class="text-green-600" />
          <span>Документы проверены</span>
        </div>
        
        <!-- Separator Dot -->
        <span class="w-1 h-1 bg-gray-400 rounded-full"></span>
        
        <!-- Rating -->
        <div class="flex items-center gap-1">
          <Icon name="star" :size="16" class="text-yellow-500" />
          <span>4.8</span>
        </div>
        
        <!-- Separator Dot -->
        <span class="w-1 h-1 bg-gray-400 rounded-full"></span>
        
        <!-- Reviews Count -->
        <span>24 отзыва</span>
      </div>
      
      <!-- Phone Button -->
      <button 
        class="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium text-sm transition-colors"
        @click="openModal"
      >
        Показать номер телефона
      </button>
    </div>
    
    <!-- Navigation Tabs -->
    <div class="flex justify-center gap-2 mb-4 overflow-x-auto scrollbar-hide">
      <div class="flex gap-2 min-w-max">
        <NuxtLink 
          to="/" 
          :class="getTabClasses('/')"
        >
          Товары и услуги
        </NuxtLink>
        <NuxtLink 
          to="/agents" 
          :class="getTabClasses('/agents')"
        >
          Агенство
        </NuxtLink>
        <NuxtLink 
          to="/about" 
          :class="getTabClasses('/about')"
        >
          О компании
        </NuxtLink>
      </div>
    </div>
    
    <!-- Divider Line -->
    <div class="w-full h-px bg-gray-200"></div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const emit = defineEmits<{
  'open-modal': []
}>()

const openModal = () => {
  emit('open-modal')
}

const getTabClasses = (path: string) => {
  const isActive = route.path === path
  return [
    'px-4 py-2 text-sm font-medium rounded-xl transition-colors',
    isActive 
      ? 'bg-gray-100 text-gray-900 border-2 border-black' 
      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-2 border-transparent'
  ]
}
</script>
