// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Search, ShoppingCart, Smartphone, Sun, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCartStore } from '../store/cartStore.js'

const menuItems = [
  { label: 'Bosh sahifa', href: '/' },
  { label: 'Katalog', href: '/catalog' },
  { label: 'Aloqa', href: '/contact' },
]

function Navbar({ theme, onThemeChange }) {
  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  )
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const isLight = theme === 'light'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => setMobileOpen(false)

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? isLight
            ? 'border-slate-200/80 bg-white/75 shadow-lg shadow-slate-900/5 backdrop-blur-xl'
            : 'border-white/10 bg-[#0a0a0f]/75 shadow-lg shadow-violet-950/10 backdrop-blur-xl'
          : isLight
            ? 'border-transparent bg-white/20 backdrop-blur-sm'
            : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Internet Do'kon bosh sahifasi">
          <motion.span
            whileHover={{ rotate: -8, scale: 1.08 }}
            className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-500/25"
          >
            <Smartphone size={21} strokeWidth={2.2} />
          </motion.span>
          <span className="bg-linear-to-r from-sky-400 via-blue-500 to-violet-500 bg-clip-text text-lg font-extrabold tracking-tight text-transparent sm:text-xl">
            Internet Do&apos;kon
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {menuItems.map((item, index) => (
            <Link
              key={item.label}
              to={item.href}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isLight ? 'text-slate-700 hover:bg-slate-900/5 hover:text-blue-600' : 'text-slate-300 hover:bg-white/5 hover:text-white'
              } ${index === 0 ? (isLight ? 'text-blue-600' : 'text-white') : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <AnimatePresence initial={false}>
            {searchOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 176, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="hidden overflow-hidden md:block"
              >
                <input
                  autoFocus
                  type="search"
                  placeholder="Telefon qidirish..."
                  className={`h-10 w-44 rounded-xl border px-3 text-sm outline-none transition ${
                    isLight
                      ? 'border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-500'
                      : 'border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:border-blue-500/70'
                  }`}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            className={`hidden size-10 place-items-center rounded-xl transition md:grid ${
              isLight ? 'text-slate-700 hover:bg-slate-900/5' : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
            aria-label="Qidiruv"
          >
            <Search size={20} />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            className={`relative grid size-10 place-items-center rounded-xl transition ${
              isLight ? 'text-slate-700 hover:bg-slate-900/5' : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
            aria-label={`Savatcha, ${cartCount} ta mahsulot`}
          >
            <Link
              to="/cart"
              className="grid size-10 place-items-center rounded-xl transition"
              aria-label="Savatcha sahifasiga o'tish"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0 grid min-h-4 min-w-4 place-items-center rounded-full border-2 border-[#0a0a0f] bg-linear-to-r from-blue-500 to-violet-600 px-1 text-[10px] font-bold leading-none text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </motion.button>

          <motion.button
            whileTap={{ rotate: 20, scale: 0.9 }}
            type="button"
            onClick={() => onThemeChange(isLight ? 'dark' : 'light')}
            className={`grid size-10 place-items-center rounded-xl border transition ${
              isLight
                ? 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                : 'border-white/10 bg-white/5 text-slate-300 hover:border-violet-500/50 hover:text-violet-300'
            }`}
            aria-label={isLight ? 'Tungi rejim' : 'Kunduzgi rejim'}
          >
            {isLight ? <Moon size={19} /> : <Sun size={19} />}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className={`grid size-10 place-items-center rounded-xl md:hidden ${
              isLight ? 'text-slate-700' : 'text-slate-300'
            }`}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className={`overflow-hidden border-t md:hidden ${
              isLight ? 'border-slate-200 bg-white/95' : 'border-white/10 bg-[#0a0a0f]/95'
            }`}
          >
            <div className="mx-auto max-w-7xl space-y-2 px-5 pb-5 pt-3">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
                <input
                  type="search"
                  placeholder="Telefonlarni qidirish..."
                  className={`h-11 w-full rounded-xl border pl-10 pr-3 text-sm outline-none ${
                    isLight
                      ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400'
                      : 'border-white/10 bg-white/5 text-white placeholder:text-slate-500'
                  }`}
                />
              </div>
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMobileMenu}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                    isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
