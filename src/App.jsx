import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Main pages
import Home from "./pages/Home";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetails from "./pages/PropertyDetails";
import AboutPage from "./pages/AboutPage";
import AgentsPage from "./pages/AgentsPage";
import ContactPage from "./pages/ContactPage";

// Authentication pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#10233a]">

      {/* Navbar */}
      <header className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </header>

      {/* Pages */}
      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Properties */}
        <Route
          path="/properties"
          element={<PropertiesPage />}
        />

        {/* Property Details */}
        <Route
          path="/properties/:id"
          element={<PropertyDetails />}
        />

        {/* About */}
        <Route
          path="/about"
          element={<AboutPage />}
        />

        {/* Agents */}
        <Route
          path="/agents"
          element={<AgentsPage />}
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={<ContactPage />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      {/* Footer */}
      <Footer />

      {/* Back To Top Button */}
      <ScrollToTop />

    </div>
  );
}