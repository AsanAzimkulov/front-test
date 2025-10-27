# Инструкции по развертыванию

## 🚀 Быстрый старт

1. **Клонирование репозитория**
   ```bash
   git clone <repository-url>
   cd Front-test
   ```

2. **Установка зависимостей**
   ```bash
   npm install
   ```

3. **Запуск в режиме разработки**
   ```bash
   npm run dev
   ```

4. **Открытие в браузере**
   ```
   http://localhost:3000
   ```

## 📦 Сборка для продакшена

```bash
# Сборка проекта
npm run build

# Предварительный просмотр
npm run preview
```

## 🌐 Развертывание

### Vercel
```bash
# Установка Vercel CLI
npm i -g vercel

# Развертывание
vercel
```

### Netlify
```bash
# Сборка
npm run build

# Загрузка папки .output/public
```

### Docker
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## 🔧 Конфигурация

### Переменные окружения
```env
NUXT_PUBLIC_API_URL=https://api.example.com
NUXT_PUBLIC_APP_NAME=Annoncé
```

### Настройка Tailwind
Файл `tailwind.config.js` содержит все необходимые настройки для проекта.

## 📱 Адаптивность

Проект полностью адаптивен и поддерживает:
- 📱 Мобильные устройства (320px+)
- 📱 Планшеты (768px+)
- 💻 Десктопы (1024px+)
- 🖥️ Большие экраны (1280px+)

## 🎨 Кастомизация

### Цвета
Основные цвета определены в `tailwind.config.js`:
- Primary: синий (#2563eb)
- Gray: серый (#6b7280)
- Success: зеленый (#10b981)
- Warning: желтый (#f59e0b)
- Error: красный (#ef4444)

### Шрифты
- Inter: основной шрифт
- Noto Serif: для логотипа

## 🐛 Отладка

### Логи
```bash
# Подробные логи
DEBUG=* npm run dev

# Логи Nuxt
NUXT_DEBUG=* npm run dev
```

### Инструменты разработчика
- Vue DevTools
- Nuxt DevTools
- Tailwind CSS IntelliSense

## 📊 Производительность

### Оптимизация
- Ленивая загрузка компонентов
- Оптимизация изображений
- Минификация CSS/JS
- Tree shaking

### Мониторинг
```bash
# Анализ бандла
npm run analyze
```

## 🔒 Безопасность

- CSP заголовки
- XSS защита
- CSRF токены
- Валидация входных данных

## 📈 SEO

- Мета-теги
- Open Graph
- Twitter Cards
- Структурированные данные
- Sitemap

## 🧪 Тестирование

```bash
# Запуск тестов
npm run test

# Покрытие кода
npm run test:coverage
```

## 📚 Документация

- [Nuxt 3](https://nuxt.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vue 3](https://vuejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
