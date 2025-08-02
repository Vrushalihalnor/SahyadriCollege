import React from 'react';
import img from '../../assets/Admission.jpg';
import Admissionsm from './Admissionsm';
import PdfLinkContainer from './PdfLinkContainer';
import './Admission.css';

function Admission() {
  return (
    <div className="admission-container">
      <Admissionsm />
      
      <img
        className="admission-image"
        src={img}
        loading="lazy"
        alt="Admission Banner"
      />

      <p className="highlight-text">
        एफ.वाय.बी.एस्सी.(कॉम्प्युटर सायन्स)गुणवत्ता यादी शैक्षणिक वर्ष २०२५-२०२६
      </p>

      <p className="highlight-text">
        Admission Notice 2025-2026
      </p>

      <PdfLinkContainer />
    </div>
  );
}

export default Admission;
