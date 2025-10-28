<template>
  <header :class="headerClasses">
    <div class="container mx-auto px-8 py-4 flex items-center">
      <!-- Logo + Catalog Button Group -->
      <div class="flex items-center gap-0">
        <NuxtLink to="/" class="flex items-center">
          <Logo size="lg" />
        </NuxtLink>
        
        <!-- Catalog Button - attached to Logo -->
        <button class="ml-4 flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Icon name="plates" :size="20" />
          <span class="text-sm font-medium text-gray-900">Все категории</span>
        </button>
      </div>
      
      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-4 ml-auto">
        <!-- City -->
        <City city="Ростов-на-Дону" />
        
        <!-- Divider -->
        <span class="text-gray-400">|</span>
        
        <!-- Place Ad Button -->
        <button class="text-green-600 hover:text-green-700 font-medium text-sm transition-colors">
          Разместить объявление
        </button>
        
        <!-- Avatar and Burger Container -->
        <div class="flex items-center bg-gray-100 rounded-full p-1">
          <!-- Avatar -->
          <Avatar 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
            name="Пользователь"
            size="md"
            class="cursor-pointer"
          />
          
          <!-- Burger Menu -->
          <button class="p-2 hover:bg-gray-200 rounded-full transition-colors ml-1">
            <Icon name="menu" :size="20" class="text-gray-600" />
          </button>
        </div>
      </div>
      
    </div>
  </header>
</template>

<script setup lang="ts">
const headerClasses = computed(() => [
  'bg-header border-b border-gray-200 sticky top-0 z-40'
])
</script>