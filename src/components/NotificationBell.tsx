import React, { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ClientNotification } from '../hooks/useClientNotifications';

const when = (ms: number) => {
  if (!ms) return '';
  const d = new Date(ms);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
};

interface Props { items: ClientNotification[]; unread: number; onOpened: () => void; }

export const NotificationBell: React.FC<Props> = ({ items, unread, onOpened }) => {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (open) onOpened(); }, [open, items.length]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Notifications"
        className="absolute top-12 right-4 z-30 w-11 h-11 rounded-full bg-white dark:bg-gray-900 shadow-lg flex items-center justify-center"
      >
        <Bell size={22} className="text-gray-900 dark:text-white" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white dark:border-gray-900">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] bg-black/50 flex items-end justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              className="w-full max-w-md bg-white dark:bg-gray-900 rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto"
              initial={{ y: 500 }} animate={{ y: 0 }} exit={{ y: 500 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Notifications</h2>
                <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center"><X size={18} className="text-gray-700 dark:text-gray-300" /></button>
              </div>
              {items.length === 0 && <p className="py-10 text-center text-gray-500 dark:text-gray-400">No notifications yet.</p>}
              <div className="space-y-3">
                {items.map((n) => (
                  <div key={n.id} className="rounded-2xl bg-gray-50 dark:bg-gray-800 p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{n.title}</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line mt-1">{n.body}</p>
                    <p className="text-[11px] text-gray-400 mt-2">{when(n.createdAtMs)}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
