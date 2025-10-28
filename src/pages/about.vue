<template>
  <!-- Page Title -->
<!--  <div class="mb-8">-->
<!--    <h1 class="text-3xl font-semibold text-gray-900 mb-2">О компании</h1> TODO: H1 -->
<!--    <p class="text-gray-600">Информация о нашей компании</p>-->
<!--  </div>-->

  <!-- Company Details -->
  <CompanyDetails />
</template>

<script setup lang="ts">
// Mock data for company
const company = {
  id: '1',
  name: 'Ритуальные услуги "Память"',
  avatar: '',
  rating: 4.7,
  reviews: '24 отзыва',
  isVerified: true
}

// Set page title
useHead({
  title: 'О компании - Annoncé'
})
</script>
