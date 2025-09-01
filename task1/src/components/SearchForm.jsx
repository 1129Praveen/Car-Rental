import React from 'react';
import { todayStr } from '../utils/helpers';
import './SearchForm.css';

export default function SearchForm({
  pickupCity,
  setPickupCity,
  dropCity,
  setDropCity,
  pickupDate,
  setPickupDate,
  dropDate,
  setDropDate,
}) {
  return (
    <div className="search-form">
      <div className="search-grid">
        <div className="search-col-2">
          <label className="search-label">Pickup city</label>
          <input
            className="search-input"
            placeholder="e.g., Chennai"
            value={pickupCity}
            onChange={(e) => setPickupCity(e.target.value)}
          />
        </div>
        <div className="search-col-2">
          <label className="search-label">Drop city</label>
          <input
            className="search-input"
            placeholder="e.g., Bengaluru"
            value={dropCity}
            onChange={(e) => setDropCity(e.target.value)}
          />
        </div>
        <div>
          <label className="search-label">Pickup date</label>
          <input
            type="date"
            min={todayStr()}
            className="search-input"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
          />
        </div>
        <div>
          <label className="search-label">Drop date</label>
          <input
            type="date"
            min={pickupDate || todayStr()}
            className="search-input"
            value={dropDate}
            onChange={(e) => setDropDate(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
