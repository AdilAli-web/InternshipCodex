import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { useState, useEffect } from 'react'
  ;
import Home from './Components/Home'
import About from './Components/About'
import Navbar from './Components/Navbar'
import Contact from './Components/Contact'
import Services from './Components/Services'
import Login from './Components/Login'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
        <h1 className="text-5xl font-bold text-white animate-pulse">
          MyWebsite
        </h1>
      </div>
    );
  }
  return (

    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar />
      <div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Services" element={<Services />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
          <Route path="/Login" element={<Login />} />

        </Routes>

      </div>


    </div>
  )
}

export default App