import { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { soundManager } from '../utils/notificationSound';

const SEEN_KEY = 'orderEventsSeen';
const ms = (v: any): number => (typeof v === 'number' ? v : v?.toMillis ? v.toMillis() : 0);

/**
 * Tells the client what happened to an order no matter which screen they are on:
 *  - the driver cancelled the trip  -> popup with the reason + cancelled.mp3
 *  - the store never answered       -> unavailable.mp3 (the tracking page shows the message)
 */
export const OrderEventsWatcher: React.FC<{ onDriverCancelled?: () => void }> = () => {
  const [notice, setNotice] = useState<{ title: string; text: string } | null>(null);
  const startedAt = useRef(Date.now() - 15000);

  useEffect(() => {
    let unsub: (() => void) | null = null;
    const stopAuth = onAuthStateChanged(auth, (user) => {
      unsub?.(); unsub = null;
      if (!user) return;
      const q = query(collection(db, 'orders'), where('userId', '==', user.uid), where('status', 'in', ['cancelled', 'rejected']));
      unsub = onSnapshot(q, (snap) => {
        let seen: string[] = [];
        try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch { /* ignore */ }
        snap.docChanges().forEach((ch) => {
          if (ch.type === 'removed') return;
          const d: any = ch.doc.data();
          const key = `${ch.doc.id}:${d.status}`;
          if (seen.includes(key)) return;
          const at = Math.max(ms(d.cancelledAt), ms(d.rejectedAt), ms(d.updatedAt));
          if (!at || at < startedAt.current) return;
          if (d.status === 'cancelled' && d.cancelledBy === 'driver') {
            seen.push(key);
            soundManager.play('cancelled');
            setNotice({ title: 'Your driver cancelled', text: String(d.cancellationReason || 'Your driver cancelled the trip.') });
          } else if (d.status === 'rejected' && d.autoRejected) {
            seen.push(key);
            soundManager.play('unavailable');
          }
        });
        try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen.slice(-50))); } catch { /* ignore */ }
      }, () => undefined);
    });
    return () => { stopAuth(); unsub?.(); };
  }, []);

  if (!notice) return null;
  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center bg-black/50 px-6">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl dark:bg-gray-900">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{notice.title}</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{notice.text}</p>
        <button onClick={() => setNotice(null)} className="mt-5 w-full rounded-2xl bg-[#5B2EFF] py-3 font-semibold text-white">OK</button>
      </div>
    </div>
  );
};
