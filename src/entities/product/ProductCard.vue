<template>
  <Card class="overflow-hidden">
    <!-- Image Section -->
    <div class="relative">
      <div class="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden">
        <img 
          v-if="product.image"
          :src="product.image" 
          :alt="product.name"
          class="w-full h-full object-cover"
        >
        <div v-else class="w-full h-full flex items-center justify-center">
          <span class="text-gray-500 text-sm">Нет фото</span>
        </div>
      </div>
      
      <!-- Tags -->
      <div class="absolute top-2 left-2 flex gap-1">
        <Tag 
          v-if="product.views"
          :label="product.views.toString()"
          icon="visibility"
        />
        <Tag 
          v-if="product.days"
          :label="product.days"
          icon="calendar"
        />
      </div>
      
      <!-- Action Button -->
      <button 
        v-if="showActions"
        class="absolute top-2 right-2 p-2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-xl transition-all"
      >
        <Icon name="more" class="w-4 h-4 text-gray-900" />
      </button>
    </div>
    
    <!-- Content Section -->
    <div class="p-3">
      <!-- Price -->
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-1">
          <span class="text-lg font-semibold text-gray-900">{{ product.price }}</span>
          <span v-if="product.unit" class="text-sm text-gray-500">{{ product.unit }}</span>
        </div>
        <Counter v-if="product.views" :count="product.views" />
      </div>
      
      <!-- Name -->
      <h3 class="text-sm font-medium text-gray-900 line-clamp-2 mb-2">
        {{ product.name }}
      </h3>
      
      <!-- Status -->
      <div v-if="product.status" class="flex gap-1">
        <Tag 
          v-if="product.status === 'promoted'"
          label="Продвигается"
          variant="success"
        />
        <Tag 
          v-if="product.status === 'promote'"
          label="Продвинуть"
          variant="warning"
        />
        <Tag 
          v-if="product.status === 'hidden'"
          label="Скрыто"
          variant="error"
        />
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
interface Product {
  id: string
  name: string
  price: string
  unit?: string
  image?: string
  views?: number
  days?: string
  status?: 'promoted' | 'promote' | 'hidden'
}

interface Props {
  product: Product
  showActions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showActions: false
})
</script>