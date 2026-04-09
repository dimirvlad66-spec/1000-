'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-red-900 to-purple-900 flex items-center justify-center p-4"
    >
      <div className="text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Что-то пошло не так!</h2>
        <p className="text-xl mb-6">{error.message || 'Неизвестная ошибка'}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition-colors"
        >
          Попробовать снова
        </button>
      </div>
    </motion.div>
  );
}