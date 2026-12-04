import React from 'react';

interface SerpProps {
  postcode: string;
}

export const SerpResults: React.FC<SerpProps> = ({ postcode }) => {
  return (
    <section className="serp-page">
      <p>Showing restaurants delivering to {postcode}.</p>
    </section>
  );
};
