// Mock data for development

import type { Product, Agent, Company } from '../types'

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Гроб деревянный',
    price: '15 000',
    unit: '₽',
    views: 12,
    days: '2 дня',
    status: 'promoted'
  },
  {
    id: '2',
    name: 'Урна керамическая',
    price: '3 500',
    unit: '₽',
    views: 8,
    days: '1 день',
    status: 'promote'
  },
  {
    id: '3',
    name: 'Тапки ритуальные',
    price: '500',
    unit: '₽',
    views: 5,
    days: '3 дня',
    status: 'hidden'
  },
  {
    id: '4',
    name: 'Покрывало',
    price: '1 200',
    unit: '₽',
    views: 3,
    days: '1 день'
  }
]

export const mockAgents: Agent[] = [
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

export const mockCompany: Company = {
  id: '1',
  name: 'Ритуальные услуги "Память"',
  avatar: '',
  rating: 4.7,
  reviews: '24 отзыва',
  isVerified: true
}
