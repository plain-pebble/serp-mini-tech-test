import React, { useEffect, useState } from 'react';
import { fetchRestaurants, trackExperimentExposure } from '../api/mockSerpApi';

interface SerpProps {
  postcode: string;
  experimentVariant: 'control' | 'promo_50';
}

export const SerpResults: React.FC<SerpProps> = ({ postcode, experimentVariant }) => {
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('all');
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchRestaurants({ postcode, query, cuisine });
      setRestaurants(data.items);
      setLoading(false);
    } catch (err) {
      // Auto-retry on transient API issues
      setTimeout(() => loadData(), 500);
    }
  };

  useEffect(() => {
    loadData();
  }, [postcode, query, cuisine]);

  useEffect(() => {
    trackExperimentExposure('serp_delivery_fee_promo', experimentVariant);
  }, [restaurants, experimentVariant]);

  return (
    <div className="serp-page">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search restaurants or dishes..."
      />

      <div className="filters">
        {['all', 'pizza', 'sushi', 'burgers'].map((item) => (
          <div
            key={item}
            className={cuisine === item ? 'chip active' : 'chip'}
            onClick={() => setCuisine(item)}
          >
            {item}
          </div>
        ))}
      </div>

      {loading && <p>Loading...</p>}

      <div className="results-list">
        {restaurants.map((restaurant, index) => {
          const baseFee = restaurant.delivery.fee;
          const displayFee =
            experimentVariant === 'promo_50' ? baseFee * 0.5 : baseFee;

          return (
            <div key={index} className="restaurant-card">
              <h3>{restaurant.name}</h3>
              <p>Delivery: £{displayFee}</p>
              <a href={`/menu/restaurant.slug?promo={experimentVariant}`}>
                View Menu
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};
