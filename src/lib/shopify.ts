/**
 * Shop der Tuki Family App: liest Produkte live aus Shopify (tuki.ch) und
 * fuehrt den Warenkorb ueber die Storefront API.
 *
 * Zugriff ohne Token ("tokenless"): Shopify erlaubt Produkte, Kollektionen und
 * den Warenkorb ohne Zugangsschluessel abzufragen, CORS ist offen (*).
 * Getestet am 01.12.2026 gegen www.tuki.ch.
 *
 * Gekauft wird immer im normalen Shopify-Checkout (cart.checkoutUrl). Damit
 * gelten Versand, Zahlarten, Rabattregeln und Bestellbestaetigung wie im
 * Onlineshop, und die Bestellung landet wie jede andere in Shopify.
 */

const ENDPOINT = 'https://www.tuki.ch/api/2025-07/graphql.json'

export type ShopCountry = 'CH' | 'DE' | 'AT' | 'LI'
export type ShopLanguage = 'DE' | 'FR' | 'EN'

export interface Money {
  amount: string
  currencyCode: string
}

export interface ProductImage {
  url: string
  altText: string | null
}

export interface ProductVariant {
  id: string
  title: string
  availableForSale: boolean
  price: Money
  compareAtPrice: Money | null
  selectedOptions: { name: string; value: string }[]
  image: ProductImage | null
}

export interface ProductSummary {
  id: string
  handle: string
  title: string
  availableForSale: boolean
  featuredImage: ProductImage | null
  priceRange: { minVariantPrice: Money }
  compareAtPriceRange: { maxVariantPrice: Money }
  tags: string[]
}

export interface Product extends ProductSummary {
  description: string
  images: ProductImage[]
  options: { name: string; values: string[] }[]
  variants: ProductVariant[]
}

export interface CartLine {
  id: string
  quantity: number
  cost: { totalAmount: Money }
  merchandise: {
    id: string
    title: string
    image: ProductImage | null
    price: Money
    product: { handle: string; title: string }
  }
}

export interface Cart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  lines: CartLine[]
  discountCodes: { code: string; applicable: boolean }[]
  cost: { subtotalAmount: Money; totalAmount: Money }
}

// ------------------------------------------------------------ Grundlagen

/** Land und Sprache bestimmen Preise, Waehrung und Texte. */
export function shopContext(language: string, country: ShopCountry) {
  const lang: ShopLanguage = language === 'fr' ? 'FR' : language === 'en' ? 'EN' : 'DE'
  return { country, language: lang }
}

const COUNTRY_KEY = 'tuki-shop-country'

/** Gespeichertes Land, sonst aus der Geraetesprache geraten (de-DE -> DE), sonst CH. */
export function loadCountry(): ShopCountry {
  try {
    const saved = localStorage.getItem(COUNTRY_KEY)
    if (saved === 'CH' || saved === 'DE' || saved === 'AT' || saved === 'LI') return saved
  } catch { /* kein Speicher */ }
  const langs = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : []
  for (const l of langs) {
    const region = l.split('-')[1]?.toUpperCase()
    if (region === 'DE' || region === 'AT' || region === 'LI' || region === 'CH') return region
  }
  return 'CH'
}

export function saveCountry(country: ShopCountry) {
  try { localStorage.setItem(COUNTRY_KEY, country) } catch { /* kein Speicher */ }
}

async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  if (!res.ok) throw new Error('Shop nicht erreichbar (' + res.status + ')')
  const json = await res.json()
  if (json.errors?.length) throw new Error(json.errors[0].message)
  return json.data as T
}

export function formatPrice(money: Money, language: string): string {
  const locale = language === 'fr' ? 'fr-CH' : language === 'en' ? 'en-CH' : 'de-CH'
  const amount = Number(money.amount)
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: money.currencyCode,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/** Shopify-Bilder in passender Groesse laden statt im Original. */
export function sizedImage(url: string, width: number): string {
  const sep = url.includes('?') ? '&' : '?'
  return `${url}${sep}width=${width}`
}

// ------------------------------------------------------------- Produkte

const SUMMARY_FIELDS = `
  id handle title availableForSale tags
  featuredImage { url altText }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { maxVariantPrice { amount currencyCode } }
`

/**
 * Die Bereiche des App-Shops, jeweils eine Kollektion aus tuki.ch.
 * `exclude` blendet Produkte aus, die in mehreren Kollektionen stecken.
 */
export const SHOP_SECTIONS = [
  { key: 'appExclusive', handle: 'app-exklusiv' },
  { key: 'towers', handle: 'frontpage' },
  { key: 'sets', handle: 'bundles' },
  { key: 'cloths', handle: 'tuki-startertuch' },
  { key: 'accessories', handle: 'tuki-anti-rutschmatten-set', exclude: /startertuch/i },
] as const

export type ShopSectionKey = (typeof SHOP_SECTIONS)[number]['key']

export async function fetchShopSections(language: string, country: ShopCountry) {
  const ctx = shopContext(language, country)
  // Eine Abfrage fuer alle Bereiche, mit Aliasen pro Kollektion
  const parts = SHOP_SECTIONS.map(
    (s, i) => `s${i}: collection(handle: "${s.handle}") { products(first: 30) { nodes { ${SUMMARY_FIELDS} } } }`,
  ).join('\n')
  const query = `query Sections($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) { ${parts} }`
  const data = await storefront<Record<string, { products: { nodes: ProductSummary[] } } | null>>(query, ctx)

  return SHOP_SECTIONS.map((s, i) => {
    const nodes = data[`s${i}`]?.products.nodes ?? []
    const exclude = 'exclude' in s ? s.exclude : null
    return {
      key: s.key as ShopSectionKey,
      products: nodes.filter(p => !(exclude && exclude.test(p.title))),
    }
  }).filter(s => s.products.length > 0)
}

export async function fetchProduct(handle: string, language: string, country: ShopCountry): Promise<Product | null> {
  const query = `query Product($handle: String!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ${SUMMARY_FIELDS}
      description
      images(first: 12) { nodes { url altText } }
      options { name optionValues { name } }
      variants(first: 100) { nodes {
        id title availableForSale
        price { amount currencyCode }
        compareAtPrice { amount currencyCode }
        selectedOptions { name value }
        image { url altText }
      } }
    }
  }`
  type Raw = Omit<Product, 'images' | 'options' | 'variants'> & {
    images: { nodes: ProductImage[] }
    options: { name: string; optionValues: { name: string }[] }[]
    variants: { nodes: ProductVariant[] }
  }
  const data = await storefront<{ product: Raw | null }>(query, { handle, ...shopContext(language, country) })
  const p = data.product
  if (!p) return null
  return {
    ...p,
    images: p.images.nodes,
    options: p.options.map(o => ({ name: o.name, values: o.optionValues.map(v => v.name) })),
    variants: p.variants.nodes,
  }
}

// ------------------------------------------------------------ Warenkorb

const CART_FIELDS = `
  id checkoutUrl totalQuantity
  discountCodes { code applicable }
  cost { subtotalAmount { amount currencyCode } totalAmount { amount currencyCode } }
  lines(first: 100) { nodes {
    id quantity
    cost { totalAmount { amount currencyCode } }
    merchandise { ... on ProductVariant {
      id title image { url altText }
      price { amount currencyCode }
      product { handle title }
    } }
  } }
`

type RawCart = Omit<Cart, 'lines'> & { lines: { nodes: CartLine[] } }

function normalizeCart(c: RawCart | null): Cart | null {
  return c ? { ...c, lines: c.lines.nodes } : null
}

interface CartResult {
  cart: RawCart | null
  userErrors: { message: string }[]
}

function unwrap(result: CartResult): Cart {
  if (result.userErrors?.length) throw new Error(result.userErrors[0].message)
  const cart = normalizeCart(result.cart)
  if (!cart) throw new Error('Warenkorb nicht gefunden')
  return cart
}

/** Liefert null, wenn der Warenkorb abgelaufen oder bereits bestellt ist. */
export async function getCart(cartId: string, language: string, country: ShopCountry): Promise<Cart | null> {
  const query = `query Cart($id: ID!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) { cart(id: $id) { ${CART_FIELDS} } }`
  const data = await storefront<{ cart: RawCart | null }>(query, { id: cartId, ...shopContext(language, country) })
  return normalizeCart(data.cart)
}

export async function createCart(
  lines: { merchandiseId: string; quantity: number }[],
  language: string,
  country: ShopCountry,
): Promise<Cart> {
  const ctx = shopContext(language, country)
  const query = `mutation Create($input: CartInput!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartCreate(input: $input) { cart { ${CART_FIELDS} } userErrors { message } }
  }`
  const input = {
    lines,
    buyerIdentity: { countryCode: country },
    // Damit App-Bestellungen in Shopify erkennbar sind
    attributes: [{ key: 'Kanal', value: 'Tuki Family App' }],
  }
  const data = await storefront<{ cartCreate: CartResult }>(query, { input, ...ctx })
  return unwrap(data.cartCreate)
}

export async function addLines(cartId: string, lines: { merchandiseId: string; quantity: number }[], language: string, country: ShopCountry) {
  const query = `mutation Add($cartId: ID!, $lines: [CartLineInput!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
  }`
  const data = await storefront<{ cartLinesAdd: CartResult }>(query, { cartId, lines, ...shopContext(language, country) })
  return unwrap(data.cartLinesAdd)
}

export async function updateLine(cartId: string, lineId: string, quantity: number, language: string, country: ShopCountry) {
  const query = `mutation Update($cartId: ID!, $lines: [CartLineUpdateInput!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
  }`
  const data = await storefront<{ cartLinesUpdate: CartResult }>(query, {
    cartId, lines: [{ id: lineId, quantity }], ...shopContext(language, country),
  })
  return unwrap(data.cartLinesUpdate)
}

export async function setDiscountCodes(cartId: string, codes: string[], language: string, country: ShopCountry) {
  const query = `mutation Codes($cartId: ID!, $codes: [String!]!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $codes) { cart { ${CART_FIELDS} } userErrors { message } }
  }`
  const data = await storefront<{ cartDiscountCodesUpdate: CartResult }>(query, {
    cartId, codes, ...shopContext(language, country),
  })
  return unwrap(data.cartDiscountCodesUpdate)
}

/** Land eines bestehenden Warenkorbs wechseln (Preise und Waehrung passen sich an). */
export async function setCartCountry(cartId: string, language: string, country: ShopCountry) {
  const query = `mutation Buyer($cartId: ID!, $buyer: CartBuyerIdentityInput!, $country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyer) { cart { ${CART_FIELDS} } userErrors { message } }
  }`
  const data = await storefront<{ cartBuyerIdentityUpdate: CartResult }>(query, {
    cartId, buyer: { countryCode: country }, ...shopContext(language, country),
  })
  return unwrap(data.cartBuyerIdentityUpdate)
}
