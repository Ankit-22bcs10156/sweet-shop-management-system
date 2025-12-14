'use client'

import { motion } from 'framer-motion'
import { Sweet } from '@/types'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

interface SweetCardProps {
  sweet: Sweet
  onPurchase: (id: string) => void
}

export function SweetCard({ sweet, onPurchase }: SweetCardProps) {
  const { user } = useAuth()
  const isOutOfStock = sweet.quantity === 0

  const handlePurchase = async () => {
    if (isOutOfStock) return

    try {
      const res = await fetch(`/api/sweets/${sweet.id}/purchase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ quantity: 1 }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Purchase failed')
      }

      toast.success(`Purchased ${sweet.name}!`)
      onPurchase(sweet.id)
    } catch (error: any) {
      toast.error(error.message || 'Purchase failed')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-xl bg-white shadow-lg transition-shadow hover:shadow-xl dark:bg-gray-800"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 opacity-0 transition-opacity group-hover:opacity-100" />
      
      <div className="relative p-6">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {sweet.name}
            </h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {sweet.category}
            </p>
          </div>
          <div className="text-3xl">
            {sweet.category === 'Candy' && '🍬'}
            {sweet.category === 'Chocolate' && '🍫'}
            {sweet.category === 'Cake' && '🍰'}
            {sweet.category === 'Cookie' && '🍪'}
            {sweet.category === 'Ice Cream' && '🍦'}
            {!['Candy', 'Chocolate', 'Cake', 'Cookie', 'Ice Cream'].includes(sweet.category) && '🍭'}
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-pink-600 dark:text-pink-400">
            ${sweet.price.toFixed(2)}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isOutOfStock
                ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : `${sweet.quantity} in stock`}
          </span>
        </div>

        {user && (
          <button
            onClick={handlePurchase}
            disabled={isOutOfStock}
            className={`w-full rounded-lg px-4 py-2 font-medium text-white transition-all ${
              isOutOfStock
                ? 'cursor-not-allowed bg-gray-400'
                : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : 'Purchase'}
          </button>
        )}
      </div>
    </motion.div>
  )
}

