import React from "react";
import Menu from "./Menu";

function TopBar() {
  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">22,456.35</p>
          <p className="percent down">-0.32%</p>
        </div>

        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">73,875.20</p>
          <p className="percent up">+0.21%</p>
        </div>
      </div>

      <Menu />
    </div>
  );
}

export default TopBar;