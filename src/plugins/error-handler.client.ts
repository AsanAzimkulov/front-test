// Plugins for the application

export default defineNuxtPlugin(() => {
  // Global error handler
  const handleError = (error: Error) => {
    console.error('Application error:', error)
  }
  
  // Global success handler
  const handleSuccess = (message: string) => {
    console.log('Success:', message)
  }
  
  return {
    provide: {
      handleError,
      handleSuccess
    }
  }
})
