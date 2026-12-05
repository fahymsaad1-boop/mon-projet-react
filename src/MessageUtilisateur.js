import React, { useEffect } from "react";

export default function MessageUtilisateur({ userId }) {
  useEffect(() => {
    if (userId === 1) {
      console.log("Chargement du profil de l'Administrateur.");
    } else if (userId === 2) {
      console.log("Chargement du profil de l'Utilisateur Standard.");
    }
  }, [userId]);

  return <p>Utilisateur actif ID : {userId}</p>;
}