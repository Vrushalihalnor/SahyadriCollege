import React from "react";
import "./Naac.css";
import NaacBar from "../Naccnav/Nacclayout/NaacBar";
import NaacSlider from "./NaacSlider";
import NaacAbout from "../Naccnav/Nacclayout/NaacAbout";
import NaacIqac from "../Naccnav/naacnav/NaacIqac";
import SsrCriteria from "../Naccnav/naacnav/SsrCriteria";
import { Outlet } from "react-router-dom";
import PdfLinkContainer from "./PdfLinkContainer";

function Naac() {
  return (
    <div>
      <NaacBar />
      <div className="below">
        <NaacSlider />
        <div className="right">
           <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Naac;
