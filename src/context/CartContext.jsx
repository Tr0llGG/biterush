import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { buildCartLineKey } from '../data/menu'

const STORAGE_KEY = 'biterush-cart'

const CartContext = createContext(null)

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [pulseCart, setPulseCart] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '' })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const showToast = useCallback((message) => {
    setToast({ show: true, message })
    setTimeout(() => setToast({ show: false, message: '' }), 3200)
  }, [])

  const triggerPulse = useCallback(() => {
    setPulseCart(true)
    setTimeout(() => setPulseCart(false), 600)
  }, [])

  const addItem = useCallback(
    (line) => {
      setItems((prev) => {
        const key = buildCartLineKey(line.productId, line.sizeId, line.addonIds)
        const existing = prev.find((i) => i.lineKey === key)
        if (existing) {
          return prev.map((i) =>
            i.lineKey === key ? { ...i, quantity: i.quantity + 1 } : i,
          )
        }
        return [
          ...prev,
          {
            ...line,
            lineKey: key,
            quantity: 1,
          },
        ]
      })
      triggerPulse()
      showToast(`${line.name} добавлен в корзину`)
    },
    [triggerPulse, showToast],
  )

  const increment = useCallback((lineKey) => {
    setItems((prev) =>
      prev.map((i) =>
        i.lineKey === lineKey ? { ...i, quantity: i.quantity + 1 } : i,
      ),
    )
  }, [])

  const decrement = useCallback((lineKey) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.lineKey === lineKey ? { ...i, quantity: i.quantity - 1 } : i,
        )
        .filter((i) => i.quantity > 0),
    )
  }, [])

  const removeItem = useCallback((lineKey) => {
    setItems((prev) => prev.filter((i) => i.lineKey !== lineKey))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  )

  const totalSum = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      itemCount,
      totalSum,
      pulseCart,
      toast,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart,
    }),
    [
      items,
      itemCount,
      totalSum,
      pulseCart,
      toast,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
