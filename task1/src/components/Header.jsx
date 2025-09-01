import { useEffect, useState } from "react";
import "./Header.css";

export default function Header() {
  const [dark, setDark] = useState(false);

  // Apply theme on toggle
  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  // Load saved theme on refresh
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDark(true);
    }
  }, []);

  return (
    <header className="header sticky top-0 z-20">
      <div className="header-container">
        {/* Left: Logo */}
        <div className="logo">
          <span className="logo-icon">ER</span>
          <h1>Car Rental</h1>
        </div>

        {/* Right: Actions */}
        <div className="actions">
          <a className="my-bookings" href="#bookings">
            My Bookings
          </a>
          <button className="theme-toggle-btn" onClick={() => setDark(!dark)}>
            {dark ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </header>
  );
}
