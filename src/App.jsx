import React from 'react'
import './App.css'
import LandingPage from './store/pages/LandingPage'
import {Routes,Route} from 'react-router-dom'
import Mobilepage from './store/pages/Mobilepage.jsx'
import MobileidPage from './store/pages/MobileidPage.jsx'
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/mobiles" element={<Mobilepage />} />
        <Route path="/mobiles/:id" element={<MobileidPage />} />
      </Routes>
    </div>
  )
}

export default App
