import React, { Component } from "react";

export default class CompteurSimple extends Component {
  constructor(props) {
    super(props);
    this.state = {
      compteur: 0,
      message: "Bienvenue dans CompteurSimple !"
    };
    console.log("1. Constructeur appelé");
  }
  componentDidMount() {
    console.log("3. Composant monté (componentDidMount appelé)");

    setTimeout(() => {
      this.setState({ message: "Le composant est prêt!" });
      console.log("Message mis à jour après 5 secondes");
    }, 5000);
  }
  incrementer = () => {
    this.setState((prevState) => ({
      compteur: prevState.compteur + 1
    }));
  };

  componentDidUpdate(prevProps, prevState) {
    if (prevState.compteur !== this.state.compteur) {
      console.log(
        `Ancienne valeur : ${prevState.compteur} -> Nouvelle valeur : ${this.state.compteur}`
      );
    }

    if (this.state.compteur === 5 && prevState.compteur !== 5) {
      console.log("Compteur atteint 5, changement de style !");
    }
  }

  render() {
    const couleurTexte = this.state.compteur >= 5 ? "red" : "black";

    return (
      <div>
        <h2>{this.state.message}</h2>
        <p style={{ color: couleurTexte }}>Compteur : {this.state.compteur}</p>
        <button onClick={this.incrementer}>Incrémenter</button>
      </div>
    );
  }
}