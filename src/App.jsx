import React from 'react'
import Home from './FrontEnd/pages/Home.jsx'
import { Routes, Route } from 'react-router-dom'
import Signup from './FrontEnd/pages/Signup.jsx'
import Login from './FrontEnd/pages/Login.jsx'
import Profile from './FrontEnd/pages/Profile.jsx'

const App = () => {
  return (
    <div>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
    </div>
  )
}

export default App