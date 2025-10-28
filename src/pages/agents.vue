<template>
  <!-- Page Title -->
  <div class="mb-8">
    <h1 class="text-3xl font-semibold text-gray-900 mb-2">Агенты</h1>
    <p class="text-gray-600">Найдено 3 агента</p>
  </div>
  
  <!-- Agents List -->
  <AgentList :agents="agents" />
</template>

<script setup lang="ts">
// Mock data for agents
const agents = [
  {
    id: '1',
    name: 'Иван Петров',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 4.8,
    reviews: '12 отзывов',
    isVerified: true,
    description: 'Опытный агент с 10-летним стажем. Помогу подобрать подходящий товар и оформить все необходимые документы.',
    phone: '+7 (999) 123-45-67',
    email: 'ivan.petrov@example.com',
    experience: '10 лет опыта',
    specialization: 'Ритуальные услуги'
  },
  {
    id: '2',
    name: 'Алексей Сидоров',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 4.6,
    reviews: '8 отзывов',
    isVerified: true,
    description: 'Специализируюсь на ритуальных услугах. Работаю с проверенными поставщиками и гарантирую качество.',
    phone: '+7 (999) 234-56-78',
    email: 'maria.sidorova@example.com',
    experience: '7 лет опыта',
    specialization: 'Организация похорон'
  },
  {
    id: '3',
    name: 'Алексей Козлов',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 4.9,
    reviews: '15 отзывов',
    isVerified: false,
    description: 'Молодой специалист с современным подходом. Быстро решаю вопросы и всегда на связи.',
    phone: '+7 (999) 345-67-89',
    email: 'alexey.kozlov@example.com',
    experience: '3 года опыта',
    specialization: 'Консультации'
  }
]

// Set page title
useHead({
  title: 'Агенты - Annoncé'
})
</script>
