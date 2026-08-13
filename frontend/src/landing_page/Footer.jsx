import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="border-top mt-5"
      style={{ backgroundColor: "#fafafa" }}
    >
      <div className="container py-5">
        <div className="row">
          {/* Logo Section */}
          <div className="col-lg-3 col-md-6 mb-4">
            <Link to="/">
              <img
                src="media/images/logo.svg"
                alt="Zerodha Logo"
                style={{ width: "150px" }}
                className="mb-3"
              />
            </Link>

            <p className="text-muted small">
              &copy; 2010 - {new Date().getFullYear()}, Not Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="mb-3">Company</h5>

            <Link
              to="/about"
              className="d-block text-decoration-none text-muted mb-2"
            >
              About
            </Link>

            <Link
              to="/products"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Products
            </Link>

            <Link
              to="/pricing"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Pricing
            </Link>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Referral Programme
            </a>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Careers
            </a>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Zerodha.tech
            </a>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Press & Media
            </a>

            <a href="#" className="d-block text-decoration-none text-muted">
              Zerodha Cares (CSR)
            </a>
          </div>

          {/* Support */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="mb-3">Support</h5>

            <Link
              to="/support"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Contact
            </Link>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Support Portal
            </a>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Z-Connect Blog
            </a>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              List of Charges
            </a>

            <a href="#" className="d-block text-decoration-none text-muted">
              Downloads & Resources
            </a>
          </div>

          {/* Account */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="mb-3">Account</h5>

            <Link
              to="/signup"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Open an Account
            </Link>

            <a
              href="#"
              className="d-block text-decoration-none text-muted mb-2"
            >
              Fund Transfer
            </a>

            <a href="#" className="d-block text-decoration-none text-muted">
              60 Day Challenge
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-5 text-muted small">
          <p>
            Zerodha Broking Ltd.: Member of NSE &amp; BSE – SEBI Registration
            No.: INZ000031633. CDSL: Depository services through Zerodha
            Securities Pvt. Ltd. – SEBI Registration No.: IN-DP-100-2015.
            Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 –
            SEBI Registration No.: INZ000038238.
          </p>

          <p>
            Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross,
            Dollars Colony, Opp. Clarence Public School, J.P. Nagar 4th Phase,
            Bengaluru - 560078, Karnataka, India.
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on the
            SCORES portal. Mandatory details for filing complaints include Name,
            PAN, Address, Mobile Number, and Email ID.
          </p>

          <p>
            Investments in securities market are subject to market risks. Read
            all the related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorized transactions in your account. Update your
            mobile number and email ID with your stock broker. Receive
            information of your transactions directly from the Exchange on your
            mobile/email at the end of the day.
          </p>

          <p>
            KYC is a one-time exercise while dealing in securities markets. Once
            KYC is completed through a SEBI registered intermediary, you need
            not undergo the same process again.
          </p>

          <p>
            As a business, we do not provide stock tips and have not authorized
            anyone to trade on behalf of others. If you find anyone claiming to
            represent Zerodha and offering such services, please contact the
            official support team.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;