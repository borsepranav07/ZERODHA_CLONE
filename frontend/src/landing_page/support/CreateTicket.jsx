import React from "react";

function CreateTicket() {
  const ticketCategories = [
    {
      title: "Account Opening",
      links: [
        "Online Account Opening",
        "Offline Account Opening",
        "Company, Partnership & HUF Account",
        "NRI Account Opening",
        "Charges at Zerodha",
        "Zerodha IDFC FIRST Bank 3-in-1 Account",
        "Getting Started",
      ],
    },
    {
      title: "Your Zerodha Account",
      links: [
        "Login Credentials",
        "Profile Management",
        "Modification of Details",
        "Nomination",
        "Transfer & Conversion of Shares",
        "Account Closure",
        "KYC",
      ],
    },
    {
      title: "Kite",
      links: [
        "IPO",
        "Trading",
        "Charts & Orders",
        "Margins",
        "Portfolio",
        "Funds",
        "MarketWatch",
      ],
    },
    {
      title: "Funds",
      links: [
        "Add Funds",
        "Withdraw Funds",
        "Fund Transfer",
        "UPI Payments",
        "Bank Account",
        "Payment Issues",
        "Balance",
      ],
    },
    {
      title: "Console",
      links: [
        "Reports",
        "Tax P&L",
        "Portfolio",
        "Corporate Actions",
        "Statements",
        "Holdings",
        "Downloads",
      ],
    },
    {
      title: "Coin",
      links: [
        "Mutual Funds",
        "SIP",
        "Redeeming Funds",
        "Demat Mutual Funds",
        "Transactions",
        "Portfolio",
        "Payments",
      ],
    },
  ];

  return (
    <div className="container py-5">
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="fw-semibold">
            To create a ticket, select a relevant topic
          </h2>
        </div>
      </div>

      <div className="row">
        {ticketCategories.map((category, index) => (
          <div className="col-lg-4 col-md-6 col-12 mb-5" key={index}>
            <h4 className="mb-4">
              <i
                className="fa fa-plus-circle me-2"
                aria-hidden="true"
              ></i>
              {category.title}
            </h4>

            {category.links.map((link, i) => (
              <a
                key={i}
                href="#"
                className="d-block text-decoration-none mb-2"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;