<template>
  <Card class="overflow-hidden">
    <!-- Image Section -->
    <div class="relative">
      <div class="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden">
        <NuxtImg 
          v-if="product.image"
          :src="product.image" 
          :alt="product.name"
          width="400"
          height="300"
          loading="lazy"
          format="webp"
          class="w-full h-full object-cover"
        />
        <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
          <div class="text-center">
            <Icon name="image" class="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <span class="text-gray-500 text-sm">Нет фото</span>
          </div>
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
      
    </div>
    
    <!-- Content Section -->
    <div class="p-3">
      <!-- Price -->
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-1">
          <span class="text-lg font-semibold text-gray-900">{{ product.price }}</span>
          <span v-if="product.unit" class="text-sm text-gray-500">{{ product.unit }}</span>
        </div>
      </div>
      
      <!-- Name -->
      <h3 class="text-sm font-medium text-gray-900 line-clamp-2 mb-2">
        {{ product.name }}
      </h3>
      
      
      <!-- Divider Line -->
      <div class="w-full h-px bg-gray-200 mb-3"></div>
      
      <!-- Bottom Section -->
      <div class="flex items-center justify-between">
        <!-- Left Text -->
        <span 
          :class="getLeftTextClasses()"
          class="text-xs"
        >
          {{ product.leftText || 'Доступно' }}
        </span>
        
        <!-- Action Button -->
        <button 
          v-if="!product.status || product.status === 'promote'"
          class="px-4 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          {{ product.buttonText || 'Купить' }}
        </button>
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
  leftText?: string
  buttonText?: string
}

interface Props {
  product: Product
  showActions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showActions: false
})

const getLeftTextClasses = () => {
  if (props.product.status === 'promoted') {
    return 'text-green-600 font-medium'
  } else if (props.product.status === 'hidden') {
    return 'text-red-600 font-medium'
  } else {
    return 'text-gray-500'
  }
}
</script>