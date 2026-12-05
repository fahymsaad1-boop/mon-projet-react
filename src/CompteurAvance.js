import React, { useState } from "react";

export default function CompteurAvance() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);
  const handleReset = () => setCount(0);

  return (
    <div>
      <h2>Compteur : {count}</h2>
      <button onClick={handleIncrement}>Incrémenter</button>
      <button onClick={handleDecrement}>Décrémenter</button>
      <button onClick={handleReset}>Réinitialiser</button>
    </div>
  );
}