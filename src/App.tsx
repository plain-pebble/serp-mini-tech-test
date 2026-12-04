import React, { useState } from 'react';
import { SerpResults } from './components/SerpResults';

export const App: React.FC = () => {
  const [variant, setVariant] = useState<'control' | 'promo_50'>('promo_50');

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Just Eat Mini-SERP (BS1 4DJ)</h1>
        <label>
          Experiment Variant:{' '}
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value as 'control' | 'promo_50')}
          >
            <option value="control">control</option>
            <option value="promo_50">promo_50</option>
          </select>
        </label>
      </header>
      <SerpResults postcode="BS1 4DJ" experimentVariant={variant} />
    </main>
  );
};
