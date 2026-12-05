import React, { useState, useEffect } from "react";

export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timerId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [isRunning]);

  return (
    <div>
      <h2>Temps écoulé : {seconds} s</h2>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Arrêter" : "Reprendre"}
      </button>
    </div>
  );
}