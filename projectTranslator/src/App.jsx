import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
import "./App.css";
import WelcomeApp from "./components/WelcomeApp";
import Translator from "./components/Translator";
import TextInput from './components/TextInput'
import First from "./components/First";
import Second from "./components/Second";
function App() {
  const [text, setText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ur");
  const [result, setResult] = useState("");
  const [showPopup, setShowPopup] = useState(true)


  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  // setIsLoading(succes);

  function handleTextChange(e) {
    setText(e.target.value);
  }

  function handleSourceChange(e) {
    setSourceLang(e.target.value);
  }

  function handleTargetChange(e) {
    setTargetLang(e.target.value);
  }

  // 🔄 Swap languages
  function swapLanguages() {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setResult("");
  }

  async function fetchData() {
    if (!text || !sourceLang || !targetLang) {
      setResult("⚠️ Please enter text and select both languages.");
      return;
    }

    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          text
        )}&langpair=${sourceLang}|${targetLang}`
      );
      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      setResult(`✅ ${data.responseData.translatedText}`);
      toast.success("Translation successful!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } catch (error) {
      setResult("❌ Error fetching translation. Please try again.", error);
    }

    setText("");
    setSourceLang("en");
    setTargetLang("ur");
    document.querySelector("textarea").focus();
  }

  return (

    <div className=" min-h-screen rounded-3xl  flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 p-6">
      {/* welcome app pop up when website loads */}
      <WelcomeApp showPopup={showPopup} />

      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-10 w-full max-w-lg text-center animate-fade-in">
        {/* App NAME: */}
        <Translator />

        {/* textarea */}

        <TextInput text={text} handleTextChange={handleTextChange} />

        {/* Language selectors + Swap */}
        <div className="flex items-center justify-center my-6 space-x-4 animate-slide-up">
          <First sourceLang={sourceLang} handleSourceChange={handleSourceChange} />
          <button
            onClick={swapLanguages}
            className="px-4 py-2 bg-yellow-400 text-gray-900 font-bold rounded-lg shadow hover:bg-yellow-300 transition-all transform hover:scale-110"
          >
            🔄
          </button>
          {/* second value */}
          <Second targetLang={targetLang} handleTargetChange={handleTargetChange} />
        </div>

        {/* Translate button */}
        <button
          onClick={fetchData}
          className="px-6 py-2 bg-pink-500 rounded-lg font-semibold shadow-lg hover:bg-pink-400 transition-all transform hover:scale-110 animate-bounce text-white"
        >
          Translate
        </button>

        {/* Output */}
        {/* {the result here showing :} */}
        {result && (
          <div className="mt-6 p-4 bg-white rounded-xl shadow-lg text-gray-800 font-semibold animate-fade-in-up">
            {result}
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;
