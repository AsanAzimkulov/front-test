// Composables for the application

export const useProducts = () => {
  const products = ref<Product[]>([])
  
  const fetchProducts = async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    products.value = mockProducts
  }
  
  const addProduct = (product: Product) => {
    products.value.push(product)
  }
  
  const removeProduct = (id: string) => {
    products.value = products.value.filter(p => p.id !== id)
  }
  
  return {
    products: readonly(products),
    fetchProducts,
    addProduct,
    removeProduct
  }
}

export const useAgents = () => {
  const agents = ref<Agent[]>([])
  
  const fetchAgents = async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    agents.value = mockAgents
  }
  
  return {
    agents: readonly(agents),
    fetchAgents
  }
}

export const useCompany = () => {
  const company = ref<Company | null>(null)
  
  const fetchCompany = async () => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    company.value = mockCompany
  }
  
  return {
    company: readonly(company),
    fetchCompany
  }
}
