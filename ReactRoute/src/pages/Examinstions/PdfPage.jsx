import React from "react";
import "./PdfPage.css";
import { Link } from "react-router-dom";

function PdfPage() {
  const pdftitle = [
    { id: 1, name: "NAAC - SSR Related PDF" },
    { id: 2, name: "AQAR Related PDF" },
    { id: 3, name: "IIQA Related PDF" },
    { id: 4, name: "NAAC / IQAC Activities" },
    { id: 5, name: "NAAC / IQAC Meeting of Minutes" },
    { id: 6, name: "Accreditation Status" },
    { id: 7, name: "Quality Audit Report" },
  ];

  return (
    <>
      {pdftitle.map((b) => (
        <div className="prospectus-container" key={b.id}>
          <p className="prospectus-title">
            <Link to="/PdfContainer">{b.name}</Link>
          </p>
        </div>
      ))}
    </>
  );
}

export default PdfPage;
