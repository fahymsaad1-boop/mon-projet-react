import React, { useState } from "react";
import WindowWidthTracker from "./WindowWidthTracker";

export default function AppController() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Masquer" : "Afficher"} WindowWidthTracker
      </button>
      {isVisible && <WindowWidthTracker />}
    </div>
  );
}