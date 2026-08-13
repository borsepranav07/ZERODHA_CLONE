import React from "react";

function Education() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Section */}
        <div className="col-lg-6 text-center mb-5 mb-lg-0">
          <img
            src="media/images/education.svg"
            alt="Market Education"
            className="img-fluid"
          />
        </div>

        {/* Right Section */}
        <div className="col-lg-6">
          <h1 className="fs-2 mb-4">
            Free and open market education
          </h1>

          <p className="text-muted">
            Varsity, the largest online stock market education book in the
            world, covering everything from the basics to advanced trading.
          </p>

          <a href="#" className="text-decoration-none">
            Varsity
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>

          <p className="text-muted mt-5">
            TradingQ&A, the most active trading and investment community in
            India for all your market-related queries.
          </p>

          <a href="#" className="text-decoration-none">
            TradingQ&A
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>
        </div>

      </div>
    </div>
  );
}

export default Education;