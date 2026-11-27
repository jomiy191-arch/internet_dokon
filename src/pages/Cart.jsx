import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore.js'
import ProductImage from '../components/ProductImage.jsx'

const formatPrice = (price) => new Intl.NumberFormat('uz-UZ').format(price) + " so'm"

function Cart({ theme }) {
  const { items, increaseQuantity, decreaseQuantity, removeItem, clearCart } = useCartStore()
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const isLight = theme === 'light'
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name || !form.phone || !form.address) {
      toast.error('Iltimos, barcha maydonlarni to‘ldiring')
      return
    }
    toast.success('Buyurtmangiz qabul qilindi')
    clearCart()
    setForm({ name: '', phone: '', address: '' })
  }

  const fieldClass = `h-12 w-full rounded-xl border px-4 outline-none focus:border-blue-500 ${isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/5'}`

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pb-20 pt-28 text-center">
        <div className="grid size-20 place-items-center rounded-3xl bg-linear-to-br from-blue-500/20 to-violet-600/20 text-blue-400"><ShoppingBag size={36} /></div>
        <h1 className="mt-6 text-3xl font-black">Savatchangiz bo‘sh</h1>
        <p className="mt-3 text-slate-400">Sevimli telefonlaringizni katalogdan tanlang.</p>
        <Link to="/catalog" className="mt-7 rounded-2xl bg-linear-to-r from-blue-500 to-violet-600 px-6 py-3.5 font-bold text-white">Katalogga o‘tish</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <h1 className="mb-8 text-4xl font-black">Savatcha</h1>
      <div className="grid gap-7 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.id} className={`grid grid-cols-[92px_1fr] gap-4 rounded-2xl border p-3 sm:grid-cols-[120px_1fr] ${isLight ? 'border-slate-200 bg-white/80' : 'border-white/10 bg-white/5'}`}>
              <div className="h-28 overflow-hidden rounded-xl bg-white/5 sm:h-32">
                <ProductImage src={item.image} name={item.name} className="h-full w-full object-contain p-2" containerClassName="h-full w-full" />
              </div>
              <div className="min-w-0 py-1">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-xs font-bold text-blue-400">{item.brand}</p><h2 className="mt-1 font-bold sm:text-lg">{item.name}</h2></div>
                  <button type="button" onClick={() => removeItem(item.id)} className="text-slate-500 hover:text-red-400" aria-label="O'chirish"><Trash2 size={18} /></button>
                </div>
                <p className="mt-2 text-sm font-bold text-violet-400">{formatPrice(item.price)}</p>
                <div className="mt-3 flex items-center gap-3">
                  <button type="button" onClick={() => decreaseQuantity(item.id)} className="grid size-8 place-items-center rounded-lg border border-white/10"><Minus size={15} /></button>
                  <span className="min-w-5 text-center font-bold">{item.quantity}</span>
                  <button type="button" onClick={() => increaseQuantity(item.id)} className="grid size-8 place-items-center rounded-lg border border-white/10"><Plus size={15} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className={`h-fit rounded-3xl border p-5 ${isLight ? 'border-slate-200 bg-white/80' : 'border-white/10 bg-white/5'}`}>
          <h2 className="text-xl font-bold">Buyurtma</h2>
          <div className="my-5 flex justify-between border-y border-white/10 py-4"><span className="text-slate-400">Umumiy summa</span><strong className="text-lg text-violet-400">{formatPrice(total)}</strong></div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className={fieldClass} placeholder="Ismingiz" />
            <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className={fieldClass} placeholder="Telefon raqam" type="tel" />
            <textarea value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} className={`min-h-24 w-full resize-none rounded-xl border px-4 py-3 outline-none focus:border-blue-500 ${isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/5'}`} placeholder="Yetkazib berish manzili" />
            <button type="submit" className="h-13 w-full rounded-2xl bg-linear-to-r from-blue-500 to-violet-600 font-bold text-white">Buyurtma berish</button>
          </form>
        </aside>
      </div>
    </div>
  )
}

export default Cart
