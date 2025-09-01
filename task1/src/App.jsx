import React, { useMemo, useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import Filters from './components/Filters';
import CarList from './components/CarList';
import BookingModal from './components/BookingModal';
import BookingList from './components/BookingList';
import { CARS } from './data/cars';
import { daysBetween, todayStr } from './utils/helpers';
import './App.css'

export default function App() {
const [pickupCity, setPickupCity] = useState('');
const [dropCity, setDropCity] = useState('');
const [pickupDate, setPickupDate] = useState(todayStr());
const [dropDate, setDropDate] = useState(todayStr());
const [transmission, setTransmission] = useState('All');
const [type, setType] = useState('All');
const [maxPrice, setMaxPrice] = useState(5000);


const [selectedCar, setSelectedCar] = useState(null);
const [showModal, setShowModal] = useState(false);
const filtered = useMemo(() => {
return CARS.filter((c) => (transmission === 'All' || c.transmission === transmission))
.filter((c) => (type === 'All' || c.type === type))
.filter((c) => c.dailyRate <= maxPrice);
}, [transmission, type, maxPrice]);


const nights = daysBetween(pickupDate, dropDate);


const handleBook = (car) => {
if (!pickupCity || !dropCity) {
alert('Please enter pickup and drop cities.');
return;
}
if (!pickupDate || !dropDate) {
alert('Please select pickup and drop dates.');
return;
}
if (new Date(dropDate) < new Date(pickupDate)) {
alert('Drop date must be on or after pickup date.');
return;
}
setSelectedCar(car);
setShowModal(true);
};
return (
<div className="min-h-screen bg-gray-50 text-gray-900">
<Header />
<section className="max-w-6xl mx-auto px-4 py-6">
<SearchForm
pickupCity={pickupCity}
setPickupCity={setPickupCity}
dropCity={dropCity}
setDropCity={setDropCity}
pickupDate={pickupDate}
setPickupDate={setPickupDate}
dropDate={dropDate}
setDropDate={setDropDate}
/>
<Filters
transmission={transmission}
setTransmission={setTransmission}
type={type}
setType={setType}
maxPrice={maxPrice}
setMaxPrice={setMaxPrice}
resultCount={filtered.length}
totalCars={CARS.length}
nights={nights}
/>
</section>
<CarList cars={filtered} onBook={handleBook} />


<section id="bookings" className="max-w-6xl mx-auto px-4 pb-24">
<h2 className="text-xl font-semibold mb-3">Your recent bookings</h2>
<BookingList />
</section>


{showModal && selectedCar && (
<BookingModal
car={selectedCar}
pickupCity={pickupCity}
dropCity={dropCity}
pickupDate={pickupDate}
dropDate={dropDate}
nights={nights}
onClose={() => setShowModal(false)}
/>
)}
</div>

);
}