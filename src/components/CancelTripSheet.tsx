import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const CANCEL_REASONS: { code: string; label: string }[] = [
  { code: 'LONG_PICKUP', label: 'Long pickup time' },
  { code: 'CAR_NOT_MOVING', label: 'Car not moving towards me' },
  { code: 'ACCIDENTAL', label: 'Accidental request' },
  { code: 'OFF_APP_PAYMENT', label: 'Driver asked to pay off-the-app' },
  { code: 'DRIVER_NOT_AT_PICKUP', label: 'Driver not at pickup point' },
  { code: 'DRIVER_ASKED_CANCEL', label: 'Driver asked to cancel' },
  { code: 'DRIVER_ASKED_PERSONAL_INFO', label: 'Driver asked for personal info' },
  { code: 'OTHER', label: 'Other' },
];

interface Props {
  open: boolean;
  busy: boolean;
  error?: string;
  onClose: () => void;
  onConfirm: (code: string, text: string) => void;
}

/** Asks WHY before cancelling. The reason is saved by the backend with a code and affects the driver's score when it is the driver's fault. */
export const CancelTripSheet: React.FC<Props> = ({ open, busy, error, onClose, onConfirm }) => {
  const [code, setCode] = useState('');
  const [text, setText] = useState('');
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] bg-black/50 flex items-end justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => !busy && onClose()}>
          <motion.div
            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto"
            initial={{ y: 500 }} animate={{ y: 0 }} exit={{ y: 500 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Cancel trip</h2>
              <button onClick={onClose} disabled={busy} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center"><X size={18} className="text-gray-700 dark:text-gray-300" /></button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Tell us why you are cancelling.</p>
            <div className="space-y-2">
              {CANCEL_REASONS.map((r) => (
                <button key={r.code} onClick={() => setCode(r.code)} className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-medium ${code === r.code ? 'border-[#5B2EFF] bg-[#f3f0ff] dark:bg-[#241a4d] text-[#5B2EFF]' : 'border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200'}`}>
                  {r.label}
                </button>
              ))}
            </div>
            {code === 'OTHER' && (
              <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="Tell us more (optional)" className="mt-3 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent p-3 text-sm text-gray-900 dark:text-white" rows={3} />
            )}
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            <button disabled={!code || busy} onClick={() => onConfirm(code, text)} className="w-full mt-5 bg-red-500 text-white py-4 rounded-2xl font-semibold text-lg disabled:opacity-40">
              {busy ? 'Cancelling…' : 'Cancel trip'}
            </button>
            <button onClick={onClose} disabled={busy} className="w-full mt-2 py-3 text-gray-600 dark:text-gray-300 font-medium">Keep my trip</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
