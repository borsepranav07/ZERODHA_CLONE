import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row border-top py-5">

        <div className="col-lg-8 col-12 mb-5">

          <a href="#" className="text-decoration-none">
            <h3 className="fs-4">Brokerage Calculator</h3>
          </a>

          <ul
            className="text-muted"
            style={{ lineHeight: "2", fontSize: "15px" }}
          >
            <li>
              Call & Trade and RMS auto square-off: Additional charges of ₹50 +
              GST per order.
            </li>

            <li>
              Digital contract notes will be sent via e-mail.
            </li>

            <li>
              Physical contract notes, if required, are charged ₹20 per
              contract note plus courier charges.
            </li>

            <li>
              For NRI (non-PIS): 0.5% or ₹100 per order (whichever is lower).
            </li>

            <li>
              For NRI (PIS): 0.5% or ₹200 per order (whichever is lower).
            </li>

            <li>
              Accounts with a debit balance are charged ₹40 per executed order
              instead of ₹20.
            </li>
          </ul>

        </div>

        <div className="col-lg-4 col-12 text-center">

          <a href="#" className="text-decoration-none">
            <h3 className="fs-4">List of Charges</h3>
          </a>

        </div>

      </div>
    </div>
  );
}

export default Brokerage;