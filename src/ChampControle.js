import React, { useState } from "react";

export default function ChampControle() {
  const [texte, setTexte] = useState("");

  const handleChange = (event) => {
    setTexte(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        value={texte}
        onChange={handleChange}
        placeholder="Tapez ici..."
      />
      <p>Texte saisi : {texte}</p>
    </div>
  );
}