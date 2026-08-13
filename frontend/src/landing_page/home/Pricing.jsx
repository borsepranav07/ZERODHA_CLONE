import React from "react";

function Pricing() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Section */}
        <div className="col-lg-4 mb-4">
          <h1 className="fs-2 mb-3">Unbeatable pricing</h1>

          <p className="text-muted">
            We pioneered the concept of discount broking and price
            transparency in India. Flat fees and no hidden charges.
          </p>

          <a href="#" className="text-decoration-none">
            See Pricing
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>
        </div>

        {/* Spacer */}
        <div className="col-lg-2"></div>

        {/* Pricing Cards */}
        <div className="col-lg-6">
          <div className="row text-center">

            <div className="col-md-6 border p-4">
              <h1>₹0</h1>

              <p className="text-muted">
                Free equity delivery and
                <br />
                direct mutual funds
              </p>
            </div>

            <div className="col-md-6 border p-4">
              <h1>₹20</h1>

              <p className="text-muted">
                Intraday and F&O
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;