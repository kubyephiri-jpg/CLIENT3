/** Accepts +260 + 9 digits, 260 + 9 digits, or 0 + 9 digits. Returns +260XXXXXXXXX or null. */
export function normalizeZambianPhone(raw: string): string | null {
  const s = (raw || '').replace(/[\s\-()]/g, '');
  let m = s.match(/^\+260(\d{9})$/) || s.match(/^260(\d{9})$/) || s.match(/^0(\d{9})$/);
  return m ? `+260${m[1]}` : null;
}
