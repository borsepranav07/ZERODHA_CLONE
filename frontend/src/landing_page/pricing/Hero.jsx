import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Heading */}
      <div className="row py-5 mt-5 border-bottom text-center">
        <div className="col-12">
          <h1>Pricing</h1>

          <h4 className="text-muted mt-3">
            Free equity investments and flat ₹20 intraday & F&O trades
          </h4>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="row text-center py-5">

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/pricingEquity.svg"
            alt="Equity Delivery"
            className="img-fluid mb-3"
          />

          <h3>Free Equity Delivery</h3>

          <p className="text-muted">
            All equity delivery investments (NSE & BSE) are absolutely free —
            ₹0 brokerage.
          </p>
        </div>

        <div className="col-lg-4 col-md-6 col-12 mb-5">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday"
            className="img-fluid mb-3"
          />

          <h3>Intraday & F&O</h3>

          <p className="text-muted">
            Flat ₹20 or 0.03% (whichever is lower) per executed order across
            equity, currency and commodity.
          </p>
        </div>

        <div className="col-lg-4 col-md-12 col-12 mb-5">
          <img
            src="media/images/pricingEquity.svg"
            alt="Mutual Funds"
            className="img-fluid mb-3"
          />

          <h3>Free Direct MF</h3>

          <p className="text-muted">
            All direct mutual fund investments are absolutely free — ₹0
            commission.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;