<template>
  <div :class="spacerClasses"></div>
</template>

<script setup lang="ts">
interface Props {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  orientation?: 'horizontal' | 'vertical'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  orientation: 'vertical'
})

const spacerClasses = computed(() => {
  const sizeClasses = {
    xs: 'h-1',
    sm: 'h-2',
    md: 'h-4',
    lg: 'h-6',
    xl: 'h-8',
    '2xl': 'h-12'
  }
  
  const orientationClasses = {
    horizontal: 'w-full h-0',
    vertical: 'h-full w-0'
  }
  
  return [
    orientationClasses[props.orientation],
    props.orientation === 'vertical' ? sizeClasses[props.size] : ''
  ].join(' ')
})
</script>