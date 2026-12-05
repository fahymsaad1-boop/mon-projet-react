import React, { useState } from "react";

export default function ChangeCouleur() {
  const [couleur, setCouleur] = useState("red");

  const changerCouleur = () => {
    setCouleur(couleur === "red" ? "blue" : "red");
  };

  return (
    <div
      onClick={changerCouleur}
      style={{
        width: "100px",
        height: "100px",
        backgroundColor: couleur,
        cursor: "pointer"
      }}
    />
  );
}