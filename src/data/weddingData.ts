import brideImg from '../../assets/Bride.png';
import groomImg from '../../assets/Groom.png';

export interface WeddingEvent {
  id: string;
  dayLabel: string;
  dateDisplay: string;
  shortDate: string;
  time: string;
  title: string;
  subtitle: string;
  attire: string;
  venueName: string;
  addressLines: string[];
  image: string;
  mapUrl: string;
  isoStart: string;
  isoEnd: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const VENUE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Kapu+Kalyana+Mandapam+Bhavani+Nagar+RR+Nagar+Kakinada';

export const BRIDE_RESIDENCE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Kakinada+Andhra+Pradesh';

export const COUPLE_DATA = {
  familyName: 'The Grandhi Family',
  monogram: 'L & Y',
  weddingDateISO: '2026-12-23T18:00:00+05:30',
  muhurthamISO: '2026-12-24T03:16:00+05:30',
  bride: {
    firstName: 'Lakshmi Shiva Deepthi',
    shortName: 'Lakshmi',
    title: 'The Bride',
    parents: 'Only Daughter of Sri Grandhi Srinivas & Smt. Padma Sudharani',
    hometown: 'Kakinada, Andhra Pradesh',
    image: brideImg,
  },
  groom: {
    firstName: 'Yaswanth Sai Kishore',
    shortName: 'Yaswanth',
    title: 'The Groom',
    parents: 'Only Son of Sri Alla Narasimha Rao & Smt. Padmavathi',
    hometown: 'Narsipatnam, Andhra Pradesh',
    image: groomImg,
  },
  muhurtham: {
    title: 'The Sacred Sumuhurtham',
    dateHeadline: 'Wednesday, December 23, 2026',
    timeHeadline: '3:16 AM',
    subNote: 'Early Hours of Thursday, December 24, 2026',
    panchangam:
      'Sri Parabhava Nama Samvatsara • Margasira Shukla Pournami • Mrigasira Nakshatra • Tula Lagna Pushkaramsa Sumuhurtham',
    venueName: 'Kapu Kalyana Mandapam',
    address: 'Road No. 3, Bhavani Nagar, NFCL Road, R.R. Nagar, Kakinada',
    mapUrl: VENUE_MAP_URL,
    isoStart: '20261223T214600Z',
    isoEnd: '20261224T004600Z',
  },
  blessings: {
    hosts: 'Sri Grandhi Srinivas & Smt. Padma Sudharani',
    elders:
      'With the Eternal Blessings of Sri Grandhi Venkata Nageswara Rao & Late Smt. Lakshmi Sarojini',
    note: 'Your presence and warm blessings are the only gifts we seek — No gifts, please.',
  },
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'pellikoothuru',
    dayLabel: 'Day 01 • Sunday',
    dateDisplay: 'December 20, 2026',
    shortDate: '20 DEC',
    time: '9:16 AM Onwards',
    title: 'Pellikoothuru',
    subtitle: 'Traditional Bridal Blessing',
    attire: 'Traditional Silk & Pastel Ethnic',
    venueName: "Bride's Residence",
    addressLines: ["Bride's Residence", 'Kakinada, Andhra Pradesh'],
    image: '/assets/Timeline Pellikoothuru.png',
    mapUrl: BRIDE_RESIDENCE_MAP_URL,
    isoStart: '20261220T034600Z',
    isoEnd: '20261220T064600Z',
    description:
      'An intimate morning ritual celebrating the bride with sacred turmeric, floral garlands, and joyous family blessings.',
  },
  {
    id: 'haldi',
    dayLabel: 'Day 02 • Monday',
    dateDisplay: 'December 21, 2026',
    shortDate: '21 DEC',
    time: '7:00 AM Onwards',
    title: 'Haldi Morning',
    subtitle: 'Sunlit Hues & Marigold',
    attire: 'Shades of Sunshine Yellow & Ivory',
    venueName: "Bride's Residence",
    addressLines: ["Bride's Residence", 'Kakinada, Andhra Pradesh'],
    image: '/assets/Timeline_haldi.png',
    mapUrl: BRIDE_RESIDENCE_MAP_URL,
    isoStart: '20261221T013000Z',
    isoEnd: '20261221T043000Z',
    description:
      'A vibrant, joyful morning filled with golden turmeric, showers of marigold petals, laughter, and festive music.',
  },
  {
    id: 'mehendi',
    dayLabel: 'Day 03 • Tuesday',
    dateDisplay: 'December 22, 2026',
    shortDate: '22 DEC',
    time: '6:00 PM Onwards',
    title: 'Mehendi Soirée',
    subtitle: 'Henna, Music & Twilight Glow',
    attire: 'Emerald Green, Florals & Indo-Western',
    venueName: "Bride's Residence",
    addressLines: ["Bride's Residence", 'Kakinada, Andhra Pradesh'],
    image: '/assets/Timeline_mehendi.png',
    mapUrl: BRIDE_RESIDENCE_MAP_URL,
    isoStart: '20261222T123000Z',
    isoEnd: '20261222T153000Z',
    description:
      'An enchanting evening of intricate henna artistry, celebratory beats, and cherished moments under warm lights.',
  },
  {
    id: 'reception',
    dayLabel: 'Day 04 • Wednesday',
    dateDisplay: 'December 23, 2026',
    shortDate: '23 DEC',
    time: '6:00 PM Onwards',
    title: 'Grand Reception',
    subtitle: 'An Evening of Elegance & Dinner',
    attire: 'Cocktail Glamour or Grand Ethnic',
    venueName: 'Kapu Kalyana Mandapam',
    addressLines: [
      'Kapu Kalyana Mandapam',
      'Road No. 3, Bhavani Nagar, NFCL Road',
      'R.R. Nagar, Kakinada',
    ],
    image: '/assets/Timeline Reception.png',
    mapUrl: VENUE_MAP_URL,
    isoStart: '20261223T123000Z',
    isoEnd: '20261223T153000Z',
    description:
      'Join us for a sparkling evening celebration with fine dining, warm conversations, and heartfelt toasts to the couple.',
  },
  {
    id: 'sumuhurtham',
    dayLabel: 'The Sacred Union • Thursday Dawn',
    dateDisplay: 'December 24, 2026',
    shortDate: '24 DEC',
    time: '3:16 AM (Wednesday Night)',
    title: 'The Sumuhurtham',
    subtitle: 'Sacred Telugu Wedding Ceremony',
    attire: 'Grand Traditional Kanjeevaram & Ethnic',
    venueName: 'Kapu Kalyana Mandapam',
    addressLines: [
      'Kapu Kalyana Mandapam',
      'Road No. 3, Bhavani Nagar, NFCL Road',
      'R.R. Nagar, Kakinada',
    ],
    image: '/assets/Timeline Sumuhurtham.png',
    mapUrl: VENUE_MAP_URL,
    isoStart: '20261223T214600Z',
    isoEnd: '20261224T004600Z',
    description:
      'The sacred moment under the auspicious Mrigasira Nakshatra & Tula Lagna as two souls unite for eternity.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: '1',
    src: '/assets/gallery_images/NDS08994.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 1',
    caption: 'Forever Begins Here',
    aspect: 'landscape',
  },
  {
    id: '2',
    src: '/assets/gallery_images/NDS08767.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 2',
    caption: 'Quiet Glances',
    aspect: 'portrait',
  },
  {
    id: '3',
    src: '/assets/gallery_images/NDS08773.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 3',
    caption: 'Grace & Joy',
    aspect: 'portrait',
  },
  {
    id: '4',
    src: '/assets/gallery_images/NDS09140.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 4',
    caption: 'Written in the Stars',
    aspect: 'landscape',
  },
  {
    id: '5',
    src: '/assets/gallery_images/NDS08996.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 5',
    caption: 'Timeless Elegance',
    aspect: 'portrait',
  },
  {
    id: '6',
    src: '/assets/gallery_images/NDS09091.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 6',
    caption: 'Hand in Hand',
    aspect: 'portrait',
  },
  {
    id: '7',
    src: '/assets/gallery_images/NDS09255.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 7',
    caption: 'Golden Hour Promise',
    aspect: 'landscape',
  },
  {
    id: '8',
    src: '/assets/gallery_images/NDS09558.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 8',
    caption: 'Shared Laughter',
    aspect: 'portrait',
  },
  {
    id: '9',
    src: '/assets/gallery_images/NDS09567.JPG%201.webp',
    alt: 'Lakshmi and Yaswanth portrait 9',
    caption: 'Two Hearts, One Story',
    aspect: 'portrait',
  },
];

export const buildGoogleCalendarUrl = (params: {
  title: string;
  details: string;
  location: string;
  isoStart: string;
  isoEnd: string;
}): string => {
  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', params.title);
  url.searchParams.set('details', params.details);
  url.searchParams.set('location', params.location);
  url.searchParams.set('dates', `${params.isoStart}/${params.isoEnd}`);
  return url.toString();
};
