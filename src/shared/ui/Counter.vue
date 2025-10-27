<template>
  <div 
    v-if="count > 0"
    :class="counterClasses"
  >
    {{ count }}
  </div>
</template>

<script setup lang="ts">
interface Props {
  count: number
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'sm'
})

const counterClasses = computed(() => {
  const baseClasses = 'bg-blue-600 text-white font-semibold rounded-full flex items-center justify-center'
  
  const sizeClasses = {
    sm: 'w-5 h-5 text-xs',
    md: 'w-6 h-6 text-sm'
  }
  
  return [
    baseClasses,
    sizeClasses[props.size]
  ].join(' ')
})
</script>