import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
const params = new URLSearchParams(window.location.search);

const token = params.get("token");
const user = params.get("user");

if (token) {
  localStorage.setItem("token", token);
}

if (user) {
  localStorage.setItem(
    "user",
    decodeURIComponent(user)
  );
}

if (token || user) {
  window.history.replaceState({}, "", "/");
}
import Home from "./components/Home";
import ProtectedRoute from "./components/ProtectedRoute";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>

      <ProtectedRoute>
        <Home />
      </ProtectedRoute>

    </BrowserRouter>
  </React.StrictMode>
);