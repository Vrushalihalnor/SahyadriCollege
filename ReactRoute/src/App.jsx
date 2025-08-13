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
import ExaminationProfile from "./pages/About/ExaminationProfile"
import Research from "./pages/About/Research"
import Inspirations from "./pages/About/Inspiration"
import Toppers from "./pages/About/Rankers"
import ImportantNotices from "./pages/About/ImportantNotices"
import EligibilityNumberList from "./pages/About/EligibilityNumberList"
import TimeTable from "./pages/About/TimeTable"
import Results from "./pages/About/results"

import ExaminationGrievances from "./pages/Examinstions/ExaminationGrievances"
// NAAC Subpages 
import NaacAbout from "./pages/Naccnav/Nacclayout/NaacAbout";
import AccreditationStatus from "./pages/Naccnav/naacnav/NaacIqac";
// import NaacSlider from "./pages/Naccnav/naacnav/NaacSlider";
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
import ActivityLayout from "./pages/Activities/ActivityLayout";
import ActivityGuide from "./pages/Activities/ActivityGuide";
import CommitteesAndMembers from "./pages/Committees/Commitees";
import OPAC from "./pages/Library/Libraryactivity/Libraryactivity";
import Library from "./pages/Library/Library/Library";
// import LanguageLab from "./pages/Activities/ActivitiesMisc/LanguageLab";
// import ParentTeacherAssociation from "./pages/Activities/ActivitiesMisc/ParentTeacherAssociation";
import ActivitiesGuidance from "./pages/Activities/ActivitiesGuidanceMenu";
import ActivitiesMiscMenu from "./pages/Activities/ActivitiesMiscMenu";
import Seminar from "./pages/Activities/Seminar/Seminar";
import ActivitiesGalleryMenu from "./pages/Activities/ActivitiesGalleryMenu";import ActivitiesSportsMenu from "./pages/Activities/ActivitiesSportsMenu";
import Sports from "./pages/Activities/ActivitiesSports/Sports";
import NCCboys from "./pages/Activities/ActivitiesSports/NCCboys";
import NCCgirls from "./pages/Activities/ActivitiesSports/NCCgirls";
import CompetitiveExamCenter from "./pages/Activities/ActivitiesGuidance/CompetitiveExamCenter";
import RemedialCommittee from "./pages/Activities/ActivitiesGuidance/RemedialCommittee";
import Yoga from "./pages/Activities/ActivitiesGuidance/Yoga";
import ExtensionActivity from "./pages/Activities/ActivitiesMisc/ExtensionAcitivity";
import LanguageLab from "./pages/Activities/ActivitiesMisc/LanguageLab";
import ParentTeacherAssociation from "./pages/Activities/ActivitiesMisc/ParentTeacherAssociation";
import StudentWelfare from "./pages/Activities/ActivitiesMisc/StudentWelfare";
// import PhotoGallery from "./pages/Activities/ActivitiesGallery/PhotoGallery";
// import VideoGallery from "./pages/Activities/ActivitiesGallery/VideoGallery";


import IQAC from "./pages/Committees/IQAC";
import CollegeDevelopment from "./pages/Committees/Development";
import StudentDevelopmentWelfare from "./pages/Committees/StudentDevelopmentWelfare";
import AcademicCultural  from "./pages/Committees/Cultural";
import AdministrativeCommittee from "./pages/Committees/AdministrativeCommittee";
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
 { path: "/Library", element: <Library /> },
      // ABOUT US Routes
      { path: "/our-inspiration", element: <Inspiration /> },
      { path: "/campus", element: <Campus /> },
      { path: "/ExaminationProfile", element: <ExaminationProfile /> },
      { path: "/Research", element: <Research /> },
      { path: "/AboutUs", element: <Inspirations /> },
      { path: "/Toppers", element: <Toppers /> },
      { path: "/ImportantNotices", element: <ImportantNotices /> },
      { path: "/EligibilityNumberList", element: <EligibilityNumberList /> },
      { path: "/TimeTable", element: <TimeTable /> },
      { path: "/Results", element: <Results /> },
      { path: "/ExaminationGrievances", element: <ExaminationGrievances /> },
 { path: "/ActivityGuide", element: <ActivityGuide /> }, { path: "NaacAbout", element: <NaacAbout /> },
          { path: "NaacIqac", element: <NaacIqac /> },
          { path: "ssr-docs", element: <SsrCriteria /> },
          { path: "accreditation-status", element: <AccreditationStatus /> },
      // NAAC Nested Layout
      // {
      //   path: "/naacnav",
      //   element: <NaacLayout />,
      //   children: [
      //     { index: true, element: <Naac /> },
      //     { path: "NaacAbout", element: <NaacAbout /> },
      //     { path: "NaacIqac", element: <NaacIqac /> },
      //     { path: "ssr-docs", element: <SsrCriteria /> },
      //     { path: "accreditation-status", element: <AccreditationStatus /> },
      //   ],
      // },
       { path: "/opac", element: <OPAC /> },
      { path: "/AboutLibrary", element: <AboutLibrary /> },
      { path: "/antarangmasik", element: <Rules /> },
      { path: "/newspaper", element: <Newspaper /> },
      { path: "/library-activity", element: <LibraryActivity /> },
 { path: "/CommitteesAndMembers", element: <CommitteesAndMembers /> },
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
  { path: "/ActivitiesGuidance", element: <ActivitiesGuidance /> },
   { path: "/ActivityGuide", element: <ActivityGuide /> },
   { path: "/ActivitiesSportsMenu", element: <ActivitiesSportsMenu /> }, { path: "/ActivitiesMiscMenu", element: <ActivitiesMiscMenu /> },
      { path: "/ActivitiesGalleryMenu", element: <ActivitiesGalleryMenu /> },



           { path: "/naacnav", element: <Naac /> },
  {
  path: "/Activity",
  element: <ActivityLayout />, // Parent layout with main category buttons
  children: [
    // {
    //   path: "ActivitiesGuidance",
    //   element: <ActivitiesGuidance />, // Shows guidance buttons
    //   children: [
    //     { path: "RemedialCommittee", element: <RemedialCommittee /> },
    //     { path: "RemedialCommittee2", element: <RemedialCommittee /> }, // example
    //     { path: "Yoga", element: <Yoga /> }
    //   ]
    // },
    // {
    //   path: "ActivitiesMisc",
    //   element: <ActivitiesMisc />, // Shows misc buttons
    //   children: [
    //     { path: "ExtensionAcitivity", element: <ExtensionActivity /> },
    //     { path: "LanguageLab", element: <LanguageLab /> },
    //     { path: "ParentTeacherAssociation", element: <ParentTeacherAssociation /> }
    //   ]
    // }
  ]
}, { path: "/IQAC", element: <IQAC /> },
      { path: "/CollegeDevelopment", element: <CollegeDevelopment /> },
      { path: "/StudentDevelopmentWelfare", element: <StudentDevelopmentWelfare /> },
      { path: "/AcademicCultural", element: <AcademicCultural /> },
      { path: "/AdministrativeCommittee", element: <AdministrativeCommittee /> },
{
  path: "/ActivitiesSportsMenu",
  element: <ActivitiesSportsMenu />,
  children: [
    { path: "Sports", element: <Sports /> },
    { path: "NCCboys", element: <NCCboys /> },
    { path: "NCCgirls", element: <NCCgirls /> }
  ]
},
{
  path: "/ActivitiesGuidance",
  element: <ActivitiesGuidance />,
  children: [
    { path: "CompetitiveExamCenter", element: <CompetitiveExamCenter /> },
    { path: "RemedialCommittee", element: <RemedialCommittee /> },
    { path: "Yoga", element: <Yoga /> }
  ]
},
{
  path: "/ActivitiesMiscMenu",
  element: <ActivitiesMiscMenu />,
  children: [
    { path: "ExtensionActivity", element: <ExtensionActivity /> },
    { path: "LanguageLab", element: <LanguageLab /> },
    { path: "ParentTeacherAssociation", element: <ParentTeacherAssociation /> },{ path: "StudentWelfare", element: <StudentWelfare /> }
  ]
},
{
  path: "/ActivitiesGalleryMenu",
  element: <ActivitiesGalleryMenu />,
  children: [
    // { path: "PhotoGallery", element: <PhotoGallery /> },
    // { path: "VideoGallery", element: <VideoGallery /> },
  ]
},{ path: "/Seminar", element: <Seminar /> },
    ],
  },
]);


const App = () => <RouterProvider router={router} />;

export default App;
