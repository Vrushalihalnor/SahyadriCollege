import './Results.css';
import { FaRegFileAlt, FaBookOpen, FaUniversity } from "react-icons/fa";
import { useState } from "react";

const Results = () => {
  const oldResults = [
    { year: "2014-15", link: "https://exam.unipune.ac.in/Results" },
    { year: "2015-16", link: "https://exam.unipune.ac.in/Results" },
    { year: "2016-17", link: "https://exam.unipune.ac.in/Results" },
    { year: "2017-18", link: "https://exam.unipune.ac.in/Results" },
    { year: "2018-19", link: "https://exam.unipune.ac.in/Results" },
    { year: "2019-20", link: "https://exam.unipune.ac.in/Results" },
  ];

  const summaryResults = [
    {
      year: "2018",
      courses: [
        "F.Y.B.COM 2018",
        "F.Y.B.Sc. 2018",
        "F.Y.B.A 2018",
        "F.Y.B.B.A 2018",
        "F.Y.B.B.A.[C.A.] 2018",
        "F.Y.B.Sc.Computer 2018",
      ],
    },
    {
      year: "2019",
      courses: [
        "F.Y.B.COM 2019",
        "F.Y.B.Sc. 2019",
        "F.Y.B.A 2019",
        "F.Y.B.B.A 2019",
        "F.Y.B.B.A.[C.A.] 2019",
        "F.Y.B.Sc.Computer 2019",
      ],
    },
    {
      year: "2020",
      courses: [
        "F.Y.B.COM 2020",
        "F.Y.B.Sc. 2020",
        "F.Y.B.A 2020",
        "F.Y.B.B.A 2020",
        "F.Y.B.B.A.[C.A.] 2020",
        "F.Y.B.Sc.Computer 2020",
      ],
    },
  ];

  const [openYear, setOpenYear] = useState(null);
  const toggleYear = (year) => setOpenYear(openYear === year ? null : year);

  return (
    <div className="results-container">
      <h2 className="results-title">Examination Results</h2>
      <p className="results-subtitle">
        Explore university and college-level examination results.
      </p>

      {/* Old Results */}
      <h3 className="section-title">University Results (SPPU)</h3>
      <div className="results-row">
        {oldResults.map((item, index) => (
          <div 
            key={index} 
            className="results-card glass-card"
            onClick={() => window.open(item.link, "_blank")}
          >
            <div className="card-icon">
              <FaUniversity />
            </div>
            <h3>{item.year}</h3>
            <button className="view-btn">View Result</button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <h3 className="section-title">College Result Summary</h3>
      <div className="summary-section">
        {summaryResults.map((summary, index) => (
          <div key={index} className="summary-card glass-card">
            <div 
              className="summary-header" 
              onClick={() => toggleYear(summary.year)}
            >
              <h4><FaBookOpen style={{ marginRight: "8px" }}/> {summary.year}</h4>
              <span className="toggle-icon">{openYear === summary.year ? "−" : "+"}</span>
            </div>
            {openYear === summary.year && (
              <ul className="summary-list">
                {summary.courses.map((course, idx) => (
                  <li key={idx}><FaRegFileAlt style={{ marginRight: "8px", color:"#3B8C47" }}/> {course}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Results;
