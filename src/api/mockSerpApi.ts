export interface RestaurantRecord {
  id: string;
  name: string;
  slug: string;
  cuisines: string[];
  fulfilment: 'JET' | 'RESTAURANT';
  delivery?: {
    fee?: number;
    etaMinutes?: number;
  } | null;
  pricing?: {
    displayFee: number;
    originalFee?: number;
    promoApplied: boolean;
  };
}

export interface SearchParams {
  postcode: string;
  query: string;
  cuisine: string;
  signal?: AbortSignal;
}

export interface SearchResponse {
  items: RestaurantRecord[];
  total: number;
}

const MOCK_RESTAURANTS: RestaurantRecord[] = [
  {
    id: 'rest-101',
    name: 'Bristol Woodfired Pizza',
    slug: 'bristol-woodfired-pizza',
    cuisines: ['pizza'],
    fulfilment: 'JET',
    delivery: { fee: 2.99, etaMinutes: 25 },
    pricing: { displayFee: 1.5, originalFee: 2.99, promoApplied: true },
  },
  {
    id: 'rest-102',
    name: 'Harbourside Sushi Bar',
    slug: 'harbourside-sushi-bar',
    cuisines: ['sushi'],
    fulfilment: 'JET',
    delivery: { fee: 3.49, etaMinutes: 30 },
    pricing: { displayFee: 1.75, originalFee: 3.49, promoApplied: true },
  },
  {
    id: 'rest-103',
    name: 'Clifton Smash Burgers',
    slug: 'clifton-smash-burgers',
    cuisines: ['burgers'],
    fulfilment: 'RESTAURANT',
    delivery: { fee: 1.99, etaMinutes: 20 },
    pricing: { displayFee: 1.99, promoApplied: false },
  },
  {
    // Deliberately malformed / collection-only record (missing delivery object)
    id: 'rest-104',
    name: 'Stokes Croft Burger Shack (Collection Only)',
    slug: 'stokes-croft-burger-shack',
    cuisines: ['burgers'],
    fulfilment: 'RESTAURANT',
    delivery: null,
  },
  {
    id: 'rest-105',
    name: 'Napoli Express Pizza',
    slug: 'napoli-express-pizza',
    cuisines: ['pizza'],
    fulfilment: 'RESTAURANT',
    delivery: { fee: 2.49, etaMinutes: 35 },
    pricing: { displayFee: 2.49, promoApplied: false },
  },
];

export async function fetchRestaurants({
  postcode,
  query,
  cuisine,
  signal,
}: SearchParams): Promise<SearchResponse> {
  const normalizedQuery = query.trim().toLowerCase();

  // Shorter queries intentionally take longer so rapid typing exposes race conditions
  const delayMs =
    normalizedQuery.length === 0
      ? 180
      : normalizedQuery.length <= 2
      ? 650
      : 120;

  await new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => resolve(), delayMs);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true }
    );
  });

  if (normalizedQuery.includes('fail') || postcode.trim().toUpperCase() === 'ERR') {
    throw new Error('503 Service Unavailable: SERP search upstream timeout');
  }

  const filtered = MOCK_RESTAURANTS.filter((r) => {
    const matchesCuisine = cuisine === 'all' || r.cuisines.includes(cuisine);
    const matchesQuery =
      !normalizedQuery ||
      r.name.toLowerCase().includes(normalizedQuery) ||
      r.cuisines.some((c) => c.includes(normalizedQuery));
    return matchesCuisine && matchesQuery;
  });

  return { items: filtered, total: filtered.length };
}

export const exposureEvents: Array<{
  experimentKey: string;
  variant: string;
  timestamp: number;
}> = [];

export function trackExperimentExposure(
  experimentKey: string,
  variant: string
): void {
  const event = { experimentKey, variant, timestamp: Date.now() };
  exposureEvents.push(event);
  console.info('[Experiment Exposure]', event);
}
