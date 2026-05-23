import React, { useState, useEffect } from "react";
import Header from "../common/Header.jsx";
import "/src/assets/css/about.css";
import BackToTop from "../common/BackToTop";
import Footer from "/src/components/common/footer";

function About() {
  /*COUNTER STATE*/
  const [years, setYears] = useState(0);
  const [chefs, setChefs] = useState(0);

  /*ANIMATION COUNTERS*/
  useEffect(() => {
    const interval1 = setInterval(() => {
      setYears((prev) => {
        if (prev < 15) {
          return prev + 1;
        }

        clearInterval(interval1);
        return 15;
      });
    }, 250);

    const interval2 = setInterval(() => {
      setChefs((prev) => {
        if (prev < 50) {
          return prev + 1;
        }

        clearInterval(interval2);
        return 50;
      });
    }, 80);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, []);

  return (
    <>
      {/*HEADER*/}
      <Header />

      {/*HERO SECTION*/}
      <div className="container-fluid hero-header bg-dark text-white">
        <div className="container py-5">
          <div className="row min-vh-100 align-items-center">
            <div className="container text-center">
              <h1 className="display-2 fw-bold mb-4">About Us</h1>

              <div className="d-flex justify-content-center gap-3 text-uppercase fw-semibold">
                <span className="text-warning">Home</span>
                <span>/</span>
                <span className="text-white">About</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*ABOUT SECTION*/}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            {/* -------- IMAGES GRID -------- */}
            <div className="col-lg-6">
              <div className="row g-3">
                <div className="col-6 d-flex justify-content-center align-items-center">
                  <img
                    className="img-fluid rounded w-100"
                    src="/image6.png"
                    alt="img6"
                  />
                </div>

                <div className="col-6 d-flex justify-content-center align-items-center">
                  <img
                    className="img-fluid rounded w-75"
                    src="/image4.png"
                    alt="img4"
                  />
                </div>

                <div className="col-6 d-flex justify-content-center align-items-center">
                  <img
                    className="img-fluid rounded w-75"
                    src="/image5.png"
                    alt="img5"
                  />
                </div>

                <div className="col-6 d-flex justify-content-center align-items-center">
                  <img
                    className="img-fluid rounded w-100"
                    src="/image3.png"
                    alt="img3"
                  />
                </div>
              </div>
            </div>

            {/* -------- TEXT CONTENT -------- */}
            <div className="col-lg-6">
              <h5 className="section-title ff-secondary text-start text-primary fw-normal">
                About Us
              </h5>

              <h1 className="mb-4">
                Welcome To <i className="fa fa-utensils text-primary me-2"></i>{" "}
                Maison D&E
              </h1>

              <p className="mb-4">
                MaisonDE is a modern restaurant dedicated to offering a unique
                dining experience.
              </p>

              <p className="mb-4">
                Our passion for food and hospitality drives everything we do.
              </p>

              {/* -------- COUNTERS -------- */}
              <div className="row g-4 mb-4">
                <div className="col-sm-6">
                  <div className="d-flex align-items-center border-start border-5 border-primary px-3">
                    <h1 className="flex-shrink-0 display-5 text-primary mb-0">
                      {years}
                    </h1>
                    <div className="ps-4">
                      <p className="mb-0">Years Of</p>
                      <h6 className="text-uppercase mb-0">Experience</h6>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <div className="d-flex align-items-center border-start border-5 border-primary px-3">
                    <h1 className="flex-shrink-0 display-5 text-primary mb-0">
                      {chefs}
                    </h1>
                    <div className="ps-4">
                      <p className="mb-0">Popular</p>
                      <h6 className="text-uppercase mb-0">Master Chefs</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*WHY CHOOSE US SECTION*/}
        <div className="container-xxl py-5">
          <div className="container">
            {/* -------- TITLE -------- */}
            <div className="text-center mb-5">
              <h5 className="section-title ff-secondary text-primary fw-normal">
                Why Choose Us
              </h5>
              <h1 className="mb-3">What Makes Us Special</h1>
              <p className="text-muted">
                We focus on quality, taste, and unforgettable dining experience.
              </p>
            </div>

            {/* -------- FEATURES CARDS -------- */}
            <div className="row g-4">
              <div className="col-lg-3 col-md-6">
                <div className="service-item bg-white text-dark text-center p-4 rounded">
                  <i className="fa fa-leaf fa-2x icon-orange mb-3"></i>
                  <h5>Fresh Ingredients</h5>
                  <p className="mb-0">
                    We use only high-quality fresh products daily.
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="service-item bg-white text-dark text-center p-4 rounded">
                  <i className="fa fa-utensils fa-2x icon-orange mb-3"></i>
                  <h5>Expert Chefs</h5>
                  <p className="mb-0">
                    Our chefs are highly trained professionals.
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="service-item bg-white text-dark text-center p-4 rounded">
                  <i className="fa fa-clock fa-2x icon-orange mb-3"></i>
                  <h5>Fast Service</h5>
                  <p className="mb-0">
                    We serve your meals quickly without delay.
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="service-item bg-white text-dark text-center p-4 rounded">
                  <i className="fa fa-heart fa-2x icon-orange mb-3"></i>
                  <h5>Made with Love</h5>
                  <p className="mb-0">
                    Every dish is prepared with passion and care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
      <Footer />
    </>
  );
}

export default About;
