import React, { useEffect, useState } from 'react';
import { getBookings, money } from '../utils/helpers';
import './BookingList.css'


export default function BookingList() {
const [items, setItems] = useState([]);
useEffect(() => {
setItems(getBookings().reverse());
}, []);


if (items.length === 0) {
return <p className="text-sm text-gray-600">No bookings yet.</p>;
}

return (
  <div className="booking-list">
    {items.map((b) => (
      <div key={b.id} className="booking-card">
        <div className="booking-card-header">
          <h4>{b.carName}</h4>
          <span>{new Date(b.createdAt).toLocaleString()}</span>
        </div>
        <p className="booking-card-details">
          {b.pickupCity} → {b.dropCity} • {b.pickupDate} → {b.dropDate} • {b.nights} day(s)
        </p>
        <div className="booking-card-footer">
          <span>Insurance: {b.withInsurance ? 'Yes' : 'No'}</span>
          <span className="total">{money(b.total)}</span>
        </div>
      </div>
    ))}
  </div>
);

}