import React from "react";

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <div className="hero-text animate-in">
          <p className="hero-tag">Freshly made, proudly Nigerian</p>
          <h1>Hot Nigerian Meals Delivered Fast</h1>
          <p>
            Enjoy authentic favorites like Jollof Rice, Suya, and Egusi from
            top local kitchens, delivered to your doorstep in minutes.
          </p>
          <a href="#menu" className="cta-btn">
            Order Now
          </a>
        </div>

        <div className="hero-image-wrap animate-in">
          <img
            src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80"
            alt="A delicious plate of Nigerian food"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
