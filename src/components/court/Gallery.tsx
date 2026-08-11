import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react'

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl md:h-[420px]">
        <button className="relative col-span-4 row-span-2 h-64 md:col-span-2 md:h-full" onClick={() => setLightbox(0)}>
          <img src={images[0]} alt={name} className="h-full w-full object-cover" />
        </button>
        {images.slice(1, 5).map((img, i) => (
          <button key={i} className="relative hidden h-full md:block" onClick={() => setLightbox(i + 1)}>
            <img src={img} alt={`${name} ${i + 2}`} className="h-full w-full object-cover" />
          </button>
        ))}
        <button
          onClick={() => setLightbox(0)}
          className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow-soft md:right-6"
        >
          <Images size={14} /> Ver todas as fotos
        </button>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          >
            <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white" onClick={() => setLightbox(null)}>
              <X size={20} />
            </button>
            <div className="absolute top-4 left-4 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
              {lightbox + 1} / {images.length}
            </div>
            <button
              className="absolute left-4 rounded-full bg-white/10 p-2 text-white"
              onClick={() => setLightbox((v) => (v! - 1 + images.length) % images.length)}
            >
              <ChevronLeft size={22} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              src={images[lightbox]}
              alt={name}
              className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain"
            />
            <button
              className="absolute right-4 rounded-full bg-white/10 p-2 text-white"
              onClick={() => setLightbox((v) => (v! + 1) % images.length)}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
