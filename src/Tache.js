import React, { Component } from 'react';

export default class Tache extends Component {
  render() {
    const { tache, modifierStatut, supprimerTache } = this.props;

    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input 
            type="checkbox" 
            checked={tache.terminee} 
            onChange={() => modifierStatut(tache.id)} 
          />
          <span style={{ textDecoration: tache.terminee ? 'line-through' : 'none' }}>
            {tache.nom}
          </span>
        </div>
        <button 
          onClick={() => supprimerTache(tache.id)}
          style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Supprimer
        </button>
      </div>
    );
  }
}