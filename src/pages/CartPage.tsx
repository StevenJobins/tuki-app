import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { CountrySelect, productPath } from '../components/ShopParts'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/useTranslation'
import { formatPrice, sizedImage } from '../lib/shopify'

export default function CartPage() {
  const { t, language } = useTranslation()
  const navigate = useNavigate()
  const { cart, busy, error, setQuantity, applyCode, removeCode, checkout } = useCart()
  const [code, setCode] = useState('')

  const lines = cart?.lines ?? []
  const empty = lines.length === 0

  const onApply = async () => {
    if (!code.trim()) return
    try {
      await applyCode(code)
      setCode('')
    } catch { /* Fehler steht in error */ }
  }

  return (
    <div className="pb-24">
      <Header title={t.shop.cart} showBack />

      {empty ? (
        <div className="px-4 pt-10 text-center">
          <p className="text-gray-500">{t.shop.emptyCart}</p>
          <button
            onClick={() => navigate('/shop')}
            className="mt-4 px-5 py-2.5 rounded-full gradient-rot text-white font-medium"
          >
            {t.shop.toShop}
          </button>
        </div>
      ) : (
        <div className="px-4 max-w-2xl">
          <ul className="flex flex-col gap-3">
            {lines.map(line => {
              const m = line.merchandise
              const variantTitle = m.title !== 'Default Title' ? m.title : ''
              return (
                <li key={line.id} className="flex gap-3 bg-white rounded-2xl p-3 border border-gray-100">
                  <button
                    onClick={() => navigate(productPath(m.product.handle))}
                    className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-tuki-warm"
                  >
                    {m.image && <img src={sizedImage(m.image.url, 200)} alt="" className="w-full h-full object-cover" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 leading-snug">{m.product.title}</p>
                    {variantTitle && <p className="text-xs text-gray-500">{variantTitle}</p>}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center border border-gray-200 rounded-full" aria-label={t.shop.quantity}>
                        <button
                          disabled={busy}
                          onClick={() => setQuantity(line.id, line.quantity - 1).catch(() => {})}
                          className="w-8 h-8 text-gray-600"
                          aria-label={line.quantity === 1 ? t.shop.remove : '−'}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm">{line.quantity}</span>
                        <button
                          disabled={busy}
                          onClick={() => setQuantity(line.id, line.quantity + 1).catch(() => {})}
                          className="w-8 h-8 text-gray-600"
                          aria-label="+"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatPrice(line.cost.totalAmount, language)}
                      </span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {/* Rabattcode */}
          <div className="mt-5">
            <p className="text-xs font-medium text-gray-500 mb-1.5">{t.shop.discountCode}</p>
            <div className="flex gap-2">
              <input
                value={code}
                onChange={e => setCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && onApply()}
                autoCapitalize="characters"
                className="flex-1 min-w-0 bg-white border border-gray-200 rounded-xl px-3 py-2 text-base uppercase"
              />
              <button
                onClick={onApply}
                disabled={busy || !code.trim()}
                className="shrink-0 px-4 py-2 rounded-xl bg-tuki-blau text-white text-sm font-medium disabled:opacity-50"
              >
                {t.shop.apply}
              </button>
            </div>
            {cart?.discountCodes.map(d => (
              <div key={d.code} className="mt-2 flex items-center justify-between text-sm">
                <span className={d.applicable ? 'text-green-700' : 'text-gray-500'}>
                  {d.applicable ? '✓ ' : ''}{d.code}
                  {!d.applicable && <span className="block text-xs text-red-600">{t.shop.codeNotValid}</span>}
                </span>
                <button onClick={() => removeCode(d.code).catch(() => {})} className="text-xs text-gray-400 underline">
                  {t.shop.remove}
                </button>
              </div>
            ))}
          </div>

          {/* Summen */}
          <div className="mt-5 bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{t.shop.subtotal}</span>
              <span>{cart && formatPrice(cart.cost.subtotalAmount, language)}</span>
            </div>
            <div className="flex justify-between mt-1 text-base font-semibold text-gray-900">
              <span>{t.shop.total}</span>
              <span>{cart && formatPrice(cart.cost.totalAmount, language)}</span>
            </div>
            <p className="mt-2 text-xs text-gray-400">{t.shop.shippingNote}</p>
            <div className="mt-3"><CountrySelect /></div>
          </div>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <button
            onClick={checkout}
            disabled={busy}
            className="mt-4 w-full py-3.5 rounded-2xl gradient-rot text-white font-semibold disabled:opacity-50"
          >
            {t.shop.checkout}
          </button>
          <p className="mt-2 text-center text-xs text-gray-400">🔒 {t.shop.secureCheckout}</p>
        </div>
      )}
    </div>
  )
}
