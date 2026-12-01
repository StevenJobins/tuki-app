import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import { CartButton, CountrySelect, ProductCard } from '../components/ShopParts'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/useTranslation'
import { ProductSummary, ShopSectionKey, fetchShopSections } from '../lib/shopify'

type Section = { key: ShopSectionKey; products: ProductSummary[] }

// Zwischenspeicher, damit der Shop beim Zurueckkehren sofort da ist
const cache = new Map<string, Section[]>()

export default function ShopPage() {
  const { t, language } = useTranslation()
  const { country } = useCart()
  const cacheKey = language + '|' + country
  const [sections, setSections] = useState<Section[] | null>(cache.get(cacheKey) ?? null)
  const [failed, setFailed] = useState(false)

  const load = useCallback(() => {
    setFailed(false)
    fetchShopSections(language, country)
      .then(s => {
        cache.set(cacheKey, s)
        setSections(s)
      })
      .catch(() => setFailed(true))
  }, [language, country, cacheKey])

  useEffect(() => {
    setSections(cache.get(cacheKey) ?? null)
    load()
  }, [load, cacheKey])

  return (
    <div className="pb-24">
      <Header title={t.shop.title} />

      <div className="px-4 pt-1 pb-3 flex items-center justify-between gap-3">
        <CountrySelect />
        <CartButton />
      </div>

      <p className="px-4 mb-4 text-sm text-gray-500">{t.shop.intro}</p>

      {failed && !sections && (
        <div className="mx-4 p-4 bg-white rounded-2xl border border-gray-100 text-sm text-gray-600">
          {t.shop.loadError}
          <button onClick={load} className="block mt-3 text-tuki-rot font-medium">{t.shop.retry}</button>
        </div>
      )}

      {!sections && !failed && (
        <div className="px-4 grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-white rounded-2xl animate-pulse" />
          ))}
        </div>
      )}

      {sections?.map((section, i) => (
        <motion.section
          key={section.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="mb-6"
        >
          <h2
            className={`px-4 mb-2 text-base font-semibold ${
              section.key === 'appExclusive' ? 'text-tuki-rot' : 'text-gray-800'
            }`}
          >
            {t.shop.sections[section.key] ?? section.key}
          </h2>
          <div className="px-4 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
            {section.products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </motion.section>
      ))}
    </div>
  )
}
