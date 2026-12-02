import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Props { open: boolean; title: string; body: string; onClose: () => void; }

export const InfoModal: React.FC<Props> = ({ open, title, body, onClose }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="fixed inset-0 z-[70] bg-black/50 flex items-end justify-center"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-md bg-white dark:bg-gray-900 rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
          initial={{ y: 400 }} animate={{ y: 0 }} exit={{ y: 400 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <X size={18} className="text-gray-700 dark:text-gray-300" />
            </button>
          </div>
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">{body}</p>
          <button onClick={onClose} className="w-full mt-5 bg-[#5B2EFF] text-white py-3 rounded-xl font-semibold">Got it</button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
