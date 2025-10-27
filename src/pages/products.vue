<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <Header />
    
    <!-- Main Content -->
    <main class="container mx-auto px-8 py-8">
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
    </main>
    
    <!-- Footer -->
    <Footer />
  </div>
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
    status: 'promoted' as const
  },
  {
    id: '2',
    name: 'Урна керамическая',
    price: '3 500',
    unit: '₽',
    views: 8,
    days: '1 день',
    status: 'promote' as const
  },
  {
    id: '3',
    name: 'Тапки ритуальные',
    price: '500',
    unit: '₽',
    views: 5,
    days: '3 дня',
    status: 'hidden' as const
  },
  {
    id: '4',
    name: 'Покрывало',
    price: '1 200',
    unit: '₽',
    views: 3,
    days: '1 день'
  }
]

// Set page title
useHead({
  title: 'Товары и услуги - Annoncé'
})
</script>
