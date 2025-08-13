import './dept.css';
import { FaRegCalendarAlt } from "react-icons/fa";

const Departments = () => {
  
  const departmentData = {
    Arts: [
      'Department of Economics', 'post Graduate Research',
      'Political Science',
      'History',
      'Geography',
      'Marathi',
      'Hindi',
      'English',
      'Sanskrit',
    ],
    Science: ['Chemistry', 'Botany', 'Zoology', 'Physics', 'Mathematics'],
  
    'Professional Course': [
      'B.Sc.(Computer Science)',
      'B.B.A.(Computer Application)',
      'B.B.A.',
    ],  Commerce: ['Commerce'],
    Other: ['Physical Education'],
  };

  const openPDF = (pdfUrl) => {
    window.open(pdfUrl, "_blank");
  };

  // Convert object into array of { department, courses }
  const departmentArray = Object.entries(departmentData).map(([dept, courses]) => ({
    department: dept,
    courses: courses
  }));

  return (
    <div className="timetable-container">
      <h2 className="timetable-title">Department Knowledge Bank</h2>
      <p className="timetable-subtitle">
        Select your department.
      </p>
      <div className="timetable-row">
        {departmentArray.map((item, index) => (
          <div 
            key={index} 
            className="timetable-card"
            onClick={() => openPDF(`/timetables/${item.department}.pdf`)} // Example PDF path
          >
            <div className="card-icon">
              <FaRegCalendarAlt />
            </div>
            <h3>{item.department}</h3>
            <ul className="card-courses">
              {item.courses.map((course, idx) => (
                <li key={idx}>{course}</li>
              ))}
            </ul>
            <button className="view-btn">View department</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Departments;
