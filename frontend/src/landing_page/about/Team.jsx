import React from "react";

function Team() {
  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="row border-top pt-5">
        <div className="col-12 text-center">
          <h1>People</h1>
        </div>
      </div>

      {/* Team */}
      <div
        className="row align-items-center mt-5 text-muted"
        style={{ lineHeight: "1.9", fontSize: "1.1rem" }}
      >
        {/* Image */}
        <div className="col-lg-6 col-md-6 col-12 text-center mb-5">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded-circle"
            style={{ width: "250px", height: "250px", objectFit: "cover" }}
          />

          <h4 className="mt-4">Nithin Kamath</h4>
          <p>Founder & CEO</p>
        </div>

        {/* Description */}
        <div className="col-lg-6 col-md-6 col-12">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade-long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>

          <p>Playing basketball is his zen.</p>

          <p>
            Connect on{" "}
            <a href="#" className="text-decoration-none">
              Homepage
            </a>{" "}
            /{" "}
            <a href="#" className="text-decoration-none">
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="#" className="text-decoration-none">
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;