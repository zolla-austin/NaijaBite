import React from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a href="#home" className="logo">
          NaijaBite
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="mode-toggle"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
