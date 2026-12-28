export interface DayHours {
  dayIndex: number; // 0 = Sunday, 1 = Monday ... 6 = Saturday
  day: string;
  short: string;
  open: string | null; // "09:00"
  close: string | null; // "20:00"
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  priceZar: string;
  description: string;
}

export interface OwnerCustomizations {
  aboutBio: string;
  deliveryNote: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  menuItems: MenuItem[];
}

export const STORAGE_KEY = 'skmore_foods_listing_customizations_v1';

export const BUSINESS_INFO = {
  name: "S K'more Foods",
  streetAddress: '36 Kowie Street',
  suburb: 'Stilfontein',
  postalCode: '2550',
  region: 'North West',
  country: 'South Africa',
  fullAddress: '36 Kowie Street, Stilfontein, 2550, South Africa',
  serviceArea: 'Stilfontein & Klerksdorp',
  municipality: 'City of Matlosana, North West',
  phoneDisplay: '079 362 5682',
  phoneIntlDisplay: '+27 79 362 5682',
  phoneHref: 'tel:+27793625682',
  whatsappNumber: '27793625682',
  rating: '4.8',
  reviewCount: 8,
  listingSource: 'magicpin',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=36+Kowie+Street+Stilfontein+2550+South+Africa',
  mapsEmbedQuery: '36 Kowie Street, Stilfontein, 2550, South Africa',
  timezone: 'Africa/Johannesburg',
  images: {
    hero: '/src/assets/images/skmore_hero_table_1798486497206.jpg',
    kitchen: '/src/assets/images/skmore_kitchen_prep_1798486498152.jpg',
    takeaway: '/src/assets/images/skmore_takeaway_ready_1798486498102.jpg',
    neighborhood: '/src/assets/images/skmore_stilfontein_street_1798486499055.jpg',
  },
} as const;

export const WEEKLY_HOURS: DayHours[] = [
  { dayIndex: 1, day: 'Monday', short: 'Mon', open: '09:00', close: '20:00', label: '09:00 – 20:00' },
  { dayIndex: 2, day: 'Tuesday', short: 'Tue', open: '09:00', close: '20:00', label: '09:00 – 20:00' },
  { dayIndex: 3, day: 'Wednesday', short: 'Wed', open: '09:00', close: '20:00', label: '09:00 – 20:00' },
  { dayIndex: 4, day: 'Thursday', short: 'Thu', open: '09:00', close: '20:00', label: '09:00 – 20:00' },
  { dayIndex: 5, day: 'Friday', short: 'Fri', open: '09:00', close: '20:00', label: '09:00 – 20:00' },
  { dayIndex: 6, day: 'Saturday', short: 'Sat', open: '09:00', close: '20:00', label: '09:00 – 20:00' },
  { dayIndex: 0, day: 'Sunday', short: 'Sun', open: null, close: null, label: 'Closed' },
];

export const DEFAULT_CUSTOMIZATIONS: OwnerCustomizations = {
  aboutBio: '',
  deliveryNote: '',
  facebookUrl: '',
  instagramUrl: '',
  tiktokUrl: '',
  menuItems: [],
};

export interface StoreStatus {
  isOpen: boolean;
  todayIndex: number;
  summary: string;
}

export function getStoreStatusSAST(now: Date = new Date()): StoreStatus {
  try {
    const weekdayStr = new Intl.DateTimeFormat('en-US', {
      timeZone: BUSINESS_INFO.timezone,
      weekday: 'short',
    }).format(now);

    const timeParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: BUSINESS_INFO.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const hour = Number(timeParts.find((p) => p.type === 'hour')?.value ?? 0);
    const minute = Number(timeParts.find((p) => p.type === 'minute')?.value ?? 0);
    const currentMinutes = hour * 60 + minute;

    const weekdayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const todayIndex = weekdayMap[weekdayStr] ?? now.getDay();

    const todaySchedule = WEEKLY_HOURS.find((d) => d.dayIndex === todayIndex);
    if (!todaySchedule || !todaySchedule.open || !todaySchedule.close) {
      return {
        isOpen: false,
        todayIndex,
        summary: 'Closed today · Opens Monday at 09:00',
      };
    }

    const [openH, openM] = todaySchedule.open.split(':').map(Number);
    const [closeH, closeM] = todaySchedule.close.split(':').map(Number);
    const openMinutes = openH * 60 + openM;
    const closeMinutes = closeH * 60 + closeM;

    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      return {
        isOpen: true,
        todayIndex,
        summary: `Open now · Closes at ${todaySchedule.close}`,
      };
    }

    if (currentMinutes < openMinutes) {
      return {
        isOpen: false,
        todayIndex,
        summary: `Opens today at ${todaySchedule.open}`,
      };
    }

    if (todayIndex === 6) {
      return {
        isOpen: false,
        todayIndex,
        summary: 'Closed for the day · Opens Monday at 09:00',
      };
    }

    return {
      isOpen: false,
      todayIndex,
      summary: 'Closed for the day · Opens tomorrow at 09:00',
    };
  } catch {
    return {
      isOpen: false,
      todayIndex: 1,
      summary: 'Open Mon–Sat, 09:00 – 20:00',
    };
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function loadCustomizations(): OwnerCustomizations {
  if (typeof window === 'undefined') return DEFAULT_CUSTOMIZATIONS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CUSTOMIZATIONS;
    const parsed = JSON.parse(raw) as Partial<OwnerCustomizations>;
    return {
      aboutBio: typeof parsed.aboutBio === 'string' ? parsed.aboutBio : '',
      deliveryNote: typeof parsed.deliveryNote === 'string' ? parsed.deliveryNote : '',
      facebookUrl: typeof parsed.facebookUrl === 'string' ? parsed.facebookUrl : '',
      instagramUrl: typeof parsed.instagramUrl === 'string' ? parsed.instagramUrl : '',
      tiktokUrl: typeof parsed.tiktokUrl === 'string' ? parsed.tiktokUrl : '',
      menuItems: Array.isArray(parsed.menuItems)
        ? parsed.menuItems.filter(
            (item): item is MenuItem =>
              Boolean(item) &&
              typeof item.id === 'string' &&
              typeof item.name === 'string' &&
              typeof item.category === 'string' &&
              typeof item.priceZar === 'string'
          )
        : [],
    };
  } catch {
    return DEFAULT_CUSTOMIZATIONS;
  }
}

export function saveCustomizations(data: OwnerCustomizations): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function sanitizeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(normalized);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
