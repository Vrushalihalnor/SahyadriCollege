import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Naac from './Naac';
// import NaacAbout from './NaacAbout';
// import NaacIqac from './components/NaacIqac';
// import SsrCriteria from './components/SsrCriteria';
import Admission from './Admission';

function Apps() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Naac />}>
        {/* <Route path="/" element={<NaacAbout />} /> */}
        {/* <Route path="/iqac" element={<NaacIqac />} /> */}
        {/* <Route path="/ssr" element={<SsrCriteria />} /> */}
      </Route>
    </Routes>
    </BrowserRouter>
    
  );
}

export default Apps;
