import React, { useState, useEffect } from "react";

export default function SearchInput() {
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    console.log("Valeur actuelle de searchValue :", searchValue);
  }, [searchValue]);

  return (
    <div>
      <input
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Rechercher..."
      />
    </div>
  );
}