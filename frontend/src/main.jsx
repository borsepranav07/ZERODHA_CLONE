import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";

// Landing Pages
import Navbar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";
import HomePage from "./landing_page/home/HomePage";
import AboutPage from "./landing_page/about/AboutPage";
import ProductsPage from "./landing_page/products/ProductsPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import OpenAccount from "./landing_page/OpenAccount";
import SupportPage from "./landing_page/support/SupportPage";
import NotFound from "./landing_page/NotFound";

// Authentication
import Login from "./auth/Login";
import Signup from "./auth/Signup";



const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>

        <Navbar />

        <Routes>

          {/* Landing Pages */}

          <Route path="/" element={<HomePage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/products" element={<ProductsPage />} />

          <Route path="/pricing" element={<PricingPage />} />

          <Route path="/open-account" element={<OpenAccount />} />

          <Route path="/support" element={<SupportPage />} />

          {/* Authentication */}

          <Route path="/login" element={<Login />} />

          <Route path="/signup" element={<Signup />} />



          {/* 404 */}

          <Route path="*" element={<NotFound />} />

        </Routes>

        <Footer />

      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);