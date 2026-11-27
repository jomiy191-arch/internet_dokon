import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import { useState } from 'react'

function Contact({ theme }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const isLight = theme === 'light'

  const submit = (event) => {
    event.preventDefault()
    if (!form.name || !form.phone || !form.message) {
      toast.error('Barcha maydonlarni to‘ldiring')
      return
    }
    toast.success('Xabaringiz yuborildi')
    setForm({ name: '', phone: '', message: '' })
  }

  const fieldClass = `h-12 w-full rounded-xl border px-4 outline-none focus:border-blue-500 ${isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/5'}`

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <div className="mb-10"><p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-400">Biz bilan bog‘laning</p><h1 className="text-4xl font-black sm:text-5xl">Aloqa</h1></div>
      <div className="grid gap-7 lg:grid-cols-[1fr_1.15fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {[
            [Phone, 'Telefon', '+998 90 123 45 67'],
            [Mail, 'Email', 'info@internetdokon.uz'],
            [MapPin, 'Manzil', 'Toshkent, O‘zbekiston'],
            [Clock3, 'Ish vaqti', 'Har kuni 09:00–21:00'],
          // eslint-disable-next-line no-unused-vars
          ].map(([Icon, label, value]) => (
            <div key={label} className={`flex items-center gap-4 rounded-2xl border p-5 ${isLight ? 'border-slate-200 bg-white/80' : 'border-white/10 bg-white/5'}`}>
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-500/20 to-violet-600/20 text-blue-400"><Icon size={21} /></div>
              <div><p className="text-sm text-slate-500">{label}</p><p className="mt-1 font-bold">{value}</p></div>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className={`rounded-3xl border p-5 sm:p-7 ${isLight ? 'border-slate-200 bg-white/80' : 'border-white/10 bg-white/5'}`}>
          <h2 className="mb-5 text-2xl font-bold">Xabar yuboring</h2>
          <div className="grid gap-4 sm:grid-cols-2"><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className={fieldClass} placeholder="Ismingiz" /><input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className={fieldClass} placeholder="Telefon raqamingiz" /></div>
          <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} className={`mt-4 min-h-36 w-full resize-none rounded-xl border px-4 py-3 outline-none focus:border-blue-500 ${isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/5'}`} placeholder="Xabaringiz" />
          <button type="submit" className="mt-4 h-13 w-full rounded-2xl bg-linear-to-r from-blue-500 to-violet-600 font-bold text-white sm:w-auto sm:px-8">Yuborish</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
