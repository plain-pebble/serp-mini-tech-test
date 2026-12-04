import React from 'react';
import { SerpResults } from './components/SerpResults';

export const App: React.FC = () => {
  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Just Eat Mini-SERP (BS1 4DJ)</h1>
      </header>
      <SerpResults postcode="BS1 4DJ" />
    </main>
  );
};
