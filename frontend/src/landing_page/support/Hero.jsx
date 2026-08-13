import React from "react";

function Hero() {
  return (
    <section
      className="container-fluid py-5"
      style={{ backgroundColor: "#387ed1", color: "#fff" }}
    >
      <div className="container">

        {/* Top Row */}
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-5">
          <h2 className="fw-normal">Support Portal</h2>

          <a
            href="#"
            className="text-white text-decoration-none"
          >
            Track Tickets
          </a>
        </div>

        {/* Main Content */}
        <div className="row">

          {/* Left Side */}
          <div className="col-lg-7 col-12 mb-5">

            <h3 className="fw-normal mb-4">
              Search for an answer or browse help topics to create a ticket
            </h3>

            <input
              type="text"
              className="form-control form-control-lg mb-4"
              placeholder="Eg. How do I activate F&O?"
            />

            <div className="d-flex flex-wrap gap-4">

              <a
                href="#"
                className="text-white text-decoration-none"
              >
                Track account opening
              </a>

              <a
                href="#"
                className="text-white text-decoration-none"
              >
                Track segment activation
              </a>

              <a
                href="#"
                className="text-white text-decoration-none"
              >
                Intraday margins
              </a>

              <a
                href="#"
                className="text-white text-decoration-none"
              >
                Kite user manual
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="col-lg-5 col-12">

            <h3 className="fw-normal mb-4">
              Featured
            </h3>

            <ol className="ps-3">

              <li className="mb-3">
                <a
                  href="#"
                  className="text-white text-decoration-none"
                >
                  Current Takeovers and Delisting – January 2024
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none"
                >
                  Latest Intraday Leverages – MIS & CO
                </a>
              </li>

            </ol>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;