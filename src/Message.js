import React, { useState } from "react";
import MessageUtilisateur from "./MessageUtilisateur";

export default function Message() {
  const [userId, setUserId] = useState(1);

  const basculerUserId = () => {
    setUserId((prevId) => (prevId === 1 ? 2 : 1));
  };

  return (
    <div>
      <button onClick={basculerUserId}>Basculer userId (1 / 2)</button>
      <MessageUtilisateur userId={userId} />
    </div>
  );
}