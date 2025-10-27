<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <Header />
    
    <!-- Main Content -->
    <main class="container mx-auto px-8 py-8">
      <!-- Page Title -->
      <div class="mb-8">
        <h1 class="text-3xl font-semibold text-gray-900 mb-2">Агенты</h1>
        <p class="text-gray-600">Найдено 3 агента</p>
      </div>
      
      <!-- Agents List -->
      <AgentList :agents="agents" />
    </main>
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Mock data for agents
const agents = [
  {
    id: '1',
    name: 'Иван Петров',
    avatar: '',
    rating: 4.8,
    reviews: '12 отзывов',
    isVerified: true,
    description: 'Опытный агент с 10-летним стажем. Помогу подобрать подходящий товар и оформить все необходимые документы.'
  },
  {
    id: '2',
    name: 'Мария Сидорова',
    avatar: '',
    rating: 4.6,
    reviews: '8 отзывов',
    isVerified: true,
    description: 'Специализируюсь на ритуальных услугах. Работаю с проверенными поставщиками и гарантирую качество.'
  },
  {
    id: '3',
    name: 'Алексей Козлов',
    avatar: '',
    rating: 4.9,
    reviews: '15 отзывов',
    isVerified: false,
    description: 'Молодой специалист с современным подходом. Быстро решаю вопросы и всегда на связи.'
  }
]

// Set page title
useHead({
  title: 'Агенты - Annoncé'
})
</script>
