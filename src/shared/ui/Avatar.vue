<template>
  <div :class="avatarClasses">
    <NuxtImg 
      v-if="src" 
      :src="src" 
      :alt="alt"
      width="150"
      height="150"
      loading="lazy"
      format="webp"
      class="w-full h-full object-cover"
    />
    <div v-else class="w-full h-full bg-gray-200 flex items-center justify-center">
      <span class="text-gray-500 font-medium">{{ initials }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  name?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  name: ''
})

const initials = computed(() => {
  if (!props.name) return 'ИФ'
  return props.name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

const avatarClasses = computed(() => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg'
  }
  
  return [
    'rounded-full overflow-hidden flex-shrink-0',
    sizeClasses[props.size]
  ].join(' ')
})
</script>
