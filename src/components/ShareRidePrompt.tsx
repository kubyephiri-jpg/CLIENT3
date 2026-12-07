import { useEffect, useState } from 'react';
import { Share2, X } from 'lucide-react';

interface Props {
  orderId: string;
  active: boolean;
  pickup?: string;
  destination?: string;
  stops?: string[];
  driverName?: string;
  plate?: string;
  vehicle?: string;
  clientName?: string;
}

/** Pops up 15 seconds after the driver-coming page opens and lets the rider send the trip details to a friend. */
export function ShareRidePrompt({ orderId, active, pickup, destination, stops = [], driverName, plate, vehicle, clientName }: Props) {
  const [open, setOpen] = useState(false);
  const dismissKey = `shareRidePrompt:${orderId}`;

  useEffect(() => {
    if (!active || !orderId) return;
    try { if (sessionStorage.getItem(dismissKey)) return; } catch { /* ignore */ }
    const t = window.setTimeout(() => setOpen(true), 15000);
    return () => window.clearTimeout(t);
  }, [active, orderId, dismissKey]);

  if (!open || !active) return null;

  const close = () => { setOpen(false); try { sessionStorage.setItem(dismissKey, '1'); } catch { /* ignore */ } };

  const buildText = () => {
    const lines = [
      `${clientName || 'I'} ${clientName ? 'is' : "'m"} on an Aletwende trip.`,
      pickup ? `Pick-up: ${pickup}` : '',
      ...stops.filter(Boolean).map((s, i) => `Stop ${i + 1}: ${s}`),
      destination ? `Destination: ${destination}` : '',
      driverName ? `Driver: ${driverName}` : '',
      vehicle ? `Vehicle: ${vehicle}` : '',
      plate ? `Number plate: ${plate}` : '',
      pickup && destination ? `Route: ${[pickup, ...stops.filter(Boolean), destination].join(' → ')}` : '',
    ];
    return lines.filter(Boolean).join('\n');
  };

  const share = async () => {
    const text = buildText();
    try {
      const { Share } = await import('@capacitor/share');
      await Share.share({ title: 'My Aletwende trip', text, dialogTitle: 'Share my trip' });
    } catch {
      try {
        if (navigator.share) await navigator.share({ title: 'My Aletwende trip', text });
        else await navigator.clipboard.writeText(text);
      } catch { /* cancelled */ }
    }
    close();
  };

  return (
    <div className="fixed inset-x-0 bottom-28 z-[250] flex justify-center px-4">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-4 shadow-2xl dark:bg-gray-900">
        <button onClick={close} aria-label="Close" className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          <X size={16} />
        </button>
        <p className="pr-8 font-bold text-gray-900 dark:text-white">Share your trip</p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Let a friend or family member know where you are going, who is driving you and the number plate.</p>
        <button onClick={share} className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5B2EFF] py-3 font-semibold text-white">
          <Share2 size={18} /> Share ride details
        </button>
      </div>
    </div>
  );
}
