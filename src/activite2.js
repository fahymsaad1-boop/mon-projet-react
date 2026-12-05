import React, { Component } from 'react';

class BoutonAlerte extends Component {
  constructor(props) {
    super(props);
   
    this.handleClick = this.handleClick.bind(this);
  }
  handleClick() {
    console.log("Bouton cliqué !");
  }
  render() {
    return (
      <div >
        <button onClick={this.handleClick}>
          Affichez dans la console
        </button>
      </div>
    );
  }
}

export default BoutonAlerte;