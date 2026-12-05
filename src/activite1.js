import React, { Component } from 'react';

class Compteur extends Component {
  constructor(props) {
    super(props);
    this.state = {
      valeur: 0
    };
    this.handleIncrement = this.handleIncrement.bind(this);
    this.handleReset = this.handleReset.bind(this);
  }
  handleIncrement() {
    this.setState((prevState) => ({
      valeur: prevState.valeur + 1
    }));
  }
  handleReset() {
    this.setState({
      valeur: 0
    });
  }

  render() {
    return (
      <div >
       
        <h2>Valeur du compteur : {this.state.valeur}</h2>

       
        <button onClick={this.handleIncrement} style={{ marginRight: '10px' }}>
          Incrémenter
        </button>

       
        <button onClick={this.handleReset}>
          Réinitialiser
        </button>
      </div>
    );
  }
}

export default Compteur;