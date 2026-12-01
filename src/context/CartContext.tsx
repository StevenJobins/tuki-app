import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from 'react'
import { useApp } from './AppContext'
import { isNative } from '../lib/native'
import {
  Cart, ShopCountry, addLines, createCart, getCart, loadCountry, saveCountry,
  setCartCountry, setDiscountCodes, updateLine,
} from '../lib/shopify'

const CART_KEY = 'tuki-shop-cart-id'

interface CartContextType {
  cart: Cart | null
  count: number
  busy: boolean
  error: string | null
  country: ShopCountry
  setCountry: (c: ShopCountry) => Promise<void>
  add: (variantId: string, quantity?: number) => Promise<void>
  setQuantity: (lineId: string, quantity: number) => Promise<void>
  applyCode: (code: string) => Promise<void>
  removeCode: (code: string) => Promise<void>
  checkout: () => void
  clearError: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

function readCartId(): string | null {
  try { return localStorage.getItem(CART_KEY) } catch { return null }
}

function writeCartId(id: string | null) {
  try {
    if (id) localStorage.setItem(CART_KEY, id)
    else localStorage.removeItem(CART_KEY)
  } catch { /* kein Speicher */ }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { language } = useApp()
  const [cart, setCart] = useState<Cart | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [country, setCountryState] = useState<ShopCountry>(loadCountry)
  const countryRef = useRef(country)
  countryRef.current = country

  const remember = (c: Cart | null) => {
    setCart(c)
    writeCartId(c?.id ?? null)
  }

  // Warenkorb neu laden: beim Start, bei Sprachwechsel und wenn die App
  // wieder in den Vordergrund kommt (nach dem Checkout ist er dann leer).
  const refresh = useCallback(async () => {
    const id = readCartId()
    if (!id) return
    try {
      const c = await getCart(id, language, countryRef.current)
      // null = abgelaufen oder bestellt: dann frisch beginnen
      remember(c)
    } catch {
      /* offline: alten Stand behalten */
    }
  }, [language])

  useEffect(() => { refresh() }, [refresh])

  useEffect(() => {
    const onVisible = () => { if (document.visibilityState === 'visible') refresh() }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [refresh])

  const run = async (fn: () => Promise<Cart | null>) => {
    setBusy(true)
    setError(null)
    try {
      remember(await fn())
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
      throw e
    } finally {
      setBusy(false)
    }
  }

  const add = (variantId: string, quantity = 1) =>
    run(async () => {
      const line = [{ merchandiseId: variantId, quantity }]
      if (cart) {
        try {
          return await addLines(cart.id, line, language, country)
        } catch {
          // Warenkorb abgelaufen oder bereits bestellt: neuen anlegen
        }
      }
      return createCart(line, language, country)
    })

  const setQuantity = (lineId: string, quantity: number) =>
    run(async () => (cart ? updateLine(cart.id, lineId, Math.max(0, quantity), language, country) : null))

  const applyCode = (code: string) =>
    run(async () => {
      if (!cart) return null
      const existing = cart.discountCodes.map(d => d.code)
      const next = Array.from(new Set([...existing, code.trim().toUpperCase()]))
      return setDiscountCodes(cart.id, next, language, country)
    })

  const removeCode = (code: string) =>
    run(async () => {
      if (!cart) return null
      const next = cart.discountCodes.map(d => d.code).filter(c => c !== code)
      return setDiscountCodes(cart.id, next, language, country)
    })

  const setCountry = async (c: ShopCountry) => {
    saveCountry(c)
    setCountryState(c)
    if (cart) await run(() => setCartCountry(cart.id, language, c))
  }

  const checkout = () => {
    if (!cart) return
    // Im nativen Container oeffnet Capacitor fremde Adressen im Systembrowser
    // (Safari / Chrome), dort laufen Apple Pay, TWINT usw. wie gewohnt.
    // Im Browser (PWA) ein neuer Tab, damit die App offen bleibt.
    if (isNative) window.location.href = cart.checkoutUrl
    else window.open(cart.checkoutUrl, '_blank', 'noopener')
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        count: cart?.totalQuantity ?? 0,
        busy,
        error,
        country,
        setCountry,
        add,
        setQuantity,
        applyCode,
        removeCode,
        checkout,
        clearError: () => setError(null),
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
