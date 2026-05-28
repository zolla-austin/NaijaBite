import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Meals from "./components/Meals";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  if (isLoading) {
    return (
      <div className="loader-screen">
        <div className="loader-circle" />
        <p>Preparing your Naija feast...</p>
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main>
        <Hero />

        <section id="about" className="about section">
          <div className="container about-card">
            <h2>About NaijaBite</h2>
            <p>
              NaijaBite connects busy Nigerians to their favorite local meals,
              from home-style soups to street-food classics. We combine fast
              delivery, quality packaging, and trusted kitchens so you can enjoy
              fresh Nigerian food anytime, anywhere.
            </p>
          </div>
        </section>

        <Meals />

      </main>

      <Footer />
    </div>
  );
}

export default App;
