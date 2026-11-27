// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ArrowRight, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'

function Hero({ theme }) {
  const sectionRef = useRef()

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        delay: 0.15,
      })
    }, sectionRef)

    return () => context.revert()
  }, [])

  const isLight = theme === 'light'

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative mx-auto min-h-[calc(100vh-5rem)] max-w-7xl px-5 pb-16 pt-28 lg:flex lg:items-center lg:px-8 lg:py-24"
    >
      <div className="pointer-events-none absolute left-[10%] top-[18%] size-72 rounded-full bg-blue-600/10 blur-[90px]" />

      <div className="relative z-10 w-full lg:w-[54%]">
        <div className="hero-reveal mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
          <Sparkles size={14} />
          2026-ning eng yangi modellari
        </div>

        <h1 className="hero-reveal max-w-3xl text-[clamp(3rem,7vw,5.8rem)] font-black leading-[0.98] tracking-[-0.045em]">
          Kelajak telefoni
          <span className="block bg-linear-to-r from-sky-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
            iPhone 13
          </span>
        </h1>

        <p className={`hero-reveal mt-6 max-w-xl text-base leading-7 sm:text-lg ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
          Eng kuchli kamerali, tezkor va zamonaviy smartfonlar. Rasmiy kafolat, tez yetkazib berish va qulay to‘lovlar bilan.
        </p>

        <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#catalog"
            className="group inline-flex h-14 items-center gap-3 rounded-2xl bg-linear-to-r from-blue-500 to-violet-600 px-6 font-bold text-white shadow-xl shadow-blue-600/20 transition-transform hover:-translate-y-1"
          >
            Hozir xarid qiling
            <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
          </a>

          <div className={`hidden items-center gap-5 text-sm sm:flex ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-blue-400" /> Rasmiy kafolat</span>
            <span className="flex items-center gap-2"><Truck size={18} className="text-violet-400" /> 24 soatda</span>
          </div>
        </div>
      </div>

      <div className="hero-phone relative z-10 mt-8 flex h-105 w-full items-center justify-center lg:mt-0 lg:h-155 lg:w-[46%]">
        <motion.div
          className="pointer-events-none absolute size-[82%] rounded-full bg-linear-to-r from-blue-500/25 to-violet-600/25 blur-[80px]"
          animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute h-[72%] w-[72%] rounded-full border border-blue-400/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,.9)]" />
        </motion.div>
        <motion.div
          className="absolute h-[58%] w-[58%] rounded-full border border-violet-400/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <span className="absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-400 shadow-[0_0_18px_rgba(167,139,250,.9)]" />
        </motion.div>

        <motion.div
          className="relative z-10 h-[88%] max-h-130 w-[70%] max-w-95"
          style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
          animate={{ y: [0, -18, 0], rotateY: [-10, 10, -10] }}
          transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }, rotateY: { duration: 7, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <img
            src="/phones/iphone-13.png"
            alt="iPhone 13"
            className="h-full w-full object-contain drop-shadow-[0_32px_38px_rgba(76,29,149,.38)]"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
              event.currentTarget.parentElement.classList.add('phone-placeholder')
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
