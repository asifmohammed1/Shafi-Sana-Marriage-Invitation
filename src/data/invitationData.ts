export interface PreWeddingEvent {
  title: string;
  date: string;
  time: string;
  venue: string;
  message: string;
}

export interface TimelineItem {
  date?: string;
  time: string;
  event: string;
  subtitle?: string;
}

export interface InvitationConfig {
  templateSlug: string;
  eventType: string;
  groomName: string;
  groomFormalName: string;
  groomGuardianText: string;
  groomParents: string;
  brideName: string;
  brideFormalName: string;
  brideGuardianText: string;
  brideParents: string;
  swapNames: boolean;
  eventDate: string;
  eventTime: string;
  venueName: string;
  venueAddress: string;
  venueCoords: string;
  primaryMapTitle: string;
  googleMapLink: string;
  useSecondaryMap: boolean;
  secondaryMapTitle: string;
  secondaryMapVenueName: string;
  secondaryMapAddress: string;
  secondaryVenueCoords: string;
  secondaryEventDate: string;
  secondaryEventTime: string;
  secondaryMapLink: string;
  inviteTitle: string;
  inviteParagraph: string;
  welcomeMessageArabic: string;
  revealTitle: string;
  preWeddingTitle: string;
  preWeddingEvents: PreWeddingEvent[];
  programTimeline: TimelineItem[];
  dressCode: string;
  transportation: string;
  accommodation: string;
  giftMessage: string;
  closingMessage: string;
  footerLoveNote: string;
  initialRsvpCount: number;
  musicUrl: string;
  sheetWebhookUrl: string;
  assets: {
    envelopeVideo: string;
    heroVideo: string;
    welcomeImage: string;
    bismillah: string;
    archFrame: string;
    divider: string;
    cardBorder: string;
    flowerCorner2: string;
    flowerCorner3: string;
    whiteRose: string;
  };
}

export const INVITATION_DATA: InvitationConfig = {
  templateSlug: 'shafi-sana-nikah',
  eventType: 'Nikah Ceremony',
  groomName: 'Shafi',
  groomFormalName: 'Mohammed Shafi',
  groomGuardianText: 'S/o',
  groomParents: 'Mr. Md Sharfuddin & Mrs. Rahima Begum',
  brideName: 'Sana',
  brideFormalName: 'Sana',
  brideGuardianText: 'D/o',
  brideParents: 'Md Hameed Hussain & Mrs. Khairunnissa Begum',
  swapNames: false,
  eventDate: '2027-01-03',
  eventTime: '11:30 AM',
  venueName: 'Laxmi Bavani Gardens',
  venueAddress: 'Mandamarri',
  venueCoords: '18.9846095,79.4598985',
  primaryMapTitle: 'Nikah',
  googleMapLink: 'https://maps.app.goo.gl/8nicsJzbCn4Mm4HG8',
  useSecondaryMap: true,
  secondaryMapTitle: 'Valima',
  secondaryMapVenueName: 'Taj Convention',
  secondaryMapAddress: 'Kazipet',
  secondaryVenueCoords: '17.9758247,79.5033822',
  secondaryEventDate: '2027-01-04',
  secondaryEventTime: '08:00 PM',
  secondaryMapLink: 'https://maps.app.goo.gl/bS8fkLdHQDowmVVd6',
  inviteTitle: 'YOU ARE INVITED TO THE NIKKAH CEREMONY OF',
  inviteParagraph:
    'Together with our families, we joyfully invite you to witness the beginning of our forever.',
  welcomeMessageArabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا',
  revealTitle: 'The Nikah Date',
  preWeddingTitle: 'Pre-Wedding Events',
  preWeddingEvents: [
    {
      title: 'Manjha & Mehendi',
      date: '2027-01-02',
      time: '07:00 PM',
      venue: '',
      message: 'Traditional Manjha and Mehendi celebrations.',
    },
  ],
  programTimeline: [
    { date: '2nd Jan', time: '07:00 PM', event: 'Manjha' },
    { date: '2nd Jan', time: '09:00 PM', event: 'Mehendi' },
    { date: '3rd Jan', time: '11:30 AM', event: 'Nikah', subtitle: 'Followed by Lunch' },
    { date: '4th Jan', time: '08:00 PM', event: 'Valima', subtitle: 'Followed by Dinner' },
  ],
  dressCode:
    'Formal / Traditional attire is encouraged. Ladies are invited to wear pastels or earth tones.',
  transportation:
    'Complimentary shuttle services will be provided from the hotel to the venue every 30 minutes.',
  accommodation:
    'A block of rooms has been reserved for our guests.',
  giftMessage:
    'Your duas and presence are the greatest gifts. Should you wish to honor us, a contribution to our new home would be cherished.',
  closingMessage: 'JazakAllah Khair — May Allah bless this union.',
  footerLoveNote: 'With love, Shafi & Sana',
  initialRsvpCount: 12,
  musicUrl: '/audio/eternal-duas-song.mp3',
  sheetWebhookUrl:
    'https://script.google.com/macros/s/AKfycbzhM3-VOqbgWsPDSSN_MWm6yvWBql_alcnztJ5NgANJm1PK7PF1EYhQsJ2IWfim6KQ/exec',
  assets: {
    envelopeVideo: '/unbox-assets/golden-light-envelope/EnvelopeOpeningWithGoldenLight.mp4',
    heroVideo: '/images/invitation/eternal-duas/CoupleHeroStyleBackgroundVideo.mp4',
    welcomeImage: '/images/invitation/eternal-duas/welcome-couple.jpg',
    bismillah: '/images/invitation/eternal-duas/golden-bismillah.webp',
    archFrame: '/images/invitation/eternal-duas/golden-arch-frame.webp',
    divider: '/images/invitation/eternal-duas/golden-divider.webp',
    cardBorder: '/images/invitation/eternal-duas/golden-card-border.webp',
    flowerCorner2: '/images/invitation/eternal-duas/golden-flower-corner-2.webp',
    flowerCorner3: '/images/invitation/eternal-duas/golden-flower-corner-3.webp',
    whiteRose: '/images/invitation/eternal-duas/golden-white-rose.webp',
  },
};

export function formatDisplayDate(dateStr: string): string {
  const parts = dateStr.split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function getCalendarParts(dateStr: string) {
  const parts = dateStr.split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some(isNaN)) {
    return { weekday: 'Sunday', day: '03', monthYear: 'January 2027', year: '2027' };
  }
  const date = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  return {
    weekday: date.toLocaleString('en-US', { weekday: 'long' }),
    day: date.getDate().toString().padStart(2, '0'),
    monthYear: `${date.toLocaleString('en-US', { month: 'long' })} ${date.getFullYear()}`,
    year: date.getFullYear().toString(),
  };
}

export function getTimelineImage(eventTitle: string): string {
  const lower = eventTitle.toLowerCase();
  if (lower.includes('manjha') || lower.includes('haldi') || lower.includes('ubtan')) {
    return '/images/invitation/events/manjha.png';
  }
  if (lower.includes('mehendi') || lower.includes('mehndi') || lower.includes('henna')) {
    return '/images/invitation/events/mehendi.png';
  }
  if (lower.includes('valima') || lower.includes('walima')) {
    return '/images/invitation/events/valima.png';
  }
  if (lower.includes('nikah') || lower.includes('nikkah')) {
    return '/images/invitation/events/nikah.png';
  }
  if (
    lower.includes('bachelor') ||
    lower.includes('party') ||
    lower.includes('shower') ||
    lower.includes('welcome') ||
    lower.includes('drink') ||
    lower.includes('mocktail') ||
    lower.includes('cocktail')
  ) {
    return '/images/invitation/events/welcome.png';
  }
  if (lower.includes('photo') || lower.includes('shoot') || lower.includes('portrait')) {
    return '/images/invitation/events/photoshoot.png';
  }
  if (
    lower.includes('arrival') ||
    lower.includes('baraat') ||
    lower.includes('entrance') ||
    lower.includes('barat')
  ) {
    return '/images/invitation/events/baraat.png';
  }
  if (
    lower.includes('dinner') ||
    lower.includes('lunch') ||
    lower.includes('buffet') ||
    lower.includes('food') ||
    lower.includes('reception') ||
    lower.includes('feast')
  ) {
    return '/images/invitation/eternal-duas/feast.webp';
  }
  if (
    lower.includes('rukhsati') ||
    lower.includes('bride') ||
    lower.includes('vidai') ||
    lower.includes('bidai')
  ) {
    return '/images/invitation/events/rukhsati.png';
  }
  if (
    lower.includes('dua') ||
    lower.includes('prayer') ||
    lower.includes('blessing') ||
    lower.includes('ceremony')
  ) {
    return '/images/invitation/events/dua.png';
  }
  return '/images/invitation/eternal-duas/calendar.webp';
}
