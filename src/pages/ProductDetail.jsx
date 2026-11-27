import { ArrowLeft, ShoppingCart } from 'lucide-react'
import toast from 'react-hot-toast'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCartStore } from '../store/cartStore.js'
import ProductImage from '../components/ProductImage.jsx'

const formatPrice = (price) => new Intl.NumberFormat('uz-UZ').format(price) + " so'm"

function ProductDetail({ theme }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))
  const addItem = useCartStore((state) => state.addItem)
  const isLight = theme === 'light'

  if (!product) return <div className="px-5 pb-24 pt-32 text-center">Mahsulot topilmadi.</div>

  const handleAdd = () => {
    addItem(product)
    toast.success(`${product.name} savatchaga qo'shildi`)
  }

  return (
    <div className="mx-auto min-h-[75vh] max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <Link to="/catalog" className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-blue-400"><ArrowLeft size={18} /> Katalogga qaytish</Link>
      <div className={`grid items-center gap-8 rounded-3xl border p-5 backdrop-blur-xl md:p-8 lg:grid-cols-2 ${isLight ? 'border-slate-200 bg-white/70' : 'border-white/10 bg-white/5'}`}>
        <div className="aspect-square overflow-hidden rounded-2xl bg-linear-to-br from-blue-500/10 to-violet-500/20">
          <ProductImage src={product.image} name={product.name} className="h-full w-full object-contain p-6" containerClassName="h-full w-full" />
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-400">{product.brand}</p>
          <h1 className="text-4xl font-black sm:text-5xl">{product.name}</h1>
          <p className={`mt-5 leading-7 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{product.description}</p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[['Xotira', product.storage], ['RAM', product.ram], ['Rang', product.color]].map(([label, value]) => (
              <div key={label} className={`rounded-2xl border p-4 ${isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-black/20'}`}>
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-1 font-bold">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <p className="bg-linear-to-r from-sky-400 to-violet-500 bg-clip-text text-3xl font-black text-transparent">{formatPrice(product.price)}</p>
            <button type="button" onClick={handleAdd} className="inline-flex h-14 items-center gap-3 rounded-2xl bg-linear-to-r from-blue-500 to-violet-600 px-6 font-bold text-white shadow-xl shadow-blue-600/20">
              <ShoppingCart size={20} /> Savatchaga qo‘shish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
