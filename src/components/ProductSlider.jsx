import { ShoppingCart } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { products } from '../data/products.js'
import { useCartStore } from '../store/cartStore.js'
import ProductImage from './ProductImage.jsx'

const formatPrice = (price) => new Intl.NumberFormat('uz-UZ').format(price) + " so'm"

function ProductSlider({ theme }) {
  const addItem = useCartStore((state) => state.addItem)
  const isLight = theme === 'light'

  const handleAdd = (product) => {
    addItem(product)
    toast.success(`${product.name} savatchaga qo'shildi`, {
      style: {
        borderRadius: '14px',
        background: isLight ? '#ffffff' : '#17171f',
        color: isLight ? '#0f172a' : '#f8fafc',
        border: '1px solid rgba(99,102,241,.28)',
      },
      iconTheme: { primary: '#6366f1', secondary: '#ffffff' },
    })
  }

  return (
    <section id="catalog" className="relative mx-auto max-w-7xl px-5 pb-28 lg:px-8">
      <Toaster position="top-right" />

      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-blue-400">Tanlangan modellar</p>
          <h2 className="text-3xl font-black sm:text-4xl">Top mahsulotlar</h2>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={18}
        slidesPerView={1.08}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 22 },
          1280: { slidesPerView: 4, spaceBetween: 22 },
        }}
        className="product-swiper pb-14!"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto">
            <article className={`group h-full rounded-3xl border p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${
              isLight
                ? 'border-slate-200/80 bg-white/70 shadow-xl shadow-slate-900/5'
                : 'border-white/10 bg-white/5 shadow-2xl shadow-violet-950/10'
            }`}>
              <div className="group/image relative aspect-square overflow-hidden rounded-2xl bg-linear-to-br from-blue-500/15 via-slate-900/5 to-violet-500/20">
                <div className="pointer-events-none absolute inset-x-[15%] bottom-4 h-12 rounded-full bg-blue-500/25 blur-2xl transition-opacity duration-500 group-hover/image:opacity-100" />
                <span className="absolute left-3 top-3 z-10 rounded-full border border-blue-400/20 bg-[#0a0a0f]/75 px-3 py-1 text-[11px] font-bold text-blue-300 backdrop-blur-md">
                  {product.brand}
                </span>
                <ProductImage
                  src={product.image}
                  name={product.name}
                  className="relative z-10 aspect-square h-full w-full object-contain p-5 transition-transform duration-500 group-hover/image:scale-105"
                  containerClassName="relative z-10 h-full w-full"
                />
                {!product.image && (
                  <span className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-400/20 bg-amber-500/10 px-2 py-1 text-[9px] font-bold text-amber-300">Rasm yo‘q</span>
                )}
              </div>

              <div className="px-2 pb-3 pt-5">
                <h3 className="text-lg font-bold">{product.name}</h3>
                <p className={`mt-2 min-h-10 text-sm leading-5 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  {product.description}
                </p>

                <div className={`mt-4 grid grid-cols-3 gap-2 rounded-xl p-2 text-center text-xs ${isLight ? 'bg-slate-100 text-slate-600' : 'bg-black/20 text-slate-300'}`}>
                  <span>{product.storage}</span>
                  <span className="border-x border-white/10">{product.ram}</span>
                  <span>{product.color}</span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="bg-linear-to-r from-sky-400 to-violet-500 bg-clip-text text-lg font-black text-transparent">
                    {formatPrice(product.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-600/20 transition hover:scale-105 active:scale-95"
                    aria-label={`${product.name} savatchaga qo'shish`}
                  >
                    <ShoppingCart size={19} />
                  </button>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default ProductSlider
