// src/pages/Activities/ActivitiesSportsMenu.jsx
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./ActivityGuide.css";

export default function ActivitiesSportsMenu() {
  return (
    <div className="activities-menu">
      <h3>Sports Menu</h3>
      <nav>
        <NavLink to="Sports" className={({ isActive }) => isActive ? "active" : ""}>
          ⚽ Sports
        </NavLink>
        <NavLink to="NCCboys" className={({ isActive }) => isActive ? "active" : ""}>
          🧢 NCC Boys
        </NavLink>
        <NavLink to="NCCgirls" className={({ isActive }) => isActive ? "active" : ""}>
          🎖 NCC Girls
        </NavLink>
      </nav>

      {/* This will render the nested components like Sports, NCCboys, etc. */}
      <Outlet />
    </div>
  );
}
