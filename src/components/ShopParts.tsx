import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/useTranslation'
import { ProductSummary, ShopCountry, formatPrice, sizedImage } from '../lib/shopify'

/** Pfad zur Produktseite. Shopify-Handles enthalten teils Sonderzeichen (®). */
export function productPath(handle: string) {
  return '/shop/' + encodeURIComponent(handle)
}

export function CartButton() {
  const { count } = useCart()
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate('/warenkorb')}
      aria-label={t.shop.cart}
      className="relative flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 shadow-sm"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8F5652" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {t.shop.cart}
      {count > 0 && (
        <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-tuki-rot text-white text-xs font-semibold flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  )
}

export function CountrySelect() {
  const { country, setCountry, busy } = useCart()
  const { t } = useTranslation()
  return (
    <label className="flex items-center gap-2 text-xs text-gray-500">
      {t.shop.country}
      <select
        value={country}
        disabled={busy}
        onChange={e => setCountry(e.target.value as ShopCountry).catch(() => {})}
        className="bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-700"
      >
        {(['CH', 'DE', 'AT', 'LI'] as ShopCountry[]).map(c => (
          <option key={c} value={c}>{t.shop.countries[c]}</option>
        ))}
      </select>
    </label>
  )
}

export function PriceTag({ price, compareAt, prefix }: {
  price: { amount: string; currencyCode: string }
  compareAt?: { amount: string; currencyCode: string } | null
  prefix?: string
}) {
  const { language } = useTranslation()
  const reduced = compareAt && Number(compareAt.amount) > Number(price.amount)
  return (
    <span className="flex items-baseline gap-1.5 flex-wrap">
      <span className={`font-semibold ${reduced ? 'text-tuki-rot' : 'text-gray-900'}`}>
        {prefix ? prefix + ' ' : ''}{formatPrice(price, language)}
      </span>
      {reduced && (
        <span className="text-xs text-gray-400 line-through">{formatPrice(compareAt!, language)}</span>
      )}
    </span>
  )
}

export function ProductCard({ product }: { product: ProductSummary }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const img = product.featuredImage
  return (
    <button
      onClick={() => navigate(productPath(product.handle))}
      className="text-left bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover flex flex-col"
    >
      <div className="aspect-square bg-tuki-warm overflow-hidden">
        {img && (
          <img
            src={sizedImage(img.url, 500)}
            alt={img.altText ?? product.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <span className="text-sm font-medium text-gray-800 leading-snug line-clamp-2">
          {product.title.replace('Tuki® ', '')}
        </span>
        <span className="mt-auto text-sm">
          {product.availableForSale ? (
            <PriceTag
              price={product.priceRange.minVariantPrice}
              compareAt={product.compareAtPriceRange.maxVariantPrice}
            />
          ) : (
            <span className="text-gray-400">{t.shop.soldOut}</span>
          )}
        </span>
      </div>
    </button>
  )
}
