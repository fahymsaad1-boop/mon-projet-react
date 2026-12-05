import React, { useEffect } from "react";

export default function PageTitle() {
  useEffect(() => {
    document.title = "Bienvenue sur mon App React";
  }, []);

  return <h2>Titre de l'onglet mis à jour au montage</h2>;
}