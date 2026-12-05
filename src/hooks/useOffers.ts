import { useCallback, useEffect, useState } from 'react';
import { authedPost } from '../services/backendApi';

export interface Promo { active: boolean; percent: number; left: number; total: number; maxK: number; expiresAt: number | null; nextAt: number | null; }
const NO_PROMO: Promo = { active: false, percent: 0, left: 0, total: 0, maxK: 0, expiresAt: null, nextAt: null };
export interface Offers {
  ridePromo: Promo;
  foodPromo: Promo;
  freeRide: { active: boolean; progress: number; needed: number; maxKm: number; valueK: number };
  surge: { active: boolean; multiplier: number; reason: string };
}
export const NO_OFFERS: Offers = {
  ridePromo: NO_PROMO,
  foodPromo: NO_PROMO,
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
      if (r && r.ok) setOffers({ ridePromo: r.ridePromo || NO_PROMO, foodPromo: r.foodPromo || NO_PROMO, freeRide: r.freeRide, surge: r.surge });
    } catch { /* keep defaults */ }
    setLoaded(true);
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return { offers, loaded, refresh };
}

/** Money off after the promo: percent of the price, never more than the per-ride cap (K). */
export function applyPromo(price: number, promo: Promo): number {
  if (!promo.active || promo.percent <= 0) return price;
  const off = Math.min(price * promo.percent / 100, promo.maxK > 0 ? promo.maxK : Infinity);
  return Math.max(0, Math.round(price - off));
}
