import { useCallback, useEffect, useState } from 'react';
import { authedPost } from '../services/backendApi';

export interface Offers {
  foodPromo: { percent: number; activated: boolean; exhausted: boolean; ordersLeft: number | null };
  freeRide: { active: boolean; progress: number; needed: number; maxKm: number; valueK: number };
  surge: { active: boolean; multiplier: number; reason: string };
}
export const NO_OFFERS: Offers = {
  foodPromo: { percent: 30, activated: false, exhausted: false, ordersLeft: null },
  freeRide: { active: false, progress: 0, needed: 25, maxKm: 3, valueK: 15 },
  surge: { active: false, multiplier: 1, reason: '' },
};

/** Offers, free-ride progress and surge pricing decided by the backend. */
export function useOffers() {
  const [offers, setOffers] = useState<Offers>(NO_OFFERS);
  const [loaded, setLoaded] = useState(false);
  const refresh = useCallback(async () => {
    try {
      const r: any = await authedPost('/client/offers', {});
      if (r && r.ok) setOffers({ foodPromo: r.foodPromo, freeRide: r.freeRide, surge: r.surge });
    } catch { /* keep defaults */ }
    setLoaded(true);
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return { offers, loaded, refresh };
}
