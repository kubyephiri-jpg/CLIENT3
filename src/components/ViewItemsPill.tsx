import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGlobalCart } from '../contexts/GlobalCartContext';

/** Floating "Tap to view your items" pill; the count badge bulges whenever it changes. */
export const ViewItemsPill: React.FC = () => {
  const navigate = useNavigate();
  const { cart } = useGlobalCart();
  const n = cart.length;
  return (
    <AnimatePresence>
      {n > 0 && (
        <motion.button
          key="pill"
          initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
          onClick={() => navigate('/foodies-route')}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full bg-[#5B2EFF] text-white pl-4 pr-5 py-3 shadow-xl"
        >
          <span className="relative">
            <ShoppingBag size={22} />
            <motion.span
              key={n}
              initial={{ scale: 1.9 }} animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 12 }}
              className="absolute -top-2 -right-3 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center"
            >{n}</motion.span>
          </span>
          <span className="font-semibold text-sm">{n === 1 ? 'Tap to view your item' : 'Tap to view your items'}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
