<template>
  <div :class="logoClasses">
    <span class="font-serif font-semibold text-black">Annoncé</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md'
})

const logoClasses = computed(() => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  }
  
  return [
    'flex items-center',
    sizeClasses[props.size]
  ].join(' ')
})
</script>