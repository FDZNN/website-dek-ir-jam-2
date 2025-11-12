import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

// 🔹 Import otomatis semua background dari folder /public/assets/backgrounds/t3-t8/
const importT38 = import.meta.glob('/public\assets\backgrounds\t3-t8\bg1.jpg"*.{jpg,jpeg,png,webp}', {
  eager: true,
});

// 🔹 Gunakan background pertama di folder
const t38Bg =
  Object.keys(importT38).length > 0
    ? Object.keys(importT38)[0].replace('/public', '')
    : null;

interface Timeline2Props {
  onPlay: () => void;
}

export const Timeline2: React.FC<Timeline2Props> = ({ onPlay }) => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100"
      style={{
        backgroundImage: t38Bg
          ? `url(${t38Bg})`
          : 'linear-gradient(to bottom right, #f3e8ff, #fdf2f8, #dbeafe)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white/40" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center px-6"
      >
        <h1 className="mb-8 text-5xl font-handwriting text-primary drop-shadow-lg sm:text-6xl">
          Music Time!
        </h1>

        {/* CD Frame */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="mb-8 mx-auto w-48 h-48 rounded-full bg-gradient-to-br from-primary to-accent p-2 shadow-2xl"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 flex items-center justify-center text-6xl">
            💿
          </div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPlay}
          className="flex items-center gap-3 mx-auto glass-card px-10 py-4 rounded-full text-xl font-semibold text-primary shadow-2xl hover:shadow-3xl transition-all"
        >
          <Play size={28} fill="currentColor" />
          <span>PLAY</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-sm text-muted-foreground"
        >
          Click to start the music and continue
        </motion.p>
      </motion.div>
    </div>
  );
};
