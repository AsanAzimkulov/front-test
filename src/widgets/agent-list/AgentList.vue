<template>
  <div class="space-y-3">
    <AgentCard
      v-for="agent in agents"
      :key="agent.id"
      :agent="agent"
    />
  </div>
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
  phone?: string
  email?: string
  experience?: string
  specialization?: string
}

interface Props {
  agents: Agent[]
}

const props = defineProps<Props>()
</script>