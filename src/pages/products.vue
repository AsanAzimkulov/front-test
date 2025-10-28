<template>
  <!-- Page Title -->
  <div class="mb-8">
    <h1 class="text-3xl font-semibold text-gray-900 mb-2">Товары и услуги</h1>
    <p class="text-gray-600">Найдено 4 объявления</p>
  </div>
  
  <!-- Filter Section -->
  <div class="mb-8">
    <Filter />
  </div>
  
  <!-- Products Grid -->
  <ProductList :products="products" :show-actions="true" />
</template>

<script setup lang="ts">
// Mock data for products
const products = [
  {
    id: '1',
    name: 'Гроб деревянный',
    price: '15 000',
    unit: '₽',
    views: 12,
    days: '2 дня',
    status: 'promoted' as const,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    leftText: 'Продвигается',
    buttonText: 'Купить'
  },
  {
    id: '2',
    name: 'Урна керамическая',
    price: '3 500',
    unit: '₽',
    views: 8,
    days: '1 день',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop',
    leftText: '8 просмотров',
    buttonText: 'Заказать'
  },
  {
    id: '3',
    name: 'Тапки ритуальные',
    price: '500',
    unit: '₽',
    views: 5,
    days: '3 дня',
    status: 'hidden' as const,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    leftText: 'Скрыто',
    buttonText: 'Связаться'
  },
  {
    id: '4',
    name: 'Покрывало',
    price: '1 200',
    unit: '₽',
    views: 3,
    days: '1 день',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop',
    leftText: '3 просмотра',
    buttonText: 'Купить'
  }
]

// Set page title
useHead({
  title: 'Товары и услуги - Annoncé'
})
</script>