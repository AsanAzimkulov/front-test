<template>
  <svg 
    :class="iconClasses"
    :width="size" 
    :height="size" 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      v-if="name === 'close'"
      d="M18 6L6 18M6 6L18 18" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'menu'"
      d="M3 12H21M3 6H21M3 18H21" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'dropdown'"
      d="M6 9L12 15L18 9" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'check'"
      d="M20 6L9 17L4 12" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'visibility'"
      d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" 
      stroke="currentColor" 
      stroke-width="2"
    />
    <circle 
      v-if="name === 'visibility'"
      cx="12" 
      cy="12" 
      r="3" 
      stroke="currentColor" 
      stroke-width="2"
    />
    <path 
      v-else-if="name === 'calendar'"
      d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'bag'"
      d="M6 2L3 6V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6L18 2H6Z" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'user'"
      d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <circle 
      v-if="name === 'user'"
      cx="12" 
      cy="7" 
      r="4" 
      stroke="currentColor" 
      stroke-width="2"
    />
    <path 
      v-else-if="name === 'premium'"
      d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'star'"
      d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'arrow-down'"
      d="M6 9L12 15L18 9" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'arrow-left'"
      d="M15 18L9 12L15 6" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'arrow-right'"
      d="M9 18L15 12L9 6" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
    <path 
      v-else-if="name === 'location'"
      d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.3639 3.63604C20.0518 5.32387 21 7.61305 21 10Z" 
      stroke="currentColor" 
      stroke-width="2"
    />
    <circle 
      v-if="name === 'location'"
      cx="12" 
      cy="10" 
      r="3" 
      stroke="currentColor" 
      stroke-width="2"
    />
    <path 
      v-else-if="name === 'plates'"
      d="M3 6H21M3 12H21M3 18H21" 
      stroke="currentColor" 
      stroke-width="2" 
      stroke-linecap="round" 
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup lang="ts">
interface Props {
  name: string
  size?: number | string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,
  class: ''
})

const iconClasses = computed(() => {
  return [
    'flex-shrink-0',
    props.class
  ].join(' ')
})
</script>
