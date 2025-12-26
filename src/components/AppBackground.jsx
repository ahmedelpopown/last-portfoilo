// AppBackground.jsx
import React from 'react';
import { motion } from 'framer-motion';

const AppBackground = ({ darkMode }) => {
  const rows = 5;
  const cols = 5;
  const baseSize = 4;
  const increment = 3;

  return (
    <div
      className={`fixed top-0 left-0 w-full h-full overflow-hidden -z-10 ${
        darkMode ? 'bg-gradient-to-r from-gray-800 to-black' : 'bg-gradient-to-r from-white to-black'
      }`}
    >
      {/* خطوط طولية وعرضية */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        animate={{ rotate: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute top-0 bottom-0 w-[1px] bg-gray-400 opacity-20"
            style={{ left: `${(i / 20) * 100}%` }}
          />
        ))}
        {[...Array(20)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute left-0 right-0 h-[1px] bg-gray-400 opacity-20"
            style={{ top: `${(i / 20) * 100}%` }}
          />
        ))}
      </motion.div>

      {/* دواير متدرجة */}
      <motion.div
        className="absolute grid grid-cols-5 gap-4 top-1/2 left-1/2"
        animate={{ rotate: [0, 5, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        style={{ transform: `translate(-50%, -50%)` }}
      >
        {Array.from({ length: rows }).map((_, rowIndex) =>
          Array.from({ length: cols }).map((_, colIndex) => {
            const size = baseSize + (rowIndex + colIndex) * increment;
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`rounded-full shadow-lg ${
                  darkMode ? 'bg-gradient-to-r from-gray-700 via-gray-600 to-gray-900' : 'bg-gradient-to-r from-black via-gray-700 to-gray-900'
                }`}
                style={{ width: `${size}px`, height: `${size}px`, margin: '5px' }}
              />
            );
          })
        )}
      </motion.div>
    </div>
  );
};

export default AppBackground;
