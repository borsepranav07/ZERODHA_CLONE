import React from 'react';
import { Link } from 'react-router-dom';


function Hero() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-lg-10">
          <img
            src="/media/images/homeHero.png"
            alt="Hero"
            className="img-fluid mb-5"
          />

          <h1 className="display-4 fw-semibold mb-3">
            Invest in everything
          </h1>

          <p className="fs-5 text-muted mb-4">
            Online platform to invest in stocks, derivatives, mutual funds, and
            more.
          </p>

          <Link to="/signup" className="btn btn-primary px-5 py-2 fs-5">
          Signup Now
        </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;