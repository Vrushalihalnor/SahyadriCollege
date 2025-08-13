import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./ActivityGuide.css";

const ActivitiesGuidance = () => {
  return (
    <div>
      <div className="ActivitiesGuidance">
        <NavLink to="CompetitiveExamCenter" className="activity-btn">
          Competitive Exam
        </NavLink>
        <NavLink to="RemedialCommittee" className="activity-btn">
          Remedial Committee
        </NavLink>
        <NavLink to="Yoga" className="activity-btn">
          Yoga
        </NavLink>
      </div>
      <Outlet />
    </div>
  );
};

export default ActivitiesGuidance;
