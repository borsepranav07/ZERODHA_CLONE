import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1>The Zerodha Universe</h1>

        <p className="text-muted mt-3">
          Extend your trading and investment experience even further with our
          partner platforms.
        </p>
      </div>

      <div className="row text-center">

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/smallcaseLogo.png"
            alt="Smallcase"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <p className="small text-muted">
            Thematic investment platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/streakLogo.png"
            alt="Streak"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <p className="small text-muted">
            Algo & strategy platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/sensibullLogo.svg"
            alt="Sensibull"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <p className="small text-muted">
            Options trading platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/zerodhaFundhouse.png"
            alt="Zerodha Fund House"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <p className="small text-muted">
            Asset management company
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/goldenpiLogo.png"
            alt="GoldenPi"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <p className="small text-muted">
            Bonds investment platform
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/dittoLogo.png"
            alt="Ditto"
            className="img-fluid mb-3"
            style={{ maxWidth: "180px" }}
          />
          <p className="small text-muted">
            Insurance made simple
          </p>
        </div>
      </div>

      <div className="text-center mt-4">
        <Link to="/signup" className="btn btn-primary px-5 py-2 fs-5">
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Universe;