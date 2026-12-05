import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', padding: '12px' }}>
        <Link to="/">Accueil</Link>
        <Link to="/About">À Propos</Link>
        <Link to="/Articles">Articles</Link>
      </div>
    </nav>
  );
}

export default NavBar;