import React, { useState } from "react";

export default function ToggleTexte() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Masquer" : "Afficher"}
      </button>
      {isVisible && <p>Voici le texte secret affiché avec useState !</p>}
    </div>
  );
}