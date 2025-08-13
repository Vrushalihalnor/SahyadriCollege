import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./ActivityLayout.css";

const ActivityLayout = () => {
  return (
    <div className="activity-layout">
      {/* Top Level Category Buttons */}
      <div className="activity-category-buttons">
        <NavLink to="ActivitiesGuidance" className="category-btn">
          Activities Guidance
        </NavLink>
        <NavLink to="ActivitiesMisc" className="category-btn">
          Activities Misc
        </NavLink>
      </div>

      {/* Nested Routes will render here */}
      <Outlet />
    </div>
  );
};

export default ActivityLayout;
