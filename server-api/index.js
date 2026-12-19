// Teknevia klonu – yerel JSON tabanlı Express API (port 3001)
const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

const app = express()
app.use(cors())
app.use(express.json())

const load = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, 'data', file), 'utf-8'))
const boats = load('boats.json')
const categories = load('categories.json')
const brands = load('brands.json')
const campaigns = load('campaigns.json')
const banners = load('banners.json')
const tours = load('tours.json')
const reviews = load('reviews.json')

// Türkçe karakter duyarsız arama için normalize
const norm = (s) => String(s || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')
const toNum = (v) => (v === undefined || v === '' || Number.isNaN(Number(v)) ? undefined : Number(v))

function paginate(list, query, defaultLimit = 12) {
  const page = Math.max(1, toNum(query.page) || 1)
  const limit = Math.min(100, Math.max(1, toNum(query.limit) || defaultLimit))
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  return { data: list.slice((page - 1) * limit, page * limit), total, page, limit, totalPages }
}

function sortList(list, sort) {
  const s = [...list]
  switch (sort) {
    case 'price_asc': return s.sort((a, b) => a.price - b.price)
    case 'price_desc': return s.sort((a, b) => b.price - a.price)
    case 'rating': return s.sort((a, b) => b.rating - a.rating)
    case 'reviews': return s.sort((a, b) => b.reviewCount - a.reviewCount)
    case 'capacity': return s.sort((a, b) => (b.capacity || 0) - (a.capacity || 0))
    case 'name': return s.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    default: return s.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating)
  }
}

// Kategori/marka/kampanya parametresi id ya da slug olarak gelebilir
const resolveId = (list, v) => { const f = list.find((x) => x.id === v || x.slug === v); return f ? f.id : v }

function filterBoats(query) {
  let list = boats
  const { category, brand, location, campaign, q, instant } = query
  const minPrice = toNum(query.minPrice)
  const maxPrice = toNum(query.maxPrice)
  const capacity = toNum(query.capacity)
  if (category) { const ids = String(category).split(',').map((c) => resolveId(categories, c)); list = list.filter((b) => ids.includes(b.categoryId)) }
  if (brand) { const id = resolveId(brands, brand); list = list.filter((b) => b.brandId === id) }
  if (campaign) { const id = resolveId(campaigns, campaign); list = list.filter((b) => b.campaignId === id) }
  if (location) { const locs = String(location).split(',').map(norm); list = list.filter((b) => locs.includes(norm(b.location))) }
  if (minPrice !== undefined) list = list.filter((b) => b.price >= minPrice)
  if (maxPrice !== undefined) list = list.filter((b) => b.price <= maxPrice)
  if (capacity !== undefined) list = list.filter((b) => b.capacity >= capacity)
  if (instant === 'true') list = list.filter((b) => b.isInstantBookable)
  if (query.featured === 'true') list = list.filter((b) => b.isFeatured)
  if (q) {
    const term = norm(q)
    list = list.filter((b) => {
      const cat = categories.find((c) => c.id === b.categoryId)
      return [b.name, b.location, b.description, cat && cat.name].some((f) => norm(f).includes(term))
    })
  }
  return sortList(list, query.sort)
}

const findBoat = (idOrSlug) => boats.find((b) => b.id === idOrSlug || b.slug === idOrSlug)
const notFound = (res, what) => res.status(404).json({ message: `${what} bulunamadı` })

// 1. Tekne listesi (filtre + sıralama + sayfalama)
app.get('/api/boats', (req, res) => res.json(paginate(filterBoats(req.query), req.query)))

// 2. Tekne detay (id veya slug)
app.get('/api/boats/:id', (req, res) => {
  const boat = findBoat(req.params.id)
  if (!boat) return notFound(res, 'Tekne')
  res.json({
    data: boat,
    category: categories.find((c) => c.id === boat.categoryId) || null,
    brand: brands.find((b) => b.id === boat.brandId) || null,
    campaign: campaigns.find((c) => c.id === boat.campaignId) || null,
  })
})

// 3. Tekne yorumları (sayfalama)
app.get('/api/boats/:id/reviews', (req, res) => {
  const boat = findBoat(req.params.id)
  if (!boat) return notFound(res, 'Tekne')
  const list = reviews.filter((r) => r.boatId === boat.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  res.json(paginate(list, req.query, 10))
})

// 4. Benzer tekneler (aynı kategori veya konum)
app.get('/api/boats/:id/similar', (req, res) => {
  const boat = findBoat(req.params.id)
  if (!boat) return notFound(res, 'Tekne')
  const limit = toNum(req.query.limit) || 4
  const list = boats
    .filter((b) => b.id !== boat.id && (b.categoryId === boat.categoryId || b.location === boat.location))
    .sort((a, b) => Number(b.categoryId === boat.categoryId) - Number(a.categoryId === boat.categoryId) || b.rating - a.rating)
    .slice(0, limit)
  res.json({ data: list, total: list.length })
})

// 5-6. Kategoriler
app.get('/api/categories', (_req, res) => res.json({ data: categories, total: categories.length }))
app.get('/api/categories/:slug', (req, res) => {
  const category = categories.find((c) => c.slug === req.params.slug || c.id === req.params.slug)
  if (!category) return notFound(res, 'Kategori')
  res.json({ data: category, boats: paginate(filterBoats({ ...req.query, category: category.id }), req.query) })
})

// 7-8. Markalar / şirketler
app.get('/api/brands', (_req, res) => res.json({ data: brands, total: brands.length }))
app.get('/api/brands/:slug', (req, res) => {
  const brand = brands.find((b) => b.slug === req.params.slug || b.id === req.params.slug)
  if (!brand) return notFound(res, 'Marka')
  res.json({ data: brand, boats: paginate(filterBoats({ ...req.query, brand: brand.id }), req.query) })
})

// 9-10. Kampanyalar
app.get('/api/campaigns', (_req, res) => res.json({ data: campaigns, total: campaigns.length }))
app.get('/api/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find((c) => c.slug === req.params.slug || c.id === req.params.slug)
  if (!campaign) return notFound(res, 'Kampanya')
  res.json({ data: campaign, boats: paginate(filterBoats({ ...req.query, campaign: campaign.id }), req.query) })
})

// 11. Arama (filtre + sıralama + sayfalama)
app.get('/api/search', (req, res) => res.json({ ...paginate(filterBoats(req.query), req.query), q: req.query.q || '' }))

// 12. Arama önerileri
app.get('/api/suggestions', (req, res) => {
  const term = norm(req.query.q)
  if (term.length < 2) return res.json({ data: [] })
  const out = []
  categories.filter((c) => norm(c.name).includes(term)).slice(0, 3).forEach((c) => out.push({ type: 'category', label: c.name, to: `/boats?category=${c.slug}` }))
  ;[...new Set(boats.map((b) => b.location))].filter((l) => norm(l).includes(term)).slice(0, 3).forEach((l) => out.push({ type: 'location', label: l, to: `/boats?location=${encodeURIComponent(l)}` }))
  brands.filter((b) => norm(b.name).includes(term)).slice(0, 2).forEach((b) => out.push({ type: 'brand', label: b.name, to: `/brands/${b.slug}` }))
  boats.filter((b) => norm(b.name).includes(term)).slice(0, 5).forEach((b) => out.push({ type: 'boat', label: b.name, to: `/boats/${b.slug}` }))
  res.json({ data: out.slice(0, 10) })
})

// 13. Banner'lar
app.get('/api/banners', (_req, res) => res.json({ data: banners, total: banners.length }))

// 14. Turlar (filtre: location, duration, q; sıralama; sayfalama)
app.get('/api/tours', (req, res) => {
  let list = tours
  if (req.query.location) list = list.filter((t) => norm(t.location) === norm(req.query.location))
  if (req.query.duration) list = list.filter((t) => norm(t.duration).includes(norm(req.query.duration)))
  if (req.query.q) list = list.filter((t) => norm(t.name).includes(norm(req.query.q)))
  res.json(paginate(sortList(list, req.query.sort), req.query, 9))
})

// 15. Lokasyonlar (filtre paneli için)
app.get('/api/locations', (_req, res) => {
  const map = {}
  boats.forEach((b) => { map[b.location] = (map[b.location] || 0) + 1 })
  res.json({ data: Object.entries(map).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count) })
})

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api', (_req, res) => res.status(404).json({ message: 'Uç nokta bulunamadı' }))

const PORT = Number(process.env.API_PORT) || 3001
app.listen(PORT, '0.0.0.0', () => console.log(`API sunucusu ${PORT} portunda çalışıyor`))
