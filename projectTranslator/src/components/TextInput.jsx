import React from 'react'
import '../App.css'
function textInput({ text, handleTextChange }) {
  return (
    <div>
      {/* Text input */}
      <textarea
        rows="3"
        value={text}
        onChange={handleTextChange}
        placeholder="Enter text to translate"
        className="w-full p-3 rounded-xl text-gray-800 shadow-md focus:ring-2 focus:ring-pink-400 outline-none transition-transform transform hover:scale-105"
      />
    </div>
  )
}

export default textInput