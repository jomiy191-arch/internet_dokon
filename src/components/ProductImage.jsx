import { Smartphone } from 'lucide-react'
import { useState } from 'react'

function ProductImage({ src, name, className = '', containerClassName = '' }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className={`grid place-items-center bg-linear-to-br from-blue-500/10 via-slate-900/20 to-violet-500/20 ${containerClassName}`}>
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="grid size-16 place-items-center rounded-2xl border border-white/10 bg-white/5"><Smartphone size={28} /></div>
          <span className="px-4 text-center text-xs font-bold">{name}</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-500">Rasm mavjud emas</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default ProductImage
