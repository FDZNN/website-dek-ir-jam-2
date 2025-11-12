import { motion } from 'framer-motion';

// 🔹 Import semua file di /public/assets/backgrounds/ombak/
const importOmbak = import.meta.glob('/public/assets/backgrounds/ombak/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

// 🔹 Gunakan gambar pertama di folder sebagai background utama
const ombakBg =
  Object.keys(importOmbak).length > 0
    ? Object.keys(importOmbak)[0].replace('/public', '')
    : null;

interface Timeline1Props {
  onYes: () => void;
  onNo: () => void;
  isPreloaderComplete: boolean;
}

export const Timeline1: React.FC<Timeline1Props> = ({ onYes, onNo, isPreloaderComplete }) => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 via-teal-50 to-cyan-100"
      style={{
        backgroundImage: ombakBg
          ? `url(${ombakBg})`
          : 'linear-gradient(to bottom right, #dbeafe, #f0fdfa, #cffafe)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6"
      >
        {/* Fish decoration */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="mb-6 text-6xl"
        >
          🐠
        </motion.div>

        <h1 className="mb-4 text-5xl font-handwriting text-primary drop-shadow-lg sm:text-6xl">
          It's Irr's Birthday!!
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8 text-xl text-foreground/80"
        >
          Do you want to make a little surprise?
        </motion.p>

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onYes}
            disabled={!isPreloaderComplete}
            className="glass-card px-8 py-3 rounded-full text-lg font-semibold text-primary shadow-lg hover:shadow-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            YES! 🎉
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNo}
            className="glass-card px-8 py-3 rounded-full text-lg font-semibold text-muted-foreground shadow-lg hover:shadow-xl transition-all"
          >
            No :(
          </motion.button>
        </div>

        {!isPreloaderComplete && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            Please wait while we prepare your surprise...
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};
