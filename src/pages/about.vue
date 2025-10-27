<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <Header />
    
    <!-- Main Content -->
    <main class="container mx-auto px-8 py-8">
      <!-- Company Info -->
      <div class="mb-8">
        <CompanyInfo :company="company" />
      </div>
      
      <!-- Company Details -->
      <CompanyDetails />
    </main>
    
    <!-- Footer -->
    <Footer />
  </div>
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
