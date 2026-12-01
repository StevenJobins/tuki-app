import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import { CartButton, PriceTag } from '../components/ShopParts'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/useTranslation'
import { Product, fetchProduct, sizedImage } from '../lib/shopify'

export default function ProductPage() {
  const { handle = '' } = useParams()
  const { t, language } = useTranslation()
  const { country, add, busy, error, clearError } = useCart()
  const [product, setProduct] = useState<Product | null | undefined>(undefined)
  const [failed, setFailed] = useState(false)
  const [selected, setSelected] = useState<Record<string, string>>({})
  const [justAdded, setJustAdded] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    let alive = true
    setFailed(false)
    clearError()
    fetchProduct(decodeURIComponent(handle), language, country)
      .then(p => {
        if (!alive) return
        setProduct(p)
        // Erste verfuegbare Variante vorwaehlen
        const first = p?.variants.find(v => v.availableForSale) ?? p?.variants[0]
        if (first) setSelected(Object.fromEntries(first.selectedOptions.map(o => [o.name, o.value])))
      })
      .catch(() => alive && setFailed(true))
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handle, language, country])

  const variant = useMemo(
    () => product?.variants.find(v => v.selectedOptions.every(o => selected[o.name] === o.value)) ?? null,
    [product, selected],
  )

  // Bild der gewaehlten Variante zeigen, wenn es eines gibt
  useEffect(() => {
    if (!product || !variant?.image) return
    const i = product.images.findIndex(img => img.url === variant.image!.url)
    if (i >= 0) setImageIndex(i)
  }, [variant, product])

  const onAdd = async () => {
    if (!variant) return
    try {
      await add(variant.id, 1)
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 2500)
    } catch { /* Fehler steht in error */ }
  }

  // Optionen mit nur einem Wert (z. B. "Default Title") nicht anzeigen
  const visibleOptions = product?.options.filter(o => o.values.length > 1) ?? []
  const images = product?.images.length ? product.images : product?.featuredImage ? [product.featuredImage] : []

  return (
    <div className="pb-24">
      <Header title={t.shop.title} showBack />

      <div className="px-4 pb-3 flex justify-end">
        <CartButton />
      </div>

      {failed && <p className="px-4 text-sm text-gray-600">{t.shop.loadError}</p>}
      {product === null && <p className="px-4 text-sm text-gray-600">{t.shop.notFound}</p>}
      {product === undefined && !failed && (
        <div className="mx-4 aspect-square bg-white rounded-2xl animate-pulse" />
      )}

      {product && (
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:px-4">
          {/* Bilder */}
          <div>
            <div className="mx-4 lg:mx-0 aspect-square bg-tuki-warm rounded-2xl overflow-hidden">
              {images[imageIndex] && (
                <img
                  src={sizedImage(images[imageIndex].url, 900)}
                  alt={images[imageIndex].altText ?? product.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 px-4 lg:px-0 mt-2 overflow-x-auto no-scrollbar">
                {images.map((img, i) => (
                  <button
                    key={img.url}
                    onClick={() => setImageIndex(i)}
                    className={`w-16 h-16 shrink-0 rounded-xl overflow-hidden border-2 ${
                      i === imageIndex ? 'border-tuki-rot' : 'border-transparent'
                    }`}
                  >
                    <img src={sizedImage(img.url, 160)} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Kaufbereich */}
          <div className="px-4 lg:px-0 mt-4 lg:mt-0">
            <h1 className="text-xl font-semibold text-gray-900">{product.title}</h1>
            <div className="mt-1 text-lg">
              {variant && <PriceTag price={variant.price} compareAt={variant.compareAtPrice} />}
            </div>

            {visibleOptions.map(option => (
              <div key={option.name} className="mt-4">
                <p className="text-xs font-medium text-gray-500 mb-1.5">{option.name}</p>
                <div className="flex flex-wrap gap-2">
                  {option.values.map(value => {
                    const active = selected[option.name] === value
                    // Ist die Kombination mit diesem Wert lieferbar?
                    const candidate = product.variants.find(v =>
                      v.selectedOptions.every(o =>
                        o.name === option.name ? o.value === value : selected[o.name] === o.value,
                      ),
                    )
                    const available = candidate?.availableForSale ?? false
                    return (
                      <button
                        key={value}
                        onClick={() => setSelected(s => ({ ...s, [option.name]: value }))}
                        className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                          active
                            ? 'bg-tuki-rot text-white border-tuki-rot'
                            : 'bg-white text-gray-700 border-gray-200'
                        } ${available ? '' : 'opacity-40 line-through'}`}
                      >
                        {value}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            <button
              onClick={onAdd}
              disabled={!variant?.availableForSale || busy}
              className="mt-5 w-full py-3.5 rounded-2xl gradient-rot text-white font-semibold disabled:opacity-50"
            >
              {!variant?.availableForSale ? t.shop.soldOut : justAdded ? '✓ ' + t.shop.added : t.shop.addToCart}
            </button>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

            {product.description && (
              <p className="mt-6 text-sm text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
