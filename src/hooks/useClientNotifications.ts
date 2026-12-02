import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { collection, doc, onSnapshot, query, where, writeBatch } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../config/firebase';

export interface ClientNotification {
  id: string;
  title: string;
  body: string;
  kind?: string; // 'direct' | 'broadcast' | 'system' | 'free_ride' | 'promo'
  read: boolean;
  createdAtMs: number;
}

/** Messages from the backend and the Aletwende platform for this client. */
export function useClientNotifications(_uid?: string | null) {
  // follow the signed-in user ourselves so the bell works even if auth finishes after first render
  const [uid, setUid] = useState<string | null>(auth.currentUser?.uid ?? null);
  useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? null)), []);
  const [items, setItems] = useState<ClientNotification[]>([]);
  const itemsRef = useRef<ClientNotification[]>([]);
  itemsRef.current = items;

  useEffect(() => {
    setItems([]);
    if (!uid) return;
    const q = query(collection(db, 'notifications'), where('uid', '==', uid), where('app', '==', 'client'));
    return onSnapshot(q, (snap) => {
      const list: ClientNotification[] = snap.docs.map((d) => {
        const x: any = d.data();
        const ts = x.createdAt?.toMillis ? x.createdAt.toMillis() : Number(x.createdAt) || 0;
        return { id: d.id, title: x.title || 'Aletwende', body: x.body || '', kind: x.kind, read: x.read === true, createdAtMs: ts };
      }).sort((a, b) => b.createdAtMs - a.createdAtMs);
      setItems(list);
    }, () => {});
  }, [uid]);

  const unread = useMemo(() => items.filter((n) => !n.read).length, [items]);

  const markAllRead = useCallback(async () => {
    const pending = itemsRef.current.filter((n) => !n.read);
    if (!pending.length) return;
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    try {
      const batch = writeBatch(db);
      pending.forEach((n) => batch.update(doc(db, 'notifications', n.id), { read: true }));
      await batch.commit();
    } catch { /* the live listener corrects it */ }
  }, []);

  return { items, unread, markAllRead };
}
