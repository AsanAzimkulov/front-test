<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :show-actions="showActions"
    />
  </div>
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
  products: Product[]
  showActions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showActions: false
})
</script>