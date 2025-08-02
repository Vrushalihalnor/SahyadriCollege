import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './AboutContent.jsx'
import Inspiration from './Inspiration.jsx'
import Campus from './Campus.jsx'
import DocumentsPage from './DocumentsPage.jsx'
import  ResearchProjects  from './Research.jsx'
import ExaminationProfile from './about-examination.jsx'




createRoot(document.getElementById('root')).render(
  <StrictMode> 

    <ExaminationProfile/>
   
  <App />  
    <Campus />
    < Inspiration/>
        <ResearchProjects/> 
           <DocumentsPage />
  </StrictMode>,
)
