import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useAudio } from '@/contexts/AudioContext';
import { Gallery } from './Gallery';

// 📒 Ambil 1 gambar scrapbook dari folder public/assets/images/scrapbook/
const importScrapbook = import.meta.glob('/public/assets/images/scrapbook/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const scrapbookImage = Object.keys(importScrapbook).length
  ? Object.keys(importScrapbook)[0].replace('/public', '')
  : '/assets/images/scrapbook-placeholder.jpg'; // fallback

export const ScrollingTimelines: React.FC = () => {
  const { isPlaying } = useAudio();
  const [showT5, setShowT5] = useState(false);
  const t5Ref = useRef<HTMLDivElement>(null);

  const handleT4Play = () => {
    setShowT5(true);
    setTimeout(() => {
      t5Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: 'url(/assets/backgrounds/t3-t8/bg1.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-white/40" />

      {/* Timeline 3 - CD */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            className={`mx-auto w-64 h-64 rounded-full bg-gradient-to-br from-primary to-accent p-3 shadow-2xl ${
              isPlaying ? 'animate-spin-cd' : 'animate-spin-cd-paused'
            }`}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100 flex items-center justify-center text-8xl">
              💿
            </div>
          </motion.div>
          <p className="mt-8 text-xl text-foreground/70 font-handwriting">
            {isPlaying ? 'Enjoying the music...' : 'Paused'}
          </p>
        </motion.div>
      </section>

      {/* Timeline 4 - Click for Attraction */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md"
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="mb-6 text-7xl"
          >
            🐠
          </motion.div>

          <h2 className="mb-6 text-4xl font-handwriting text-primary">
            Click for an attraction
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleT4Play}
            className="flex items-center gap-3 mx-auto glass-card px-8 py-3 rounded-full text-lg font-semibold text-primary shadow-xl hover:shadow-2xl transition-all"
          >
            <Play size={24} fill="currentColor" />
            <span>REVEAL</span>
          </motion.button>
        </motion.div>
      </section>

      {/* Timeline 5 - Birthday Message */}
      {showT5 && (
        <section
          ref={t5Ref}
          className="relative min-h-screen flex items-center justify-center px-6 py-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="glass-card p-8 rounded-3xl shadow-2xl washi-tape">
              <h2 className="mb-6 text-4xl font-handwriting text-primary text-center">
                Happy Birthday, Irr!
              </h2>

              <div className="space-y-4 text-lg leading-relaxed text-foreground/90">
                <p>
                  Happy Birthday, Irr! I'm so grateful you exist — setiap hari
                  denganmu terasa hangat dan penuh tawa. 💕
                </p>

                <p>
                  Thank you for every little moment we share, dari yang paling
                  sederhana sampai yang paling berkesan. Each memory with you is
                  a treasure I hold close to my heart.
                </p>

                <p>
                  Semoga kamu selalu diberkati dengan kebahagiaan, tawa, and
                  more love than you can imagine. May this year bring you
                  everything you've been dreaming of and more! ✨
                </p>

                <p className="text-center font-handwriting text-2xl text-primary mt-6">
                  Love you always — selamat ulang tahun! 🎂🎉
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Timeline 6 & 7 - Gallery */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-4xl"
        >
          <h2 className="mb-12 text-5xl font-handwriting text-primary text-center">
            Our Memories Together 📸
          </h2>

          {/* ✅ Gallery tidak butuh props */}
          <Gallery />
        </motion.div>
      </section>

      {/* Timeline 8 - Scrapbook */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h2 className="mb-12 text-5xl font-handwriting text-primary text-center">
            Forever in Our Scrapbook 💝
          </h2>

          <div className="polaroid washi-tape transform rotate-1 hover:rotate-0 transition-all">
            <div className="aspect-video bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-lg overflow-hidden">
              <img
                src={scrapbookImage}
                alt="Scrapbook"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-4 text-center font-handwriting text-xl text-primary">
              Here's to many more beautiful moments! 🌟
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 text-center"
          >
            <p className="text-2xl font-handwriting text-primary mb-4">
              Made with 💕 for Irr
            </p>
            <p className="text-sm text-muted-foreground">
              Swipe the music player to hide/show • Tap photos to view full size
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};
