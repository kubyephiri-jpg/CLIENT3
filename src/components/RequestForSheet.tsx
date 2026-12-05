import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Users } from 'lucide-react';
import { normalizeZambianPhone } from '../utils/zambiaPhone';

export interface RequestFor { who: 'self' | 'other'; phone?: string; }

interface Props {
  open: boolean;
  /** "ride" asks for the passenger, "food" asks for the receiver */
  mode: 'ride' | 'food';
  onClose: () => void;
  onConfirm: (r: RequestFor) => void;
}

export const RequestForSheet: React.FC<Props> = ({ open, mode, onClose, onConfirm }) => {
  const [who, setWho] = useState<'self' | 'other'>('self');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const food = mode === 'food';

  const submit = () => {
    if (who === 'self') { onConfirm({ who: 'self' }); return; }
    const p = normalizeZambianPhone(phone);
    if (!p) { setErr('Enter a valid Zambian number, e.g. 0971234567 or +260971234567'); return; }
    onConfirm({ who: 'other', phone: p });
  };

  const opt = (id: 'self' | 'other', label: string, Icon: any) => (
    <button onClick={() => { setWho(id); setErr(''); }}
      className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left ${who === id ? 'border-[#5B2EFF] bg-[#f3f0ff] dark:bg-[#241a4d]' : 'border-gray-200 dark:border-gray-700'}`}>
      <Icon size={22} className="text-[#5B2EFF]" />
      <span className="font-semibold text-gray-900 dark:text-white">{label}</span>
    </button>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] bg-black/50 flex items-end justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-t-3xl p-5 pb-8" initial={{ y: 400 }} animate={{ y: 0 }} exit={{ y: 400 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }} onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{food ? 'Who is this order for?' : 'Who is this ride for?'}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {food ? 'The delivery address is different from where you are now.' : 'The pickup is different from where you are now.'}
            </p>
            <div className="space-y-3">
              {opt('self', 'For myself', User)}
              {opt('other', food ? 'Someone else will receive it' : 'Someone else', Users)}
            </div>
            {who === 'other' && (
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{food ? "Receiver's phone number" : "Passenger's phone number"}</label>
                <input value={phone} onChange={(e) => { setPhone(e.target.value.replace(/[^\d+]/g, '').slice(0, e.target.value.trim().startsWith('+') ? 13 : 10)); setErr(''); }} inputMode="tel" maxLength={13} placeholder="0971234567"
                  className="mt-1 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-4 py-3 outline-none focus:border-[#5B2EFF]" />
                {err && <p className="text-sm text-red-500 mt-1">{err}</p>}
              </div>
            )}
            <button onClick={submit} className="mt-5 w-full py-4 rounded-2xl bg-[#5B2EFF] text-white font-semibold">Continue</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
