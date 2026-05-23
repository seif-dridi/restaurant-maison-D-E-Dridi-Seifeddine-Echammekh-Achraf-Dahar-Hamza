import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiUrl } from "../backend/http";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleUser = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("userInfo"));

      // pas connecté
      if (!storedUser || !storedUser.token) {
        navigate("/login");
        return;
      }

      const res = await fetch(apiUrl + "me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${storedUser.token}`,
          Accept: "application/json",
        },
      });

      const result = await res.json();

      console.log(result);

      // token invalide
      if (!result.status) {
        localStorage.removeItem("userInfo");
        navigate("/login");
        return;
      }

      const user = result.data;

      // admin
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      }

      // client
      else if (user.role === "client") {
        navigate("/client/profile");
      }

      // autre cas
      else {
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
      navigate("/login");
    }
  };

  return (
    <div className="container-fluid p-0">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 px-lg-5 py-3">
        {/* LOGO */}
        <a href="/" className="navbar-brand p-0 d-flex align-items-center">
          <img
            src="/image1.png"
            alt="MaisonDE logo"
            className="restaurant-logo me-2"
          />

          <h1 className="text-primary m-0">
            <i className="fa fa-utensils me-2"></i>
            MaisonD&E
          </h1>
        </a>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="fa fa-bars"></span>
        </button>

        {/* NAVBAR */}
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto py-0 pe-4">
            {/* HOME */}
            <a
              href="/"
              className={`nav-item nav-link ${
                location.pathname === "/" ? "active text-warning" : "text-white"
              }`}
            >
              Home
            </a>

            {/* ABOUT */}
            <a
              href="/about"
              className={`nav-item nav-link ${
                location.pathname === "/about"
                  ? "active text-warning"
                  : "text-white"
              }`}
            >
              About
            </a>

            {/* SERVICES */}
            <a
              href="/services"
              className={`nav-item nav-link ${
                location.pathname === "/services"
                  ? "active text-warning"
                  : "text-white"
              }`}
            >
              Service
            </a>

            {/* MENU */}
            <a
              href="/menu"
              className={`nav-item nav-link ${
                location.pathname === "/menu"
                  ? "active text-warning"
                  : "text-white"
              }`}
            >
              Menu
            </a>

            {/* EXPLORE */}
            <div className="nav-item dropdown pages-dropdown">
              <a
                href="#"
                className={`nav-link ${
                  location.pathname === "/booking" ||
                  location.pathname === "/team" ||
                  location.pathname === "/testimonial"
                    ? "active text-warning"
                    : "text-white"
                }`}
              >
                Explore
              </a>

              <div className="dropdown-menu-custom">
                <a href="/booking">Booking</a>

                <a href="/team">Our Team</a>

                <a href="/testimonial">Testimonial</a>
              </div>
            </div>

            {/* CONTACT */}
            <a
              href="/contact"
              className={`nav-item nav-link ${
                location.pathname === "/contact"
                  ? "active text-warning"
                  : "text-white"
              }`}
            >
              Contact
            </a>
          </div>

          {/* BOOK BUTTON */}
          <a href="/booking" className="btn btn-primary py-2 px-4">
            Book A Table
          </a>

          {/* ACCOUNT */}
          <div className="account ms-3">
            <ul>
              <li>
                <a onClick={handleUser} style={{ cursor: "pointer" }}>
                  <i className="fa-solid fa-user"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
