export const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
export const todayStr = () => new Date().toISOString().slice(0, 10);
export const daysBetween = (start, end) => {
try {
const s = new Date(start);
const e = new Date(end);
const ms = e - s;
const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
return isNaN(days) ? 0 : Math.max(1, days);
} catch {
return 0;
}
};


export const saveBooking = (b) => {
const all = JSON.parse(localStorage.getItem("bookings") || "[]");
all.push(b);
localStorage.setItem("bookings", JSON.stringify(all));
};
export const getBookings = () => JSON.parse(localStorage.getItem("bookings") || "[]");   