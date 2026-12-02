import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useActiveOrder } from '../hooks/useActiveOrder';
import { useGlobalCart } from '../contexts/GlobalCartContext';

const KEY = 'cartOrderId';
const FINISHED = ['delivered', 'completed', 'rated', 'cancelled', 'cancelled_pending_refund', 'rejected', 'declined', 'missed', 'no_driver_found'];

/**
 * Empties the shopping cart as soon as the store order it belonged to is finished
 * (delivered, completed, rejected by the store, cancelled…), on any screen and even if the
 * app was closed when it happened. The next store starts with a clean cart.
 */
export const CartAutoClear: React.FC = () => {
  const { order } = useActiveOrder();
  const { clearCart } = useGlobalCart();
  const [trackedId, setTrackedId] = useState<string | null>(() => {
    try { return localStorage.getItem(KEY); } catch { return null; }
  });

  // remember the store order that is using the cart
  useEffect(() => {
    if (order?.storeId && order.id !== trackedId) {
      try { localStorage.setItem(KEY, order.id); } catch { /* ignore */ }
      setTrackedId(order.id);
    }
  }, [order?.id, order?.storeId, trackedId]);

  // clear when that order finishes (or disappears)
  useEffect(() => {
    if (!trackedId) return;
    const done = () => {
      clearCart();
      try { localStorage.removeItem(KEY); } catch { /* ignore */ }
      setTrackedId(null);
    };
    return onSnapshot(doc(db, 'orders', trackedId), (snap) => {
      if (!snap.exists()) { done(); return; }
      const status = String(snap.data()?.status || '');
      if (FINISHED.includes(status)) done();
    }, () => { /* offline: try again next time */ });
  }, [trackedId, clearCart]);

  return null;
};
