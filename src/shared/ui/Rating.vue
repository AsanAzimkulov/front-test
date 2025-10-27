<template>
  <div :class="ratingClasses">
    <Icon 
      v-if="isVerified"
      name="premium" 
      class="w-4 h-4 text-gray-900"
    />
    <span v-if="isVerified" class="text-gray-900">{{ verifiedText }}</span>
    <span v-if="isVerified && rating" class="text-gray-900">•</span>
    <Icon 
      v-if="rating"
      name="star" 
      class="w-4 h-4 text-gray-900"
    />
    <span v-if="rating" class="text-gray-900">{{ rating }}</span>
    <span v-if="rating && reviews" class="text-gray-900">•</span>
    <span v-if="reviews" class="text-gray-900">{{ reviews }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  rating?: number
  reviews?: string
  isVerified?: boolean
  verifiedText?: string
}

const props = withDefaults(defineProps<Props>(), {
  isVerified: false,
  verifiedText: 'Проверен'
})

const ratingClasses = computed(() => [
  'flex items-center gap-1 text-sm'
])
</script>