
class SoundManager {
  private sounds: Record<string, HTMLAudioElement> = {};
  private unlocked = false;

  constructor() {
    this.sounds.message = new Audio('/sounds/message.mp3');
    this.sounds.arrived = new Audio('/sounds/arrived.mp3');
    this.sounds.accepted = new Audio('/sounds/accepted.mp3');
    this.sounds.ready = new Audio('/sounds/ready.mp3');
    this.sounds.readyy = new Audio('/sounds/readyy.mp3');
    this.sounds.closed = new Audio('/sounds/closed.mp3');
    this.sounds.stock = new Audio('/sounds/stock.mp3');
    this.sounds.store = new Audio('/sounds/store.mp3');
    this.sounds.picked = new Audio('/sounds/picked.mp3');
    this.sounds.delivered = new Audio('/sounds/delivered.mp3');
    this.sounds.arrival = new Audio('/sounds/arrival.mp3');
    this.sounds.items = new Audio('/sounds/items.mp3');
    this.sounds.cancelled = new Audio('/sounds/cancelled.mp3');
    this.sounds.unavailable = new Audio('/sounds/unavailable.mp3');

    Object.values(this.sounds).forEach((audio) => {
      audio.preload = 'auto';
      audio.volume = 0.6;
    });

    // (also unlock inside the Android app: sounds that start without a tap, like cancelled or items, were being blocked)
    const unlock = () => {
      if (this.unlocked) return;
      this.unlocked = true;

      Object.values(this.sounds).forEach((audio) => {
        audio.muted = true;
        audio.play().then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
        }).catch(() => {
          audio.muted = false;
        });
      });

      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
    };

    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true });
  }

  play(name: 'message' | 'arrived' | 'accepted' | 'ready' | 'readyy' | 'closed' | 'stock' | 'store' | 'picked' | 'delivered' | 'arrival' | 'items' | 'cancelled' | 'unavailable') {
    const audio = this.sounds[name];
    if (!audio) return;

    try { audio.muted = false; audio.volume = 1; audio.currentTime = 0; } catch { /* ignore */ }
    audio.play().catch((error) => {
      console.error(`Error playing ${name} sound:`, error);
      // second try with a fresh player
      try { const again = new Audio(audio.src); again.volume = 1; void again.play().catch(() => undefined); } catch { /* ignore */ }
    });
  }
}

export const soundManager = new SoundManager();
