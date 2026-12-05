import React, { Component } from 'react';

class ColorZone extends Component {
  constructor(props) {
    super(props);
   
    this.state = {
      backgroundColor: 'gray'
    };

    
    this.handleMouseEnter = this.handleMouseEnter.bind(this);
    this.handleMouseLeave = this.handleMouseLeave.bind(this);
  }

  
  handleMouseEnter() {
    this.setState({
      backgroundColor: 'blue'
    });
  }

  
  handleMouseLeave() {
    this.setState({
      backgroundColor: 'gray'
    });
  }

  render() {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
       
        <div
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
          style={{
            width: '100px',
            height: '100px',
            backgroundColor: this.state.backgroundColor,
            cursor: 'pointer',
            transition: 'background-color 0.3s ease'
          }}
        />
      </div>
    );
  }
}

export default ColorZone;