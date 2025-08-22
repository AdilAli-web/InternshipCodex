import React from 'react'
import './App.css'
function Randoms({ text, generateRandomNumber, animate }) {
  return (
    <div>
      <div className="flex items-center justify-center h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient-x">
        {/* card */}
        <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all duration-500 hover:scale-105 hover:shadow-3xl">
          <h1 className="text-3xl font-extrabold mb-6 bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
            🎲 Random String Generator
          </h1>
          <button
            onClick={generateRandomNumber}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow-md hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-110 active:scale-95"
          >
            Generate Random String
          </button>
          {text && (
            <p
              className={`mt-6 text-2xl font-mono bg-gray-100 p-4 rounded-lg shadow-inner border border-gray-200 transition-all duration-500 ${animate ? "animate-bounce" : "opacity-100"
                }`}
            >
              {text}
            </p>

          )}


        </div>
      </div>
    </div>
  )
}

export default Randoms