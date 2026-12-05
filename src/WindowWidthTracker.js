import React, { useState, useEffect } from "react";

export default function WindowWidthTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      console.log('Nettoyage : Écouteur "resize" retiré !');
    };
  }, []);

  return <h1>Largeur : {width} px</h1>;
}