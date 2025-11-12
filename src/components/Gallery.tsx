import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// 🔧 Otomatis import semua gambar dari folder timeline-6-7 di public
// (Vite akan salin semua file public/* ke root saat build)
const importImages = import.meta.glob('/public/assets/images/timeline-6-7/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

// Konversi path agar bisa dibuka di browser
const images = Object.keys(importImages).map((path) => path.replace('/public', ''));

export const Gallery: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <>
      {/* 📸 Gallery Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.05, rotate: Math.random() * 4 - 2 }}
            onClick={() => openLightbox(index)}
            className="polaroid cursor-pointer transform transition-all hover:shadow-2xl"
          >
            <div className="aspect-square overflow-hidden rounded bg-gray-200">
              <img
                src={image}
                alt={`Memory ${index + 1}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 💡 Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          >
            {/* ❌ Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-all hover:bg-white/20"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {/* ⬅️➡️ Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-all hover:bg-white/20"
              aria-label="Previous"
            >
              <ChevronLeft size={32} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-all hover:bg-white/20"
              aria-label="Next"
            >
              <ChevronRight size={32} />
            </button>

            {/* 🖼️ Image */}
            <motion.img
              key={lightboxIndex}
              src={images[lightboxIndex]}
              alt={`Memory ${lightboxIndex + 1}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="max-h-full max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* 🔢 Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
              {lightboxIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
