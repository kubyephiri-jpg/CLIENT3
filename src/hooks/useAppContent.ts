import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { DEFAULTS, ContentId } from '../content/appContent';

const KEY = (id: string) => `appContent:${id}`;

function readCache(id: string): any {
  try { const r = localStorage.getItem(KEY(id)); return r ? JSON.parse(r) : null; } catch { return null; }
}

/** Live content from the Platform site. Starts from cache/defaults, updates instantly when the site saves. */
export function useAppContent<K extends ContentId>(id: K): (typeof DEFAULTS)[K] {
  const [data, setData] = useState<any>(() => readCache(id));
  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'appContent', id),
      (snap) => {
        if (!snap.exists()) return;
        const v = snap.data();
        setData(v);
        try { localStorage.setItem(KEY(id), JSON.stringify(v)); } catch { /* ignore */ }
      },
      () => { /* offline / denied: keep cache or defaults */ },
    );
    return unsub;
  }, [id]);
  return { ...(DEFAULTS[id] as any), ...(data || {}) } as (typeof DEFAULTS)[K];
}
