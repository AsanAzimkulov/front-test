<template>
  <Card class="p-6">
    <div class="flex gap-6">
      <!-- Avatar -->
      <div class="flex-shrink-0">
        <Avatar 
          :src="agent.avatar"
          :name="agent.name"
          size="xl"
          class="w-20 h-20"
        />
      </div>
      
      <!-- Content -->
      <div class="flex-1 min-w-0">
        <!-- Header -->
        <div class="flex items-start justify-between mb-4">
          <div>
            <!-- Name -->
            <h3 class="text-xl font-semibold text-gray-900 mb-1">{{ agent.name }}</h3>
            
            <!-- Rating -->
            <div class="flex items-center gap-2 mb-2">
              <div class="flex items-center gap-1">
                <Icon name="star" :size="16" class="text-yellow-500" />
                <span class="text-sm font-medium text-gray-900">{{ agent.rating }}</span>
              </div>
              <span class="text-sm text-gray-500">{{ agent.reviews }}</span>
              <div v-if="agent.isVerified" class="flex items-center gap-1">
                <Icon name="check" :size="14" class="text-green-600" />
                <span class="text-xs text-green-600 font-medium">Проверен</span>
              </div>
            </div>
          </div>
          
          <!-- Contact Button -->
          <button class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Связаться
          </button>
        </div>
        
        <!-- Info Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <!-- Phone -->
          <div class="flex items-center gap-2">
            <Icon name="phone" :size="16" class="text-gray-400" />
            <span class="text-sm text-gray-600">{{ agent.phone }}</span>
          </div>
          
          <!-- Email -->
          <div class="flex items-center gap-2">
            <Icon name="mail" :size="16" class="text-gray-400" />
            <span class="text-sm text-gray-600">{{ agent.email }}</span>
          </div>
          
          <!-- Experience -->
          <div class="flex items-center gap-2">
            <Icon name="clock" :size="16" class="text-gray-400" />
            <span class="text-sm text-gray-600">{{ agent.experience }}</span>
          </div>
          
          <!-- Specialization -->
          <div class="flex items-center gap-2">
            <Icon name="briefcase" :size="16" class="text-gray-400" />
            <span class="text-sm text-gray-600">{{ agent.specialization }}</span>
          </div>
        </div>
        
        <!-- Description -->
        <p class="text-sm text-gray-700 leading-relaxed">{{ agent.description }}</p>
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
  phone?: string
  email?: string
  experience?: string
  specialization?: string
}

interface Props {
  agent: Agent
}

const props = defineProps<Props>()
</script>