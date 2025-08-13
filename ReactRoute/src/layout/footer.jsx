import React from "react";
import styles from "./footer.module.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className={styles.mainFooter}>
      <div className={styles.footerContainer}>
        {/* About */}
        <div className={styles.footerColumn}>
          <h3>About Sahyadri</h3>
          <p>
            Sahyadri College of Arts, Commerce & Science, affiliated to the University of Mumbai, is dedicated to nurturing talent through quality education.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.footerColumn}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/faculty">Faculty</a></li>
            <li><a href="/admission">Admissions</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className={styles.footerColumn}>
          <h3>Contact</h3>
          <p>Sahyadri College</p>
          <p>Kolhapur, Maharashtra</p>
          <p>Email: info@sahyadricollege.in</p>
          <p>Phone: ‪+91 98765 43210‬</p>
        </div>

        {/* Social Media */}
        <div className={styles.footerColumn}>
          <h3>Follow Us</h3>
          <div className={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} Sahyadri College. All rights reserved.</p>
      </div>
    </footer>
  );
};
