import React from "react";
import useToggle from "./useToggle";

export default function TogglePanel() {
  const { isOpen, toggle } = useToggle(false);

  return (
    <div>
      <button onClick={toggle}>Afficher / Cacher</button>
      {isOpen && <p>Le panneau est ouvert</p>}
    </div>
  );
}