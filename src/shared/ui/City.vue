<template>
  <div :class="cityClasses">
    <Icon name="location" class="w-4 h-4 text-gray-900" />
    <span class="text-gray-900">{{ city }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  city: string
}

const props = defineProps<Props>()

const cityClasses = computed(() => [
  'flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg'
])
</script>