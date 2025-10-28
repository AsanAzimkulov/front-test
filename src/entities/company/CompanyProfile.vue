<template>
  <div class="text-center">
    <!-- Avatar -->
    <Avatar 
      :src="company.avatar"
      :name="company.name"
      size="xl"
      class="w-20 h-20 mx-auto mb-6"
    />
    
    <!-- Name -->
    <h2 class="text-2xl font-semibold text-gray-900 mb-3">{{ company.name }}</h2>
    
    <!-- Rating -->
    <Rating 
      :rating="company.rating"
      :reviews="company.reviews"
      :is-verified="company.isVerified"
      verified-text="Документы проверены"
      class="mb-8"
    />
    
    <!-- Action Button -->
    <Button 
      variant="primary" 
      size="xl"
      class="mb-8"
    >
      Показать номер телефона
    </Button>
    
    <!-- Tabs -->
    <CompanyTabs 
      :tabs="tabs"
      :active-tab="activeTab"
      @update:active-tab="updateActiveTab"
    />
  </div>
</template>

<script setup lang="ts">
interface Company {
  id: string
  name: string
  avatar?: string
  rating?: number
  reviews?: string
  isVerified?: boolean
}

interface Props {
  company: Company
}

const props = defineProps<Props>()

const activeTab = ref('about')

const tabs = [
  { id: 'about', label: 'О компании', count: 0 },
  { id: 'products', label: 'Товары и услуги', count: 0 },
  { id: 'reviews', label: 'Отзывы', count: 0 }
]

const updateActiveTab = (tabId: string) => {
  activeTab.value = tabId
}
</script>
