'use client'

import { useState, useEffect, useCallback } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AdminSweetModal } from '@/components/AdminSweetModal'
import { RestockModal } from '@/components/RestockModal'
import { Sweet } from '@/types'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

function AdminPanelContent() {
  const [sweets, setSweets] = useState<Sweet[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false)
  const [selectedSweet, setSelectedSweet] = useState<Sweet | null>(null)
  const [restockSweet, setRestockSweet] = useState<Sweet | null>(null)

  const fetchSweets = useCallback(async () => {
    try {
      const res = await fetch('/api/sweets', {
        credentials: 'include',
      })

      if (!res.ok) throw new Error('Failed to fetch sweets')

      const data = await res.json()
      setSweets(data.sweets)
    } catch (error) {
      toast.error('Failed to load sweets')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSweets()
  }, [fetchSweets])

  const handleDelete = async (sweet: Sweet) => {
    if (!confirm(`Are you sure you want to delete ${sweet.name}?`)) {
      return
    }

    try {
      const res = await fetch(`/api/sweets/${sweet.id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Delete failed')
      }

      toast.success('Sweet deleted successfully!')
      fetchSweets()
    } catch (error: any) {
      toast.error(error.message || 'Delete failed')
    }
  }

  const handleEdit = (sweet: Sweet) => {
    setSelectedSweet(sweet)
    setIsModalOpen(true)
  }

  const handleAdd = () => {
    setSelectedSweet(null)
    setIsModalOpen(true)
  }

  const handleRestock = (sweet: Sweet) => {
    setRestockSweet(sweet)
    setIsRestockModalOpen(true)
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
        <div className="mb-8 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              🛠️ Admin Panel
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Manage your sweet inventory
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className="rounded-lg bg-gradient-to-r from-pink-600 to-purple-600 px-6 py-3 font-medium text-white transition-all hover:from-pink-700 hover:to-purple-700"
          >
            + Add New Sweet
          </motion.button>
        </div>

        <div className="overflow-x-auto rounded-lg bg-white shadow-lg dark:bg-gray-800">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                  Quantity
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
              {sweets.map((sweet, index) => (
                <motion.tr
                  key={sweet.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {sweet.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {sweet.category}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    ${sweet.price.toFixed(2)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        sweet.quantity === 0
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                          : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      }`}
                    >
                      {sweet.quantity}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(sweet)}
                        className="rounded-lg bg-blue-600 px-3 py-1 text-white transition-colors hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleRestock(sweet)}
                        className="rounded-lg bg-green-600 px-3 py-1 text-white transition-colors hover:bg-green-700"
                      >
                        Restock
                      </button>
                      <button
                        onClick={() => handleDelete(sweet)}
                        className="rounded-lg bg-red-600 px-3 py-1 text-white transition-colors hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {sweets.length === 0 && (
            <div className="p-12 text-center text-gray-500 dark:text-gray-400">
              No sweets found. Add your first sweet!
            </div>
          )}
        </div>
      </div>

      <AdminSweetModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedSweet(null)
        }}
        sweet={selectedSweet}
        onSuccess={fetchSweets}
      />

      <RestockModal
        isOpen={isRestockModalOpen}
        onClose={() => {
          setIsRestockModalOpen(false)
          setRestockSweet(null)
        }}
        sweetId={restockSweet?.id || ''}
        sweetName={restockSweet?.name || ''}
        onSuccess={fetchSweets}
      />
    </div>
  )
}

export default function AdminPage() {
  return (
    <ProtectedRoute adminOnly>
      <AdminPanelContent />
    </ProtectedRoute>
  )
}

