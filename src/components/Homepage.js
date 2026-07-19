import React from 'react';
import '../Homepage.css';

function Homepage() {
  return (
    <div>
      <header className="header">
        <div className="logo">Eco Route</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#features">Features</a>

          <button className="signin-button" onClick={() => window.location.href = '/sign-in'}>Sign In</button>


        </nav>
      </header>

      <section className="hero">

        <h1> Hello! Calculate Your Journey's Environmental Impact</h1>
        <p>Make sustainable travel with our advanced carbon footprint calculator</p>
        <div className="cta-buttons">
        <button
  className="calculate-button"
  onClick={() => window.location.href = '/calculator'}
>
  Calculate Now
</button>

        </div>
      </section>

      <section className="features" id="features">
        <h2>How We Help You Go Green</h2>
        <div className="cards">
          <div className="card">
            <img src="path/to/icon1.png" alt="Optimal Route Planning" />
            <h3>Optimal Route Planning</h3>
            <p>Find the most eco-friendly route for your journey with our advanced algorithms.</p>
          </div>
          <div className="card">
            <img src="path/to/icon2.png" alt="Carbon Footprint Calculator" />
            <h3>Carbon Footprint Calculator</h3>
            <p>Calculate and track your travel emissions with our precise measurement tools.</p>
          </div>
          <div className="card">
            <img src="path/to/icon3.png" alt="Global Impact Tracking" />
            <h3>Global Impact Tracking</h3>
            <p>See how your green choices contribute to global environmental preservation.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2024 Eco Route. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Homepage;
