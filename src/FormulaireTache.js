import React, { Component } from 'react';

export default class FormulaireTache extends Component {
  constructor(props) {
    super(props);
    this.state = {
      nomTache: ""
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.state.nomTache.trim() === "") return;
    this.props.ajouterTache(this.state.nomTache);
    this.setState({ nomTache: "" });
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Saisir une nouvelle tâche..." 
          value={this.state.nomTache}
          onChange={(e) => this.setState({ nomTache: e.target.value })}
          style={{ flex: 1, padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <button 
          type="submit"
          style={{ background: '#007bff', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Ajouter
        </button>
      </form>
    );
  }
}