import Lenis from 'lenis'
import { Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import ProductSlider from './components/ProductSlider.jsx'
import Cart from './pages/Cart.jsx'
import Catalog from './pages/Catalog.jsx'
import Contact from './pages/Contact.jsx'
import ProductDetail from './pages/ProductDetail.jsx'

function Home({ theme }) {
  return (
    <main>
      <Hero theme={theme} />
      <ProductSlider theme={theme} />
    </main>
  )
}

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 })
    let animationFrame
    const raf = (time) => {
      lenis.raf(time)
      animationFrame = window.requestAnimationFrame(raf)
    }
    animationFrame = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      lenis.destroy()
    }
  }, [])

  return (
    <BrowserRouter>
      <div className={`app-shell ${theme === 'light' ? 'app-light' : ''}`}>
        <Toaster position="top-right" />
        <Navbar theme={theme} onThemeChange={setTheme} />

        <main className="min-h-screen overflow-hidden pt-20">
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/catalog" element={<Catalog theme={theme} />} />
            <Route path="/product/:id" element={<ProductDetail theme={theme} />} />
            <Route path="/cart" element={<Cart theme={theme} />} />
            <Route path="/contact" element={<Contact theme={theme} />} />
          </Routes>
        </main>

        <Footer theme={theme} />
      </div>
    </BrowserRouter>
  )
}

export default App
