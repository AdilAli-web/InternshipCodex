import React from 'react'
import '../App.css'
function WelcomeApp({ showPopup }) {


  return (
    <div>
      {showPopup && (
        <div className="fixed top-5 right-5 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg animate-slide-in">
          👋 Welcome to Translator App!
        </div>
      )}
    </div>
  );
}

export default WelcomeApp