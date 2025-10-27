<template>
  <div :class="dividerClasses"></div>
</template>

<script setup lang="ts">
interface Props {
  orientation?: 'horizontal' | 'vertical'
  thickness?: 'thin' | 'medium' | 'thick'
}

const props = withDefaults(defineProps<Props>(), {
  orientation: 'horizontal',
  thickness: 'thin'
})

const dividerClasses = computed(() => {
  const orientationClasses = {
    horizontal: 'w-full h-px',
    vertical: 'h-full w-px'
  }
  
  const thicknessClasses = {
    thin: 'bg-gray-300',
    medium: 'bg-gray-400',
    thick: 'bg-gray-500'
  }
  
  return [
    orientationClasses[props.orientation],
    thicknessClasses[props.thickness]
  ].join(' ')
})
</script>