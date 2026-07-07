//import React from 'react';
import React, { useState, useEffect } from 'react';
import { CartIcon } from './CartIcon';
import { ProfileDropdown } from './ProfileDropdown';
import './assets/styles.css';
import Logo from './Logo';

export function Header({ cartCount, username }) {
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);

useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  localStorage.setItem("darkMode", darkMode);
}, [darkMode]);
  return (
    <header className="header">
      <div className="header-content">
        <Logo />
       <div className="header-actions">

  <button
    className="dark-mode-btn"
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀️" : "🌙"}
  </button>

  <CartIcon count={cartCount} />
  <ProfileDropdown username={username} />
</div>
      </div>
    </header>
  );
}
