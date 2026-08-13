import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
      <div className="container">
        {/* Logo */}
        <NavLink className="navbar-brand" to="/">
          <img
            src="media/images/logo.svg"
            alt="Zerodha Logo"
            style={{ width: "130px" }}
          />
        </NavLink>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item mx-lg-2">
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  isActive ? "nav-link active fw-semibold text-primary" : "nav-link"
                }
              >
                Signup
              </NavLink>
            </li>

            <li className="nav-item mx-lg-2">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-link active fw-semibold text-primary" : "nav-link"
                }
              >
                About
              </NavLink>
            </li>

            <li className="nav-item mx-lg-2">
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive ? "nav-link active fw-semibold text-primary" : "nav-link"
                }
              >
                Products
              </NavLink>
            </li>

            <li className="nav-item mx-lg-2">
              <NavLink
                to="/pricing"
                className={({ isActive }) =>
                  isActive ? "nav-link active fw-semibold text-primary" : "nav-link"
                }
              >
                Pricing
              </NavLink>
            </li>

            <li className="nav-item mx-lg-2">
              <NavLink
                to="/support"
                className={({ isActive }) =>
                  isActive ? "nav-link active fw-semibold text-primary" : "nav-link"
                }
              >
                Support
              </NavLink>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;