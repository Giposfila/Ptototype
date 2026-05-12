'use client'

import { useState, createContext, useContext, useEffect } from 'react'
import type { CartItem } from '@/types'

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  clearCart: () => void
  count: number
}

const CartContext = createContext<CartContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  clearCart: () => {},
  count: 0,
})

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('kp-cart')
    if (stored) {
      try {
        setItems(JSON.parse(stored) as CartItem[])
      } catch {}
    }
  }, [])

  const save = (newItems: CartItem[]) => {
    setItems(newItems)
    localStorage.setItem('kp-cart', JSON.stringify(newItems))
  }

  const addItem = (item: CartItem) => {
    if (!items.find((i) => i.id === item.id)) {
      save([...items, item])
    }
  }

  const removeItem = (id: string) => {
    save(items.filter((i) => i.id !== id))
  }

  const clearCart = () => save([])

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, count: items.length }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}

export function CartButton({ item }: { item: CartItem }) {
  const { addItem, removeItem, items } = useCart()
  const inCart = items.some((i) => i.id === item.id)

  return (
    <button
      onClick={() => (inCart ? removeItem(item.id) : addItem(item))}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all min-h-[44px] ${
        inCart
          ? 'bg-green-100 text-green-700 border border-green-300'
          : 'bg-brand-blue text-white hover:bg-brand-blue-dark'
      }`}
      aria-label={inCart ? 'Удалить из КП' : 'Добавить в КП'}
    >
      {inCart ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          В КП
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          В КП
        </>
      )}
    </button>
  )
}

export function FloatingCartButton() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  if (count === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="relative bg-brand-blue text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl hover:bg-brand-blue-dark transition-colors"
        aria-label={`Корзина КП: ${count} позиций`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <span className="absolute -top-1 -right-1 bg-brand-cyan text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {count}
        </span>
      </button>
    </div>
  )
}
