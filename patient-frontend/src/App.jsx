import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "./pages/Home/Home"
import Profile from './pages/Profile/Profile'
import Appointment from './pages/Appointment/Appointment'
import Navbar from "./components/Navbar/Navbar"

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/profile' element={<Profile />} />
      <Route path="/appointments" element={<Appointment />} />
    </Routes>
    </>
  ) 
}

export default App