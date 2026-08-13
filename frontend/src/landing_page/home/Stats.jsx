import React from "react";

function Stats() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Left Section */}
        <div className="col-lg-6 mb-5">
          <h1 className="mb-5">Trust with confidence</h1>

          <h3 className="fs-4">Customer-first always</h3>
          <p className="text-muted">
            That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores
            worth of equity investments.
          </p>

          <h3 className="fs-4">No spam or gimmicks</h3>
          <p className="text-muted">
            No gimmicks, spam, gamification, or annoying push notifications.
            High-quality apps that you use at your pace.
          </p>

          <h3 className="fs-4">The Zerodha universe</h3>
          <p className="text-muted">
            Not just an app, but a complete ecosystem of more than 30 fintech
            startups.
          </p>

          <h3 className="fs-4">Do better with money</h3>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we actively help you
            manage your money better.
          </p>
        </div>

        {/* Right Section */}
        <div className="col-lg-6 text-center">
          <img
            src="media/images/ecosystem.png"
            alt="Zerodha Ecosystem"
            className="img-fluid mb-4"
          />

          <a
            href="#"
            className="me-5 text-decoration-none"
          >
            Explore our products
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>

          <a
            href="#"
            className="text-decoration-none"
          >
            Try Kite demo
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>
        </div>

      </div>
    </div>
  );
}

export default Stats;