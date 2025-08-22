import React from 'react'
import '../App.css'

function Second({ targetLang, handleTargetChange }) {
  return (

    <select
      value={targetLang}
      onChange={handleTargetChange}
      className="p-2 rounded-lg text-gray-800 font-semibold shadow hover:scale-105 transition-transform"
    >
      <option value="ur">Urdu</option>
      <option value="en">English</option>
      <option value="fr">French</option>
      <option value="es">Spanish</option>
      <option value="de">German</option>
      <option value="hi">Hindi</option>
      <option value="tr">Turkish</option>
      <option value="ar">Arabic</option>
    </select>


  )
}

export default Second