import { useEffect, useState, useCallback } from "react";
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import Randoms from "./Randoms";

function App() {
  const [text, setText] = useState("");
  const [animate, setAnimate] = useState(false);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const generateRandomNumber = useCallback(() => {
    toast.success("Random text generated!", {
      position: "top-right",
      autoClose: 1000,
    });
    let result = "";
    for (let i = 0; i < 10; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setText(result);

    setAnimate(true);
    setTimeout(() => setAnimate(false), 500);
  }, [chars]);

  useEffect(() => {
    generateRandomNumber();

  }, [generateRandomNumber]);

  return (
    <div className="bgx">

      <Randoms text={text} animate={animate} generateRandomNumber={generateRandomNumber} />
      <ToastContainer />
    </div>
  );
}

export default App;
