import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SerpResults } from './SerpResults';
import * as api from '../api/mockSerpApi';

describe('SerpResults', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders restaurant results from the SERP API', async () => {
    vi.spyOn(api, 'fetchRestaurants').mockResolvedValueOnce({
      total: 1,
      items: [
        {
          id: 'rest-101',
          name: 'Bristol Woodfired Pizza',
          slug: 'bristol-woodfired-pizza',
          cuisines: ['pizza'],
          fulfilment: 'JET',
          delivery: { fee: 2.99, etaMinutes: 25 },
          pricing: { displayFee: 1.5, originalFee: 2.99, promoApplied: true },
        },
      ],
    });

    render(<SerpResults postcode="BS1 4DJ" experimentVariant="promo_50" />);

    expect(await screen.findByText('Bristol Woodfired Pizza')).toBeInTheDocument();
  });
});
