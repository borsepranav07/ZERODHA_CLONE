import React from "react";
import { positions } from "../data/data";

function Positions() {
  return (
    <>
      <h3 className="title">
        Positions ({positions.length})
      </h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Day</th>
            </tr>
          </thead>

          <tbody>
            {positions.map((stock, index) => {
              const currentValue = stock.price * stock.qty;
              const investment = stock.avg * stock.qty;
              const profit = currentValue - investment;

              return (
                <tr key={index}>
                  <td>{stock.product}</td>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>

                  <td
                    className={
                      profit >= 0 ? "profit" : "loss"
                    }
                  >
                    ₹{profit.toFixed(2)}
                  </td>

                  <td
                    className={
                      stock.isLoss ? "loss" : "profit"
                    }
                  >
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Positions;