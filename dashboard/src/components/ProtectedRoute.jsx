import React, { useEffect, useState } from "react";
import axios from "axios";

function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "http://localhost:5173/login";
        return;
      }

      try {
        await axios.get(
          "http://localhost:3002/auth/verify",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAuthorized(true);
      } catch (err) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href =
          "http://localhost:5173/login";
      }

      setLoading(false);
    };

    verifyUser();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return authorized ? children : null;
}

export default ProtectedRoute;