// src/pages/Activities/ActivitiesGalleryMenu.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "./ActivityGuide.css"; // Reuse the same styles

export default function ActivitiesGalleryMenu() {
  return (
    <div className="activities-menu">
      <h3>Gallery Menu</h3>
      <nav>
        <NavLink to="PhotoGallery" activeClassName="active">
          📷 Photo Gallery
        </NavLink>
        <NavLink to="VideoGallery" activeClassName="active">
          🎥 Video Gallery
        </NavLink>
      </nav>
    </div>
  );
}
