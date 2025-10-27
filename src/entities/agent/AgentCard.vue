<template>
  <Card class="p-5">
    <div class="flex gap-5">
      <!-- Avatar -->
      <Avatar 
        :src="agent.avatar"
        :name="agent.name"
        size="xl"
        class="w-16 h-16"
      />
      
      <!-- Content -->
      <div class="flex-1 min-w-0">
        <!-- Name -->
        <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ agent.name }}</h3>
        
        <!-- Rating -->
        <Rating 
          :rating="agent.rating"
          :reviews="agent.reviews"
          :is-verified="agent.isVerified"
          class="mb-3"
        />
        
        <!-- Description -->
        <p class="text-sm text-gray-900 line-clamp-3">{{ agent.description }}</p>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
interface Agent {
  id: string
  name: string
  avatar?: string
  rating?: number
  reviews?: string
  isVerified?: boolean
  description: string
}

interface Props {
  agent: Agent
}

const props = defineProps<Props>()
</script>