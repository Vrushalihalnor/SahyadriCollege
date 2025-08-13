import React from "react";
import "./PdfPage.css";

function PdfContainer() {
  const pdf = [
    {
      name: "S.M.B.S.T. SSR (2019-2020)",
      src: "https://www.smbstcollege.com/uploads/naac/_MHCOGN10822.pdf",
    },
    {
      name: "Grade Sheet (2020-2021)",
    },
  ];

  return (
    <>
      {pdf.map((a) => (
        <div className="prospectus-container" key={a.name}>
          <p className="prospectus-title">
            {a.src ? (
              <a href={a.src} target="_blank" rel="noopener noreferrer">
                {a.name}
              </a>
            ) : (
              a.name
            )}
          </p>
        </div>
      ))}
    </>
  );
}

export default PdfContainer;
