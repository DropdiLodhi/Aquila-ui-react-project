import React, { useState } from "react";
import imagebg from "../images/imagebg.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      {/* Header Section */}
      <div
        className="header-hero"
        style={{ backgroundImage: `url(${imagebg})` }}
      >
        <header className="header">
          <div className="logo">Aquila</div>
          
          {/* Mobile menu button */}
          <div className="mobile-menu-btn" onClick={toggleMenu}>
            <div className={`menu-icon ${menuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

          <ul className={`nav-links ${menuOpen ? 'mobile-nav-active' : ''}`}>
            <li>
              <a href="#about" className="active" onClick={() => setMenuOpen(false)}>
                About Us
              </a>
            </li>
            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            </li>
            <li>
              <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
            </li>
            <li>
              <a href="#" onClick={() => setMenuOpen(false)}>Careers</a>
            </li>
            <li>
              <a href="#blog" onClick={() => setMenuOpen(false)}>Blog</a>
            </li>
            <li>
              <a href="#contact-us" onClick={() => setMenuOpen(false)}>Contact Us</a>
            </li>
          </ul>
          <button className="contact-btn desktop-only">Get in touch →</button>
        </header>

        {/* Hero Section */}
        <section className="hero" id="hero">
          <div className="tagline">
            INNOVATING EXPERIENCES, INSPIRING ENGAGEMENT
          </div>
          <h1>Future-Focused and Impact-Driven Web Development</h1>
          <h2>Powered by Aquila Tech Solution</h2>
          <p>
            We don’t just develop apps — we craft intuitive digital experiences.
            At Aquila Tech Solution, every app is designed to be unique,
            user-centric, and performance-driven, combining sleek interfaces
            with seamless functionality to elevate your brand’s mobile presence.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get in touch →</button>
            <button className="btn-secondary">Check Our Portfolio</button>
          </div>
        </section>
      </div>
    </>
  );
}

export default Navbar;
