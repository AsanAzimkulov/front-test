<template>
  <footer :class="footerClasses">
    <div class="container mx-auto px-8 py-6">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <!-- Copyright -->
        <span class="text-sm font-medium text-gray-900">© Annonce 2023</span>
        
        <!-- Links -->
        <div class="flex gap-5">
          <a href="#" class="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
            Документы
          </a>
          <a href="#" class="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
            О компании
          </a>
        </div>
        
        <!-- Mobile Links -->
        <div class="md:hidden flex flex-col gap-4 w-full">
          <div class="flex gap-5">
            <a href="#" class="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
              Продавцам
            </a>
            <a href="#" class="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
              Покупателям
            </a>
          </div>
          <div class="flex gap-5">
            <a href="#" class="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
              Документы
            </a>
            <a href="#" class="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
              О компании
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const footerClasses = computed(() => [
  'bg-white border-t border-gray-200'
])
</script>