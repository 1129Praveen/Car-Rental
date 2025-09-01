import React from 'react';
import { money } from '../utils/helpers';
import './CarCard.css';

export default function CarCard({ car, onBook }) {
  return (
    <article className="car-card">
      <div>
        <img src={car.image} alt={`${car.brand} ${car.model}`} className="car-image"/>
      </div>
      <div className="car-content">
        <div className="car-header">
          <h3>{car.brand} {car.model}</h3>
          <span className="price">{money(car.dailyRate)}/day</span>
        </div>
        <p>{car.type} • {car.seats} seats • {car.transmission} • {car.fuel}</p>
        <div className="tags">
          <span className="tag">Free cancellation</span>
          <span className="tag">Unlimited kms</span>
        </div>
        <button onClick={() => onBook(car)}>Book</button>
      </div>
    </article>
  );
}
