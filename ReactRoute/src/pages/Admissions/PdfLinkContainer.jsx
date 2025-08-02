import React from "react";
import "./PdfLinkContainer.css";
import { Link } from "react-router-dom"

function PdfLinkContainer() {
  const Year = [
    {
      year: "2024-25",
      pdflink:"http://www.smbstcollege.com/uploads/page_files/Prospects_File_2024_2025_FINAL_(1).pdf",
    },
    {
      year: "2023-24",
      pdflink:"http://www.smbstcollege.com/uploads/page_files/Prospects_File_2024_2025_FINAL_(1).pdf",
    },
    {
      year: "2022-23",
      pdflink:"https://www.smbstcollege.com/uploads/page_files/Prospects__File_2022_23.pdf",
    },
    {
      year: "2021-22",
      pdflink:"http://www.smbstcollege.com/uploads/page_files/prospectous_2021_2022_new.pdf",
    },
    {
      year: "2020-21",
      pdflink:"https://www.smbstcollege.com/uploads/page_files/prospectous_2020_2021_mvt.pdf",
    },
  ];

  return (
    <>
      {Year.map((item) => (
        <div className="prospectus-container" key={item.year}>
          <p className="prospectus-title">
            <a href={item.pdflink}>Click To View Prospectus Academic {item.year}</a>
          </p>
        </div>
      ))}
    </>
  );
}

export default PdfLinkContainer;
