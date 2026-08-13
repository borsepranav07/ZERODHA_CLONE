import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom pb-5 mb-5">
      <div className="text-center mt-5 pt-5">
        <h1 className="display-5 fw-bold">Technology</h1>

        <h3 className="text-muted mt-4 fw-normal">
          Sleek, modern and intuitive trading platforms
        </h3>

        <p className="mt-4">
          Check out our{" "}
          <Link
            to="/pricing"
            className="text-decoration-none fw-semibold"
          >
            investment offerings{" "}
            <i
              className="fa fa-long-arrow-right"
              aria-hidden="true"
            ></i>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Hero;