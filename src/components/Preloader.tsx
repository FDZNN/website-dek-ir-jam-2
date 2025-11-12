import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [failedAssets, setFailedAssets] = useState<string[]>([]);
  const [isRetrying, setIsRetrying] = useState(false);

  const loadAssets = async () => {
    // Note: In production, you would extract ZIP files server-side or at build time
    // For this demo, we'll simulate asset loading
    const totalAssets = 100;
    let loaded = 0;
    const failed: string[]  = [];

    const simulateLoading = () => {
      return new Promise<void>((resolve) => {
        const interval = setInterval(() => {
          loaded += Math.random() * 5;
          if (loaded >= totalAssets) {
            loaded = totalAssets;
            clearInterval(interval);
            resolve();
          }
          setProgress(Math.min(Math.floor((loaded / totalAssets) * 100), 100));
        }, 50);
      });
    };

    await simulateLoading();

    if (failed.length > 0) {
      setFailedAssets(failed);
    } else {
      setTimeout(() => onComplete(), 300);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleRetry = () => {
    setIsRetrying(true);
    setFailedAssets([]);
    setProgress(0);
    loadAssets().finally(() => setIsRetrying(false));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper paper-texture"
    >
      <div className="w-full max-w-md px-6 text-center">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
        >
          <h2 className="mb-8 text-3xl font-handwriting text-primary">
            Loading your surprise...
          </h2>

          {/* Progress Bar */}
          <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          <p className="text-lg text-muted-foreground">{progress}%</p>

          {/* Failed Assets Warning */}
          {failedAssets.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-lg bg-destructive/10 p-4 text-sm text-destructive"
            >
              <p className="mb-2 font-semibold">Some assets failed to load:</p>
              <ul className="mb-3 text-left text-xs">
                {failedAssets.slice(0, 3).map((asset) => (
                  <li key={asset} className="truncate">
                    • {asset}
                  </li>
                ))}
                {failedAssets.length > 3 && (
                  <li>... and {failedAssets.length - 3} more</li>
                )}
              </ul>
              <button
                onClick={handleRetry}
                disabled={isRetrying}
                className="rounded-lg bg-destructive px-4 py-2 text-white hover:bg-destructive/90 disabled:opacity-50"
              >
                {isRetrying ? 'Retrying...' : 'Retry Failed Assets'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};
