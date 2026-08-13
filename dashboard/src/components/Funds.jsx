import React from "react";

function Funds() {
  return (
    <>
      <div className="funds">
        <p>Instant zero-cost fund transfer with UPI</p>

        <button className="btn btn-green">
          Add Funds
        </button>

        <button className="btn btn-blue">
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available Margin</p>
              <p className="imp colored">₹4043.10</p>
            </div>

            <div className="data">
              <p>Used Margin</p>
              <p className="imp">₹3757.30</p>
            </div>

            <div className="data">
              <p>Available Cash</p>
              <p className="imp">₹4043.10</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account.</p>

            <button className="btn btn-blue">
              Open Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Funds;