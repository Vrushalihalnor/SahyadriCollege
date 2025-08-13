import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import "./ActivityGuide.css";

export default function ActivityLayout() {
  return (
    <div>
      {/* First Level - Category Menu */}
      <div className="activity-categories">
        <NavLink to="ActivitiesGuidance" className="activity-btn">
          Activities Guidance
        </NavLink>
        {/* <NavLink to="ActivitiesMisc" className="activity-btn">
          Activities Misc
        </NavLink> */}
        <NavLink to="Seminar" className="activity-btn">
          Seminar
        </NavLink>
      </div>

      {/* Second Level - Buttons for the chosen category */}
      <Outlet />
    </div>
  );
}
