import Fuse from 'fuse.js'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import ProductImage from '../components/ProductImage.jsx'

const formatPrice = (price) => new Intl.NumberFormat('uz-UZ').format(price) + " so'm"

function Catalog({ theme }) {
  const [query, setQuery] = useState('')
  const [brand, setBrand] = useState('Hammasi')
  const [storage, setStorage] = useState('Hammasi')
  const [priceRange, setPriceRange] = useState('hammasi')
  const [sort, setSort] = useState('popular')
  const isLight = theme === 'light'

  const brands = ['Hammasi', ...new Set(products.map((product) => product.brand))]
  const storages = ['Hammasi', ...new Set(products.map((product) => product.storage))]

  const filteredProducts = useMemo(() => {
    let result = products

    if (query.trim()) {
      const fuse = new Fuse(products, {
        keys: ['name', 'brand', 'storage', 'ram', 'color', 'description'],
        threshold: 0.35,
      })
      result = fuse.search(query).map((entry) => entry.item)
    }

    result = result.filter((product) => brand === 'Hammasi' || product.brand === brand)
    result = result.filter((product) => storage === 'Hammasi' || product.storage === storage)

    if (priceRange !== 'hammasi') {
      const [min, max] = priceRange.split('-').map(Number)
      result = result.filter((product) => product.price >= min && (max ? product.price <= max : true))
    }

    return [...result].sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return a.id - b.id
    })
  }, [query, brand, storage, priceRange, sort])

  const resetFilters = () => {
    setQuery('')
    setBrand('Hammasi')
    setStorage('Hammasi')
    setPriceRange('hammasi')
    setSort('popular')
  }

  const fieldClass = `h-12 w-full rounded-xl border px-3 text-sm outline-none transition focus:border-blue-500 ${
    isLight ? 'border-slate-200 bg-white text-slate-900' : 'border-white/10 bg-white/5 text-white'
  }`

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-400">Mobil texnika</p>
        <h1 className="text-4xl font-black sm:text-5xl">Katalog</h1>
      </div>

      <div className={`mb-8 rounded-2xl border p-4 backdrop-blur-xl ${isLight ? 'border-slate-200 bg-white/70' : 'border-white/10 bg-white/5'}`}>
        <div className="mb-4 flex items-center gap-2 text-sm font-bold"><SlidersHorizontal size={18} className="text-blue-400" /> Filtrlash</div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="relative lg:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className={`${fieldClass} pl-10`} placeholder="Qidiruv..." />
          </label>
          <select value={brand} onChange={(event) => setBrand(event.target.value)} className={fieldClass} aria-label="Brend">
            {brands.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={storage} onChange={(event) => setStorage(event.target.value)} className={fieldClass} aria-label="Xotira">
            {storages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={priceRange} onChange={(event) => setPriceRange(event.target.value)} className={fieldClass} aria-label="Narx">
            <option value="hammasi">Barcha narxlar</option>
            <option value="0-5000000">5 mln gacha</option>
            <option value="5000000-10000000">5–10 mln</option>
            <option value="10000000-">10 mln+</option>
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className={fieldClass} aria-label="Saralash">
            <option value="popular">Mashhur</option>
            <option value="low">Arzon narx</option>
            <option value="high">Qimmat narx</option>
            <option value="name">Nomi bo'yicha</option>
          </select>
        </div>
        <button type="button" onClick={resetFilters} className="mt-3 text-sm font-bold text-blue-400 hover:text-violet-400">Filtrlarni tozalash</button>
      </div>

      <p className={`mb-5 text-sm ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{filteredProducts.length} ta mahsulot</p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`} className={`group overflow-hidden rounded-3xl border p-3 transition duration-300 hover:-translate-y-2 ${isLight ? 'border-slate-200 bg-white/80' : 'border-white/10 bg-white/5'}`}>
            <div className="group/image relative aspect-square overflow-hidden rounded-2xl bg-linear-to-br from-blue-500/10 to-violet-500/20">
              <div className="pointer-events-none absolute inset-x-[15%] bottom-4 h-10 rounded-full bg-violet-500/20 blur-2xl" />
              <ProductImage src={product.image} name={product.name} className="relative z-10 aspect-square h-full w-full object-contain p-5 transition duration-500 group-hover/image:scale-105" containerClassName="relative z-10 h-full w-full" />
            </div>
            <div className="px-2 pb-2 pt-5">
              <p className="mb-1 text-xs font-bold text-blue-400">{product.brand}</p>
              <h2 className="text-lg font-bold">{product.name}</h2>
              <p className={`mt-2 text-sm ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{product.storage} • {product.ram}</p>
              <p className="mt-4 bg-linear-to-r from-sky-400 to-violet-500 bg-clip-text text-lg font-black text-transparent">{formatPrice(product.price)}</p>
            </div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && <div className="rounded-3xl border border-white/10 py-16 text-center text-slate-400">Mahsulot topilmadi.</div>}
    </div>
  )
}

export default Catalog
