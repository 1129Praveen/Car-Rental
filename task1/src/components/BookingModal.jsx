import React, { useState } from 'react';
import { money, saveBooking } from '../utils/helpers';
import './BookingModal.css';

export default function BookingModal({ car, pickupCity, dropCity, pickupDate, dropDate, nights, onClose, onBooked }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [withInsurance, setWithInsurance] = useState(true);
  const [promo, setPromo] = useState('');

  const base = car.dailyRate * nights;
  const insurance = withInsurance ? 400 * nights : 0;
  const taxes = Math.round(0.18 * (base + insurance));
  const discount = promo.trim().toUpperCase() === 'FIRST10' ? Math.round(0.1 * (base + insurance)) : 0;
  const total = base + insurance + taxes - discount;

  const submit = () => {
    if (!fullName || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }
    const b = {
      id: `bk_${Date.now()}`,
      carId: car.id,
      carName: `${car.brand} ${car.model}`,
      pickupCity,
      dropCity,
      pickupDate,
      dropDate,
      nights,
      fullName,
      phone,
      email,
      withInsurance,
      total,
      createdAt: new Date().toISOString(),
    };
    saveBooking(b);
    if (onBooked) onBooked(b);
    alert('Booking confirmed! Check it under "Your recent bookings".');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Header */}
        <div className="modal-header">
          <img src={car.image} alt="car" />
          <div>
            <h3>{car.brand} {car.model}</h3>
            <p>{pickupCity} → {dropCity} • {pickupDate} → {dropDate} • {nights} day(s)</p>
          </div>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div>
            <label>Full name</label>
            <input type="text" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your name" />

            <div className="mt-3">
              <label>Phone</label>
              <input type="text" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="10-digit mobile" />
            </div>

            <div className="mt-3">
              <label>Email (optional)</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
            </div>

            <div className="checkbox-group">
              <input id="ins" type="checkbox" checked={withInsurance} onChange={e=>setWithInsurance(e.target.checked)} />
              <label htmlFor="ins">Add Damage Protection (₹400/day)</label>
            </div>

            <div className="promo-group">
              <input type="text" value={promo} onChange={e=>setPromo(e.target.value)} placeholder="Try FIRST10" />
              <button>Apply</button>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="price-box">
            <h4>Price breakdown</h4>
            <ul>
              <li><span>Base ({nights} × {money(car.dailyRate)})</span><span>{money(base)}</span></li>
              <li><span>Damage Protection</span><span>{money(insurance)}</span></li>
              <li><span>GST (18%)</span><span>{money(taxes)}</span></li>
              {discount > 0 && <li style={{ color: 'green' }}><span>Promo discount</span><span>-{money(discount)}</span></li>}
              <li className="total"><span>Total</span><span>{money(total)}</span></li>
            </ul>
            <button className="confirm-btn" onClick={submit}>
              Confirm & Pay (Demo)
            </button>
            <p>Payment is mocked. In production, integrate Razorpay/Stripe and a backend.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
