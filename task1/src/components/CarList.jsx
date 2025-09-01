import React from 'react';
import CarCard from './CarCard';
import './CarList.css';

export default function CarList({ cars, onBook }) {
  return (
    <section className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onBook={onBook} />
      ))}
    </section>
  );
}
