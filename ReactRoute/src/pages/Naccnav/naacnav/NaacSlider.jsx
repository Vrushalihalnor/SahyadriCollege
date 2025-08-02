import React from "react";
import { NavLink } from "react-router-dom";
import styles from './NaacSlider.module.css';

function NaacSlider() {
  return (
    <div className="left">
      <div className={styles.sidebarContainer}>
        <ul>
          <li>
            <NavLink 
              to="/naacnav/NaacAbout" 
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              ABOUT NAAC / IQAC
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/naacnav/NaacIqac" 
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              IQAC Committee
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/naacnav/ssr-docs" 
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              SSR Documents
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default NaacSlider;
