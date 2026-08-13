import React, { useState } from "react";
import { NavLink } from "react-router-dom";
function Menu() {

  const user = JSON.parse(localStorage.getItem("user"));
  const [showProfile, setShowProfile] = useState(false);

  const logout = () => {
    // Remove saved data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to Login Page
    window.location.replace("http://localhost:5173/login");
  };

  return (
    <div className="menu-container">
      <img src="/logo.png" alt="Zerodha Logo" style={{ width: "42px" }} />

      <div className="menus">
        <ul>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "menu selected" : "menu"
              }
            >
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                isActive ? "menu selected" : "menu"
              }
            >
              Orders
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/holdings"
              className={({ isActive }) =>
                isActive ? "menu selected" : "menu"
              }
            >
              Holdings
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/positions"
              className={({ isActive }) =>
                isActive ? "menu selected" : "menu"
              }
            >
              Positions
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/funds"
              className={({ isActive }) =>
                isActive ? "menu selected" : "menu"
              }
            >
              Funds
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/apps"
              className={({ isActive }) =>
                isActive ? "menu selected" : "menu"
              }
            >
              Apps
            </NavLink>
          </li>
        </ul>

        <hr />



        {/* Dropdown */}

        <div className="profile" onClick={() => setShowProfile(!showProfile)}>
<div className="avatar">
  {user?.name?.charAt(0) || "U"}
</div>

<div className="user-info">
  <p className="username">
    {user?.name || "User"}
  </p>

  <small>{user?.email || ""}</small>
</div>
        </div>

        {showProfile && (
          <div className="profile-dropdown">
            <button>👤 My Profile</button>

            <button>⚙ Settings</button>

            <button className="logout-btn" onClick={logout}>
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;
