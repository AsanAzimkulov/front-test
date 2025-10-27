<template>
  <div :class="tagClasses">
    <Icon v-if="icon" :name="icon" class="w-4 h-4" />
    <span>{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string
  icon?: string
  variant?: 'default' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'sm'
})

const tagClasses = computed(() => {
  const baseClasses = 'inline-flex items-center gap-2 font-medium'
  
  const variantClasses = {
    default: 'bg-black bg-opacity-60 text-white',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800'
  }
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs rounded-xl',
    md: 'px-3 py-2 text-sm rounded-xl'
  }
  
  return [
    baseClasses,
    variantClasses[props.variant],
    sizeClasses[props.size]
  ].join(' ')
})
</script>
