<template>
  <div class="space-y-8">
    <!-- Description -->
    <Card class="p-5">
      <h3 class="text-xl font-semibold text-gray-900 mb-2">О компании</h3>
      <p class="text-gray-900 leading-relaxed">
        Копкой занимаемся 15 лет. Все началось с хобби и плавно переросло в любимую работу. Работаем с профессиональной техникой.
      </p>
    </Card>
    
    <!-- Working Hours -->
    <Card class="p-5 opacity-30">
      <div class="flex items-center justify-between mb-2">
        <h3 class="text-xl font-semibold text-gray-900">Режим работы</h3>
        <Icon name="arrow-down" class="w-6 h-6 text-gray-900" />
      </div>
      <p class="text-gray-900">Сегодня с 8:00 до 23:00</p>
    </Card>
    
    <!-- Location -->
    <Card class="overflow-hidden">
      <!-- Map -->
      <div class="h-24 bg-gray-200"></div>
      
      <!-- Address -->
      <div class="p-5">
        <h3 class="text-xl font-semibold text-gray-900 mb-2">Адрес</h3>
        <p class="text-gray-900">Ростов-на-Дону, ул. Ленина, 1</p>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
// This component displays company information including description, working hours, and location
</script>
