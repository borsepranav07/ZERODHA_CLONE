import React from "react";

function Orders() {
  return (
    <div className="orders">
      <h3 className="title">Orders</h3>

      <div className="no-orders">
        <h2>No Orders Yet</h2>

        <p>You haven't placed any orders today.</p>

        <button className="btn btn-blue">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Orders;