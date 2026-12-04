import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SerpResults } from './SerpResults';

describe('SerpResults', () => {
  it('shows the postcode being searched', () => {
    render(<SerpResults postcode="BS1 4DJ" />);

    expect(screen.getByText(/delivering to BS1 4DJ/)).toBeInTheDocument();
  });
});
