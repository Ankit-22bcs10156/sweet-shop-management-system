export interface Sweet {
  id: string
  name: string
  category: string
  price: number
  quantity: number
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  role: 'USER' | 'ADMIN'
}

