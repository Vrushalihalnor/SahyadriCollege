import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Applayout } from "./Applayout";
import { Home } from "./pages/Home";
import { About } from "./pages/about";
import Departments from "./pages/Department/dept";
import Naac from "./pages/Naccnav/naacnav/Naac";
import Admission from "./pages/Admissions/Admission";
import Apps from "./pages/Admissions/App";
import { AdmissionSection } from "./pages/Admission/AdmissionSection";
// ABOUT US Subpages
import Inspiration from "./pages/About/AboutContent";
import Campus from "./pages/About/Campus";

// NAAC Subpages
import NaacAbout from "./pages/Naccnav/Nacclayout/NaacAbout";
import AccreditationStatus from "./pages/Naccnav/naacnav/NaacIqac";
import NaacSlider from "./pages/Naccnav/naacnav/NaacSlider";
import NaacLayout from "./pages/Naccnav/naacnav/NaacLayout"; // <-- Make sure imported
import NaacIqac from "./pages/Naccnav/naacnav/NaacIqac";
import SsrCriteria from "./pages/Naccnav/naacnav/SsrCriteria";
// LIBRARY COMPONENTS
import AboutLibrary from "./pages/Library/AboutLibrary/Aboutlibrary";
import Rules from "./pages/Library/antarangmasik/antarangmasik";
import Newspaper from "./pages/Library/Newspaper/Newspaper";
import LibraryActivity from "./pages/Library/Libraryactivity/Libraryactivity";

// FACILITY COMPONENTS
import ELearningRoom from "./pages/Facilities/E_learning/E_learning";
import DivyangjanFacilities from "./pages/Facilities/Divyangjan/Divyangjan";
import PersonalCounseling from "./pages/Facilities/page/Health";
import Hostel from "./pages/Facilities/Hostel/Hostel";
import Canteen from "./pages/Facilities/page/Canteen";
import Parking from "./pages/Facilities/page/Parking";
import Gym from "./pages/Facilities/page/gym";
import ICTInfrastructure from "./pages/Facilities/page/ict";
import YCMOU from "./pages/Facilities/page/ycmou";
import RTI from "./pages/Facilities/RTI/Rti";
import AdministrativeOffice from "./pages/Facilities/Administrative/Administrative";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/dept", element: <Departments /> },
      { path: "/admission", element: <Admission /> },
      { path: "/Apps", element: <Apps /> },
 { path: "/AdmissionSection", element: <AdmissionSection /> },
      // ABOUT US Routes
      { path: "/our-inspiration", element: <Inspiration /> },
      { path: "/campus", element: <Campus /> },

      // LIBRARY Routes
      { path: "/about-library", element: <AboutLibrary /> },
      { path: "/antarangmasik", element: <Rules /> },
      { path: "/newspaper", element: <Newspaper /> },
      { path: "/library-activity", element: <LibraryActivity /> },

      // FACILITY Routes
      { path: "/e-learning-room", element: <ELearningRoom /> },
      { path: "/divyangjan-facilities", element: <DivyangjanFacilities /> },
      { path: "/personal-counseling", element: <PersonalCounseling /> },
      { path: "/hostel", element: <Hostel /> },
      { path: "/canteen", element: <Canteen /> },
      { path: "/parking", element: <Parking /> },
      { path: "/gym", element: <Gym /> },
      { path: "/ict-infrastructure", element: <ICTInfrastructure /> },
      { path: "/ycmou", element: <YCMOU /> },
      { path: "/rti", element: <RTI /> },
      { path: "/administrative", element: <AdministrativeOffice /> },

      // NAAC Nested Layout
      {
  path: "/naacnav",
  element: <NaacLayout />,
  children: [
    { index: true, element: <Naac /> },  // Default page
    { path: "NaacAbout", element: <NaacAbout /> },
    { path: "NaacIqac", element: <NaacIqac /> },
    { path: "ssr-docs", element: <SsrCriteria /> },
    { path: "accreditation-status", element: <AccreditationStatus /> },
  ],
},

    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
