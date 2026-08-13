import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div className="text-center">
        <h1
          className="display-1 fw-bold text-primary"
          style={{ fontSize: "6rem" }}
        >
          404
        </h1>

        <h2 className="mb-3">Page Not Found</h2>

        <p className="text-muted mb-4">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link to="/" className="btn btn-primary px-4">
          Go to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
