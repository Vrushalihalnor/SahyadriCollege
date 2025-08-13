import React from 'react';
import './Courses.css';

function CoursesTable() {
  const graduation = [
    { id: 1, name: "B.A. English", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 2, name: "B.A. Marathi", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 3, name: "B.A. Hindi", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 4, name: "B.A. Geography", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 5, name: "B.A. History", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 6, name: "B.A. Economics", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 7, name: "B.A. Political Science", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 8, name: "B.Com.", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 9, name: "B.B.A.", year: "2006-07", affiliation: "Temporary", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 10, name: "B.B.A.(C.A)", year: "2006-07", affiliation: "Temporary", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 11, name: "B.C.A. (Science)", year: "2022-23", affiliation: "Temporary", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 12, name: "B.Sc. Computer Science", year: "2001-02", affiliation: "Temporary", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 13, name: "B.Sc. Chemistry", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 14, name: "B.Sc. Botany", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 15, name: "B.Sc. Zoology", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 16, name: "B.Sc. Physics", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
    { id: 17, name: "B.Sc. Mathematics", year: "1990-91", affiliation: "Permanent", duration: "3 Years", pattern: "C.B.C.S" },
  ];

  const postGraduation = [
    { id: 18, name: "M.A. Political Science", year: "2006-07", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 19, name: "M.A. History", year: "2006-07", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 20, name: "M.A. Economics", year: "2007-08", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 21, name: "M.A. Hindi", year: "2006-07", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 22, name: "M.Com.", year: "2018-19", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 23, name: "M.Com. IT", year: "2009-10", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 24, name: "M.Sc. Computer Science", year: "2021-22", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 25, name: "M.Sc. Zoology", year: "2022-23", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 26, name: "M.Sc. Drug Chemistry", year: "2009-10", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 27, name: "M.Sc. Organic Chemistry", year: "2018-19", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
    { id: 28, name: "M.Sc. Analytical Chemistry", year: "2022-23", affiliation: "Temporary", duration: "2 Years", pattern: "C.B.C.S" },
  ];

  const phd = [
    { id: 29, name: "Ph.D. Economics", year: "2013-14", affiliation: "--", duration: "--", pattern: "--" },
    { id: 30, name: "Ph.D. Chemistry", year: "2021-22", affiliation: "--", duration: "--", pattern: "--" },
  ];

  const renderTableRows = (data) =>
    data.map((course) => (
      <tr key={course.id}>
        <td>{course.id}</td>
        <td>{course.name}</td>
        <td>{course.year}</td>
        <td>{course.affiliation}</td>
        <td>{course.duration}</td>
        <td>{course.pattern}</td>
      </tr>
    ));

  return (
    <table className="courses-table">
      <thead>
        <tr>
          <th>Sr. No.</th>
          <th>Programme Name</th>
          <th>Year of Introduction</th>
          <th>Affiliation</th>
          <th>Duration</th>
          <th>Pattern</th>
        </tr>
      </thead>
      <tbody>
        <tr className="category-header">
          <td colSpan="6">Graduation Programmes (UG)</td>
        </tr>
        {renderTableRows(graduation)}

        <tr className="category-header">
          <td colSpan="6">Post Graduation Programmes (PG)</td>
        </tr>
        {renderTableRows(postGraduation)}

        <tr className="category-header">
          <td colSpan="6">Ph.D. Research Centre</td>
        </tr>
        {renderTableRows(phd)}
      </tbody>
    </table>
  );
}

export default CoursesTable;
