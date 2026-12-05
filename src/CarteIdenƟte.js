import React from 'react';


class CarteIdenƟte extends React.Component{
    render(){
        return (
            <div>
             <p>{this.props.nom}</p>  
              <p>{this.props.age}</p>  
               <p>{this.props.statut}</p>   
            </div>

        );
    }

}
export default CarteIdenƟte;