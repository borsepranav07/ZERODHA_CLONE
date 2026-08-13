import React, { useContext, useState } from "react";

import {
  Tooltip,
  Grow,
} from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnutChart";
import GeneralContext from "./GeneralContext";

function WatchList() {
  const labels = watchlist.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "#36A2EB",
          "#FF6384",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8BC34A",
          "#607D8B",
          "#E91E63",
        ],
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          className="search"
          type="text"
          placeholder="Search eg: INFY, TCS..."
        />

        <span className="counts">
          {watchlist.length} / 50
        </span>
      </div>

      <ul className="list">
        {watchlist.map((stock) => (
          <WatchListItem
            key={stock.name}
            stock={stock}
          />
        ))}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
}

export default WatchList;

function WatchListItem({ stock }) {
  const [showActions, setShowActions] = useState(false);

  const { openBuyWindow } = useContext(GeneralContext);

  return (
    <li
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>
          {stock.name}
        </p>

        <div className="itemInfo">
          <span className="percent">
            {stock.percent}
          </span>

          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}

          <span className="price">
            ₹{stock.price}
          </span>
        </div>
      </div>

      {showActions && (
        <WatchListActions stock={stock} />
      )}
    </li>
  );
}

function WatchListActions({ stock }) {
  const { openBuyWindow } = useContext(GeneralContext);

  return (
    <span className="actions">
      <Tooltip
        title="Buy"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button
          className="buy"
          onClick={() => openBuyWindow(stock.name)}
        >
          Buy
        </button>
      </Tooltip>

      <Tooltip
        title="Sell"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="sell">
          Sell
        </button>
      </Tooltip>

      <Tooltip
        title="Analytics"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="action">
          <BarChartOutlined className="icon" />
        </button>
      </Tooltip>

      <Tooltip
        title="More"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="action">
          <MoreHoriz className="icon" />
        </button>
      </Tooltip>
    </span>
  );
}