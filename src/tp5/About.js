import React from "react";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>À Propos</h1>
      <button onClick={handleBack}>Retour à l'accueil</button>
    </div>
  );
}