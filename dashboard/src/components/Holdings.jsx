import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";

function Holdings() {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:3002/allHoldings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. Cost</th>
              <th>LTP</th>
              <th>Current Value</th>
              <th>P&L</th>
              <th>Net Chg.</th>
              <th>Day Chg.</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const profit = curValue - stock.avg * stock.qty;

              const profClass = profit >= 0 ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>{profit.toFixed(2)}</td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            29,875.<span>55</span>
          </h5>
          <p>Total Investment</p>
        </div>

        <div className="col">
          <h5>
            31,428.<span>95</span>
          </h5>
          <p>Current Value</p>
        </div>

        <div className="col">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&amp;L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
}

export default Holdings;

// import React from "react";
// import { holdings } from "../data/data";
// import { VerticalGraph } from "./VerticalGraph";

// function Holdings() {
//   const labels = holdings.map((stock) => stock.name);

//   const data = {
//     labels,
//     datasets: [
//       {
//         label: "Stock Price",
//         data: holdings.map((stock) => stock.price),
//         backgroundColor: "rgba(255, 99, 132, 0.5)",
//       },
//     ],
//   };

//   return (
//     <>
//       <h3 className="title">Holdings ({holdings.length})</h3>

//       <div className="order-table">
//         <table>
//           <thead>
//             <tr>
//               <th>Instrument</th>
//               <th>Qty.</th>
//               <th>Avg. Cost</th>
//               <th>LTP</th>
//               <th>Current Value</th>
//               <th>P&amp;L</th>
//               <th>Net Chg.</th>
//               <th>Day Chg.</th>
//             </tr>
//           </thead>

//           <tbody>
//             {holdings.map((stock, index) => {
//               const currentValue = stock.price * stock.qty;
//               const investment = stock.avg * stock.qty;
//               const profit = currentValue - investment;

//               return (
//                 <tr key={index}>
//                   <td>{stock.name}</td>
//                   <td>{stock.qty}</td>
//                   <td>{stock.avg.toFixed(2)}</td>
//                   <td>{stock.price.toFixed(2)}</td>
//                   <td>{currentValue.toFixed(2)}</td>
//                   <td className={profit >= 0 ? "profit" : "loss"}>
//                     {profit.toFixed(2)}
//                   </td>
//                   <td className={profit >= 0 ? "profit" : "loss"}>
//                     {stock.net}
//                   </td>
//                   <td className={stock.isLoss ? "loss" : "profit"}>
//                     {stock.day}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       <VerticalGraph data={data} />
//     </>
//   );
// }

// export default Holdings;

// import React from "react";
// import { holdings } from "../data/data";
// import { VerticalGraph } from "./VerticalGraph";

// function Holdings() {
//   const labels = holdings.map((stock) => stock.name);

//   const data = {
//     labels,
//     datasets: [
//       {
//         label: "Stock Price",
//         data: holdings.map((stock) => stock.price),
//         backgroundColor: "rgba(65,132,243,0.5)",
//       },
//     ],
//   };

//   return (
//     <>
//       <h3 className="title">
//         Holdings ({holdings.length})
//       </h3>

//       <div className="order-table">
//         <table>
//           <thead>
//             <tr>
//               <th>Instrument</th>
//               <th>Qty</th>
//               <th>Avg</th>
//               <th>LTP</th>
//               <th>Current Value</th>
//               <th>P&L</th>
//               <th>Net</th>
//               <th>Day</th>
//             </tr>
//           </thead>

//           <tbody>
//             {holdings.map((stock, index) => {
//               const currentValue =
//                 stock.price * stock.qty;

//               const investment =
//                 stock.avg * stock.qty;

//               const profit =
//                 currentValue - investment;

//               return (
//                 <tr key={index}>
//                   <td>{stock.name}</td>

//                   <td>{stock.qty}</td>

//                   <td>{stock.avg.toFixed(2)}</td>

//                   <td>{stock.price.toFixed(2)}</td>

//                   <td>
//                     ₹{currentValue.toFixed(2)}
//                   </td>

//                   <td
//                     className={
//                       profit >= 0
//                         ? "profit"
//                         : "loss"
//                     }
//                   >
//                     ₹{profit.toFixed(2)}
//                   </td>

//                   <td
//                     className={
//                       profit >= 0
//                         ? "profit"
//                         : "loss"
//                     }
//                   >
//                     {stock.net}
//                   </td>

//                   <td
//                     className={
//                       stock.isLoss
//                         ? "loss"
//                         : "profit"
//                     }
//                   >
//                     {stock.day}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       <VerticalGraph data={data} />
//     </>
//   );
// }

// export default Holdings;
