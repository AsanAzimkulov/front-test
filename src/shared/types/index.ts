// Types for the application

export interface Product {
  id: string
  name: string
  price: string
  unit?: string
  image?: string
  views?: number
  days?: string
  status?: 'promoted' | 'promote' | 'hidden'
}

export interface Agent {
  id: string
  name: string
  avatar?: string
  rating?: number
  reviews?: string
  isVerified?: boolean
  description: string
}

export interface Company {
  id: string
  name: string
  avatar?: string
  rating?: number
  reviews?: string
  isVerified?: boolean
}

export interface Tab {
  id: string
  label: string
  count?: number
}

export interface FilterOption {
  id: string
  label: string
  count?: number
}
