import React from 'react';
import { money } from '../utils/helpers';
import './Filters.css';

export default function Filters({
  transmission,
  setTransmission,
  type,
  setType,
  maxPrice,
  setMaxPrice,
  resultCount,
  totalCars,
  nights,
}) {
  return (
    <div className="filters">
      <div>
        <label>Transmission</label>
        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
        >
          <option>All</option>
          <option>Automatic</option>
          <option>Manual</option>
        </select>
      </div>

      <div>
        <label>Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option>All</option>
          <option>Sedan</option>
          <option>Hatchback</option>
          <option>SUV</option>
          <option>MPV</option>
        </select>
      </div>

      <div className="md:col-span-2">
        <label className="price-label">
          <span>Max daily rate</span>
          <span>{money(maxPrice)}</span>
        </label>
        <input
          type="range"
          min="1000"
          max="6000"
          step="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
        />
      </div>

      <div className="result-info">
        Showing {resultCount} of {totalCars} cars • {nights} day(s)
      </div>
    </div>
  );
}
