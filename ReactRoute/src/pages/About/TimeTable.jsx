import './TimeTable.css';
import { FaRegCalendarAlt } from "react-icons/fa";

const TimeTable = () => {
  const timeTableLinks = [
    { course: "B.Sc", year: "First Year", batch: "2023-24", pdf: "/pdfs/UG-FirstYear.pdf" },
    { course: "B.Sc", year: "Second Year", batch: "2023-24", pdf: "/pdfs/UG-SecondYear.pdf" },
    { course: "B.Sc", year: "Third Year", batch: "2023-24", pdf: "/pdfs/UG-ThirdYear.pdf" },
    { course: "M.Sc", year: "Post Graduate", batch: "2023-24", pdf: "/pdfs/PG.pdf" },
    { course: "BBA/BCA", year: "Professional Courses", batch: "2023-24", pdf: "/pdfs/Professional.pdf" },
  ];

  const openPDF = (pdfUrl) => {
    window.open(pdfUrl, "_blank");
  };

  return (
    <div className="timetable-container">
      <h2 className="timetable-title">Examination Time Table</h2>
      <p className="timetable-subtitle">
        Select your course/year to view the timetable.
      </p>
      <div className="timetable-row">
        {timeTableLinks.map((item, index) => (
          <div 
            key={index} 
            className="timetable-card"
            onClick={() => openPDF(item.pdf)}
          >
            <div className="card-icon">
              <FaRegCalendarAlt />
            </div>
            <h3>{item.course}</h3>
            <p className="card-year">{item.year}</p>
            <p className="card-batch">Batch: {item.batch}</p>
            <button className="view-btn">View Timetable</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeTable;
