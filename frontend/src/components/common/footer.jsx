import React from "react";

function footer() {
  return (
    <footer className="container-fluid bg-dark text-light pt-5">
      <div className="container py-5">
        <div className="row gy-5 gx-lg-5">
          <div className="col-lg-3 col-md-6">
            <h4 className="section-title text-start text-warning fw-normal mb-4">
              Maison D&E
            </h4>

            <div className="footer-links d-flex flex-column align-items-start gap-2 m-0 p-0">
              <a href="/about" className="btn btn-link text-light">
                About Us
              </a>
              <a href="/contact" className="btn btn-link text-light">
                Contact Us
              </a>
              <a href="/booking" className="btn btn-link text-light">
                Reservation
              </a>
              <a href="/menu" className="btn btn-link text-light">
                Menu
              </a>
              <a href="/services" className="btn btn-link text-light">
                Service
              </a>
            </div>
          </div>
          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h4 className="section-title text-start text-warning fw-normal mb-4">
              Contact
            </h4>

            <p className="mb-2">
              <i className="fa fa-map-marker-alt me-2"></i>
              Bizerte Corniche, 7000 Bizerte, Tunisia
            </p>

            <p className="mb-2">
              <i className="fa fa-phone-alt me-2"></i>
              +21629000001
            </p>

            <p className="mb-2">
              <i className="fa fa-envelope me-2"></i>
              contact@maisond&e.com
            </p>

            <div className="d-flex pt-2">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="btn btn-outline-light btn-sm me-2"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="btn btn-outline-light btn-sm me-2"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="btn btn-outline-light btn-sm me-2"
              >
                <i className="fab fa-youtube"></i>
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="btn btn-outline-light btn-sm me-2"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Opening */}
          <div className="col-lg-3 col-md-6">
            <h4 className="section-title text-start text-warning fw-normal mb-4">
              Opening
            </h4>

            <h5 className="text-light fw-normal">Monday - Saturday</h5>
            <p>9AM - 11:59PM</p>

            <h5 className="text-light fw-normal">Sunday</h5>
            <p>8AM - 11PM</p>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h4 className="section-title text-start text-warning fw-normal mb-4">
              Newsletter
            </h4>

            <p>Sign up for updates</p>

            <div className="position-relative">
              <input
                className="form-control border-primary w-100 py-3 ps-4 pe-5"
                type="email"
                placeholder="Your email"
              />

              <button className="btn btn-warning py-2 position-absolute top-0 end-0 mt-2 me-2">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container text-center py-3 border-top border-secondary">
        <p className="mb-0">&copy;Maison B&E — All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default footer;
