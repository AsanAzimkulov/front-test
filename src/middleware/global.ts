// Middleware for the application

export default defineNuxtRouteMiddleware((to, from) => {
  // Add any global middleware logic here
  console.log('Navigating from', from.path, 'to', to.path)
})
