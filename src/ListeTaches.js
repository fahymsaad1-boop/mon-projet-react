import React, { Component } from 'react';
import Tache from './Tache';

export default class ListeTaches extends Component {
  constructor(props) {
    super(props);
    this.state = {
      message: "Bienvenue dans votre liste de tâches"
    };
    this.timerID = null;
  }

  componentDidMount() {
    console.log("La liste des tâches est montée");
    this.timerID = setTimeout(() => {
      this.setState({ message: "" });
    }, 5000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearTimeout(this.timerID);
    }
    console.log("La liste des tâches est démontée");
  }

  render() {
    const { taches, modifierStatut, supprimerTache } = this.props;

    return (
      <div>
        {this.state.message && (
          <div style={{ background: '#e0f7fa', padding: '10px', marginBottom: '15px', borderRadius: '4px', color: '#006064' }}>
            {this.state.message}
          </div>
        )}

        {taches.length === 0 ? (
          <p>Aucune tâche disponible</p>
        ) : (
          taches.map(tache => (
            <Tache 
              key={tache.id} 
              tache={tache} 
              modifierStatut={modifierStatut} 
              supprimerTache={supprimerTache} 
            />
          ))
        )}
      </div>
    );
  }
}