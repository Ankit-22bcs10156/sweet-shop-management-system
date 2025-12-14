import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

export const createSweetSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  price: z.number().positive('Price must be positive'),
  quantity: z.number().int().min(0, 'Quantity must be non-negative'),
})

export const updateSweetSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  category: z.string().min(1, 'Category is required').optional(),
  price: z.number().positive('Price must be positive').optional(),
  quantity: z.number().int().min(0, 'Quantity must be non-negative').optional(),
})

export const purchaseSweetSchema = z.object({
  quantity: z.number().int().positive('Quantity must be positive'),
})

export const restockSweetSchema = z.object({
  quantity: z.number().int().positive('Quantity must be positive'),
})

export const searchSweetSchema = z.object({
  name: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.number().nonnegative().optional(),
  maxPrice: z.number().nonnegative().optional(),
})

