export function metersApart(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
/** True when the point is more than ~150 m from the user's current position. */
export function isElsewhere(point?: { lat?: number | null; lng?: number | null } | null, me?: { lat?: number | null; lng?: number | null } | null) {
  if (!point?.lat || !point?.lng || !me?.lat || !me?.lng) return false;
  return metersApart({ lat: point.lat, lng: point.lng }, { lat: me.lat, lng: me.lng }) > 150;
}
