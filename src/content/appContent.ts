/**
 * Remote content shared between the Platform site (writes) and the apps (read live).
 * Firestore: appContent/{docId}. Every field is optional – the app falls back to these defaults.
 */
export interface MediaRef { url: string; type: 'image' | 'video'; }

export interface ClientDashboardContent {
  headline: string;
  banner: { enabled: boolean; id: string; text: string; image?: string };
  rideCard?: MediaRef; scheduleCard?: MediaRef; sendCard?: MediaRef;
  scheduleButton?: MediaRef;
}
export interface ClientAletwendeContent {
  heading: string; sub: string;
  cards: Record<string, MediaRef | undefined>;
}
export interface InfoBlock { title: string; body: string; }
export interface ClientScheduleContent { termsTitle: string; termsBody: string; }
export interface ClientRidesContent {
  calendarImage?: MediaRef;
  howTitle: string; howBody: string;
  infoTitle: string; infoBlocks: InfoBlock[];
}

export const DEFAULTS = {
  clientDashboard: {
    headline: "Let's go places.",
    banner: { enabled: false, id: '', text: '' },
  } as ClientDashboardContent,
  clientAletwende: {
    heading: 'Lets burn some energy with Aletwende🔥💪',
    sub: 'Choose a category to get started',
    cards: {},
  } as ClientAletwendeContent,
  clientSchedule: {
    termsTitle: 'Terms of Scheduled Rides',
    termsBody:
      'Scheduled rides are matched to a driver shortly before your pickup time.\n\nYou can cancel before a driver is assigned at no cost. Late cancellations may attract a fee.\n\nPlease be ready at your pickup point at the scheduled time.',
  } as ClientScheduleContent,
  clientRides: {
    howTitle: 'How scheduled rides work',
    howBody:
      '1. Pick a date and time.\n2. Choose your pickup and destination.\n3. We match you with a driver before your pickup time.',
    infoTitle: 'About your rides',
    infoBlocks: [
      { title: 'Upcoming rides', body: 'Rides you have scheduled appear here until they start.' },
      { title: 'Past rides', body: 'Completed and cancelled rides are kept here for your records.' },
    ],
  } as ClientRidesContent,
};
export type ContentId = keyof typeof DEFAULTS;
