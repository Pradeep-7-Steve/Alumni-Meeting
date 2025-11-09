import React from 'react';
import './App.css';
import collegeImage from './img/ceg2.jpg';
import cegLogo from './img/cegLogo.png';

function App() {
  return (
    <div className="container">
      <div className="content">
        <div className="header-section">
          <img src={cegLogo} alt="CEG Logo" className="logo" />
          <h1 className="coming-soon">Coming soon ...</h1>
        </div>

        <p className="subtitle">
          Anticipate the Unveiling: Something Remarkable is on the Horizon!
        </p>

        <div className="main-content">
          <div className="image-container">
            <img
              src={collegeImage}
              alt="College of Engineering Guindy"
              className="main-image"
            />
          </div>

          <div className="college-info">
            <h2 className="college-name">College of Engineering, Guindy</h2>
            <p className="batch-info">Batch: 2005-2009</p>
          </div>
        </div>

        <div className="anniversary-section">
          <h2 className="remember-text">Remember Aug 17, 2005?</h2>
          <p className="years-text">
            Yes 20 years already! <span className="emoji">😍</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
