export interface Place {
  slug: string;
  name: string;
  description: string;
  category: string;
  zone: string;
  latitude: number;
  longitude: number;
  address: string;
  avgCostForTwo: number;
  isLateNight: boolean;
  isOpen: boolean; // Sample status until live availability is available.
  hours: { dayOfWeek: number; openTime: string; closeTime: string; crossesMidnight: boolean }[];
  items: {
    id: string;
    name: string;
    priceInr: number;
    category: string;
    isVeg: boolean;
    isPopular: boolean;
  }[];
}
export function priceRange(place: Place) {
  const prices = place.items.map((item) => item.priceInr);
  if (!prices.length) return place.avgCostForTwo ? '₹' + place.avgCostForTwo + ' for two' : 'Free';
  const min = Math.min(...prices),
    max = Math.max(...prices);
  return min === max ? '₹' + min : '₹' + min + ' – ₹' + max;
}
export const mockPlaces: Place[] = [
  {
    isOpen: true,
    slug: 'bh1-nescafe-night-canteen',
    name: 'BH-1 Nescafe & Night Canteen',
    description: 'Go-to late-night hostel canteen for hot Maggi, cold coffee, and post-lab snacks.',
    category: 'food',
    zone: 'Boys Hostel Zone',
    latitude: 25.4312,
    longitude: 81.7689,
    address: 'Near Boys Hostel 1, IIIT Allahabad',
    avgCostForTwo: 140,
    isLateNight: true,
    hours: [
      { dayOfWeek: 0, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 1, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 2, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 3, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 4, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 5, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 6, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
    ],
    items: [
      {
        id: 'seed-item-bh1-maggi',
        name: 'Cheese Masala Maggi',
        priceInr: 45,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-coffee',
        name: 'Iced Cold Coffee',
        priceInr: 50,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-bunmaska',
        name: 'Toasted Bun Maska',
        priceInr: 30,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    isOpen: true,
    slug: 'jhalwa-chauraha-chai-corner',
    name: 'Jhalwa Chauraha Chai & Samosa Corner',
    description:
      'Classic roadside tea stall outside the main gate for evening chai and hot samosas.',
    category: 'food',
    zone: 'Jhalwa',
    latitude: 25.4328,
    longitude: 81.7731,
    address: 'Jhalwa Chauraha, Prayagraj',
    avgCostForTwo: 60,
    isLateNight: false,
    hours: [
      { dayOfWeek: 1, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 6, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
    ],
    items: [
      {
        id: 'seed-item-jhalwa-chai',
        name: 'Adrak Cutting Chai',
        priceInr: 15,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-jhalwa-samosa',
        name: 'Aloo Samosa (2 pcs)',
        priceInr: 24,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
    ],
  },
  {
    isOpen: false,
    slug: 'saraswati-gate-medical-store',
    name: 'Saraswati Gate Medical & Essentials',
    description: 'Late-evening pharmacy and daily essentials shop near the campus gate.',
    category: 'essentials',
    zone: 'Jhalwa',
    latitude: 25.4318,
    longitude: 81.7722,
    address: 'Saraswati Gate Road, Jhalwa',
    avgCostForTwo: 100,
    isLateNight: true,
    hours: [
      { dayOfWeek: 0, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
      { dayOfWeek: 1, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
      { dayOfWeek: 3, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
      { dayOfWeek: 5, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
    ],
    items: [
      {
        id: 'seed-item-med-ors',
        name: 'Electral ORS Pack',
        priceInr: 22,
        category: 'pharmacy',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-med-aid',
        name: 'Bandage & Antiseptic Kit',
        priceInr: 65,
        category: 'pharmacy',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    isOpen: true,
    slug: 'iiita-health-centre',
    name: 'IIITA Health Centre & Ambulance Bay',
    description: '24/7 campus medical clinic and emergency ambulance dispatch point.',
    category: 'essentials',
    zone: 'IIITA Campus',
    latitude: 25.4304,
    longitude: 81.7695,
    address: 'Health Centre Building, IIIT Allahabad',
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [{ dayOfWeek: 0, openTime: '00:00', closeTime: '23:59', crossesMidnight: false }],
    items: [],
  },
];
