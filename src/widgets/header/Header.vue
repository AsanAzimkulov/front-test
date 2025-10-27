<template>
  <header :class="headerClasses">
    <div class="container mx-auto px-8 flex items-center justify-between">
      <!-- Logo -->
      <Logo size="lg" />
      
      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-6">
        <!-- Catalog Button -->
        <button class="flex items-center gap-1 px-4 py-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
          <Icon name="plates" class="w-6 h-6 text-gray-900" />
          <span class="text-sm font-medium text-gray-900">Все категории</span>
        </button>
        
        <!-- Right Part -->
        <div class="flex items-center gap-6">
          <!-- City -->
          <City city="Ростов-на-Дону" />
          
          <!-- Divider -->
          <Divider orientation="vertical" class="h-8" />
          
          <!-- Place Ad Button -->
          <Button variant="link" size="md">
            Разместить объявление
          </Button>
          
          <!-- Login Button -->
          <Button variant="secondary" size="md">
            Войти
          </Button>
        </div>
      </div>
      
      <!-- Mobile Menu Button -->
      <button 
        class="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
        @click="toggleMobileMenu"
      >
        <Icon name="menu" class="w-6 h-6 text-gray-900" />
      </button>
    </div>
    
    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="md:hidden border-t border-gray-200 bg-white">
      <div class="container mx-auto px-8 py-4 space-y-4">
        <!-- Catalog Button -->
        <button class="flex items-center gap-2 px-4 py-3 bg-gray-100 rounded-xl w-full">
          <Icon name="plates" class="w-6 h-6 text-gray-900" />
          <span class="text-sm font-medium text-gray-900">Все категории</span>
        </button>
        
        <!-- City -->
        <City city="Ростов-на-Дону" />
        
        <!-- Place Ad Button -->
        <Button variant="link" size="md" class="w-full">
          Разместить объявление
        </Button>
        
        <!-- Login Button -->
        <Button variant="secondary" size="md" class="w-full">
          Войти
        </Button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const headerClasses = computed(() => [
  'bg-white border-b border-gray-200 sticky top-0 z-40'
])
</script>