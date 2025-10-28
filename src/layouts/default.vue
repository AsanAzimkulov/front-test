<template>
  <div class="min-h-screen bg-white flex flex-col">
    <!-- Header -->
    <Header />
    
    <!-- Main Content -->
    <main class="flex-1 container mx-auto px-8 py-8">
      <!-- Company Header -->
      <CompanyHeader @open-modal="isCompanyModalOpen = true" />
      
      <!-- Page Content -->
      <slot />
    </main>
    
    <!-- Footer -->
    <Footer />
    
    <!-- Company Modal -->
    <CompanyModal 
      :is-open="isCompanyModalOpen"
      @update:is-open="isCompanyModalOpen = $event"
    />
  </div>
</template>

<script setup lang="ts">
const isCompanyModalOpen = ref(false)
</script>
