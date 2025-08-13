import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CommitteesAndMembers from './Commitees.jsx'
// import MemberCard from './IQAC.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <CommitteesAndMembers/>
  </StrictMode>,
)
