import React from 'react';
import './Courses.css';
import CoursesTable from './CoursesTable';

function Courses() {
  return (
    <>
      <h2 className='heading'>Courses</h2>
      <div className="divider"></div>
      <p className='first-p'>S.B.V.Samaj’s</p>
      <p className='sec-p'>
        Sahakar Maharshi Bhausaheb Santuji Thorat Arts, Science & Commerce College, Sangamner
      </p>
      <p className='third-p'>
        Programme offered for Graduation, Post gradation and Ph.D Research.
      </p>
      <CoursesTable />
    </>
  );
}

export default Courses;
