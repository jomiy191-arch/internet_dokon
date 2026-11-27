import { Mail, MapPin, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer({ theme }) {
  const isLight = theme === 'light'

  return (
    <footer className={`border-t ${isLight ? 'border-slate-200 bg-slate-100/70' : 'border-white/10 bg-black/20'}`}>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-blue-500 to-violet-600 text-white"><Smartphone size={18} /></span><span className="bg-linear-to-r from-sky-400 to-violet-500 bg-clip-text font-black text-transparent">Internet Do&apos;kon</span></Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">Zamonaviy smartfonlar va mobil texnika uchun qulay onlayn do‘kon.</p>
        </div>
        <div><h2 className="mb-4 font-bold">Sahifalar</h2><div className="space-y-3 text-sm text-slate-500"><Link className="block hover:text-blue-400" to="/">Bosh sahifa</Link><Link className="block hover:text-blue-400" to="/catalog">Katalog</Link><Link className="block hover:text-blue-400" to="/cart">Savatcha</Link><Link className="block hover:text-blue-400" to="/contact">Aloqa</Link></div></div>
        <div><h2 className="mb-4 font-bold">Xizmatlar</h2><p className="text-sm leading-7 text-slate-500">Rasmiy kafolat<br />Yetkazib berish<br />Qulay to‘lov<br />Texnik yordam</p></div>
        <div><h2 className="mb-4 font-bold">Bog‘lanish</h2><div className="space-y-3 text-sm text-slate-500"><p className="flex items-center gap-2"><MapPin size={16} /> Toshkent</p><p className="flex items-center gap-2"><Mail size={16} /> info@internetdokon.uz</p></div></div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-slate-500">© 2026 Internet Do&apos;kon. Barcha huquqlar himoyalangan.</div>
    </footer>
  )
}

export default Footer
