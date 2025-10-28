<template>
  <footer :class="footerClasses">
    <div class="container mx-auto px-8 py-6">
      <div class="flex justify-between items-center">
        <!-- Copyright -->
        <span class="text-sm font-medium text-gray-900">© Annonce 2022</span>
        
        <!-- Links -->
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
  </footer>
</template>

<script setup lang="ts">
const footerClasses = computed(() => [
  'bg-footer border-t border-gray-200 mt-auto'
])
</script>