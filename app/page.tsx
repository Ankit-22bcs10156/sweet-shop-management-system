'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { SweetCard } from '@/components/SweetCard'
import { Sweet } from '@/types'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

function DashboardContent() {
  const [sweets, setSweets] = useState<Sweet[]>([])
  const [loading, setLoading] = useState(true)
  const [searchName, setSearchName] = useState('')
  const [searchCategory, setSearchCategory] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [categories, setCategories] = useState<string[]>([])

  const debouncedSearchName = useDebounce(searchName, 300)
  const debouncedSearchCategory = useDebounce(searchCategory, 300)
  const debouncedMinPrice = useDebounce(minPrice, 300)
  const debouncedMaxPrice = useDebounce(maxPrice, 300)

  const fetchSweets = useCallback(async () => {
    try {
      const params = new URLSearchParams()
      if (debouncedSearchName) params.append('name', debouncedSearchName)
      if (debouncedSearchCategory) params.append('category', debouncedSearchCategory)
      if (debouncedMinPrice) params.append('minPrice', debouncedMinPrice)
      if (debouncedMaxPrice) params.append('maxPrice', debouncedMaxPrice)

      const res = await fetch(`/api/sweets?${params.toString()}`, {
        credentials: 'include',
      })

      if (!res.ok) {
        const contentType = res.headers.get('content-type')
        if (contentType && contentType.includes('application/json')) {
          const error = await res.json()
          throw new Error(error.error || 'Failed to fetch sweets')
        } else {
          throw new Error('Failed to fetch sweets')
        }
      }

      const contentType = res.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        const data = await res.json()
        setSweets(data.sweets || [])

        // Extract unique categories
        const uniqueCategories = Array.from(
          new Set((data.sweets || []).map((s: Sweet) => s.category))
        ) as string[]
        setCategories(uniqueCategories)
      } else {
        throw new Error('Invalid response from server')
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to load sweets')
    } finally {
      setLoading(false)
    }
  }, [debouncedSearchName, debouncedSearchCategory, debouncedMinPrice, debouncedMaxPrice])

  useEffect(() => {
    fetchSweets()
  }, [fetchSweets])

  const handlePurchase = (sweetId: string) => {
    fetchSweets()
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-500 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">
            🍭 Sweet Shop
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover our delicious collection of sweets
          </p>
        </motion.div>

        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Search by Name
            </label>
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Search sweets..."
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Category
            </label>
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Min Price
            </label>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Max Price
            </label>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="100.00"
              min="0"
              step="0.01"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>

        {sweets.length === 0 ? (
          <div className="rounded-lg bg-white p-12 text-center shadow-lg dark:bg-gray-800">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No sweets found. Try adjusting your search filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sweets.map((sweet, index) => (
              <motion.div
                key={sweet.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <SweetCard sweet={sweet} onPurchase={handlePurchase} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}
