// src/pages/AboutUs.jsx
import React from 'react';
import './About.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>About Us</h1>
          <p>Home / About Us</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro">
        <div className="intro-image">
          <img src="/images/editor.jpg" alt="Editing setup" />
        </div>
        <div className="intro-text">
          <h4>About Us</h4>
          <h2>We Always Make The Best</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas id odio placerat, convallis neque quis, interdum leo.
          </p>
          <button>Contact Us</button>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills">
        <h3>Our Skills</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <div className="skill-bars">
          <div className="bar">
            <span>Video Editing</span>
            <div className="progress"><div className="fill" style={{ width: '85%' }}></div></div>
          </div>
          <div className="bar">
            <span>Videography</span>
            <div className="progress"><div className="fill" style={{ width: '90%' }}></div></div>
          </div>
          <div className="bar">
            <span>Branding</span>
            <div className="progress"><div className="fill" style={{ width: '77%' }}></div></div>
          </div>
        </div>

        <div className="stats">
          <div><h2>20+</h2><p>Year Of Experience</p></div>
          <div><h2>1,000+</h2><p>Project Done</p></div>
          <div><h2>300+</h2><p>Satisfied Clients</p></div>
          <div><h2>64</h2><p>Certified Awards</p></div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-overlay">
          <h5>Hire Us Now</h5>
          <h2>We Are Always Ready To Take A Perfect Shot</h2>
          <button>Get Started</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="logo-social">
            <h2>VIGRAPH STUDIO</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="social-icons">
              <i className="fab fa-facebook"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-instagram"></i>
            </div>
          </div>

          <div className="links">
            <h4>Our Store</h4>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Service</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="contact">
            <h4>Get In Touch</h4>
            <p>2443 Oak Ridge Omaha, OA 45065</p>
            <p>207-8767-452</p>
            <p>092-245-7232</p>
            <p>support@site.com</p>
          </div>
        </div>
        <div className="footer-bottom">Copyright © 2025 VIGRAPH | Powered by vigraph</div>
      </footer>
    </div>
  );
};

export default AboutUs;
