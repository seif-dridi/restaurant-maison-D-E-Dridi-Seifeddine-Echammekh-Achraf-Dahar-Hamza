import React from "react";
import Header from "../common/Header.jsx";
import BackToTop from "../common/BackToTop";
import Footer from "/src/components/common/footer";

function Services() {
  return (
    <>
      {/*HEADER*/}
      <Header />

      {/*HERO SECTION*/}
      <div className="container-fluid hero-header bg-dark text-white">
        <div className="container py-5">
          <div className="row min-vh-100 align-items-center">
            <div className="container text-center">
              <h1 className="display-2 fw-bold mb-4">Services</h1>

              <div className="d-flex justify-content-center gap-3 text-uppercase fw-semibold">
                <span className="text-warning">Home</span>
                <span>/</span>
                <span className="text-white">Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <br />
      <br />
      <br />

      {/*SERVICES*/}
      <div className="container">
        <div className="text-center mb-5">
          <h5 className="section-title ff-secondary text-primary fw-normal">
            Our Services
          </h5>

          <h1 className="mb-3">What We Offer</h1>

          <p className="text-muted">
            Discover what we offer to make your dining experience special.
          </p>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            {/* Service Item */}
            <div
              className="col-lg-3 col-sm-6 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-user-tie icon-orange mb-4"></i>
                  <h5>Master Chefs</h5>
                  <p>
                    Our expert chefs bring years of experience and passion to
                    create exceptional dishes.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-utensils icon-orange mb-4"></i>
                  <h5>Quality food</h5>
                  <p>
                    We use fresh ingredients to serve delicious and high-quality
                    meals every time.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-cart-shopping icon-orange mb-4"></i>
                  <h5>Online Reservation</h5>
                  <p>
                    Book your table online easily and enjoy a smooth dining
                    experience effortlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-headset icon-orange mb-4"></i>
                  <h5>24/7 Service</h5>
                  <p>
                    We are available anytime, day or night, to serve you with
                    the best experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-truck-fast icon-orange mb-4"></i>
                  <h5>Fast Delivery</h5>
                  <p>
                    Get your favorite meals delivered quickly and fresh to your
                    doorstep.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-champagne-glasses icon-orange mb-4"></i>
                  <h5>Event Catering</h5>
                  <p>
                    We provide catering services for weddings, parties, and
                    special events.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-chair icon-orange mb-4"></i>
                  <h5>Table Booking</h5>
                  <p>
                    Reserve your table in advance for a comfortable dining
                    experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-shield-halved icon-orange mb-4"></i>
                  <h5>Clean & Hygienic</h5>
                  <p>
                    We maintain strict hygiene standards to ensure safe and
                    healthy food.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-bowl-food icon-orange mb-4"></i>
                  <h5>Custom Orders</h5>
                  <p>
                    We prepare meals based on your preferences and dietary
                    needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa-solid fa-2x fa-fire icon-orange mb-4"></i>
                  <h5>Live Cooking</h5>
                  <p>
                    Watch our chefs prepare fresh meals right in front of you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*HOW IT WORKS SECTION*/}
        <div className="container py-5">
          <div className="text-center mb-5">
            <h5 className="section-title ff-secondary text-primary fw-normal">
              How It Works
            </h5>

            <h1 className="mb-3">Simple Steps to Enjoy</h1>

            <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
              Just follow these easy steps to enjoy your dining experience.
            </p>
          </div>

          <div className="row text-center g-4">
            <div className="col-md-4">
              <div className="p-4 service-item rounded">
                <h2 className="icon-orange mb-3">🍽️</h2>
                <h5>Browse Menu</h5>
                <p>Select your favorite dishes from our menu.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 service-item rounded">
                <h2 className="icon-orange mb-3">🪑</h2>
                <h5>Book a Table</h5>
                <p>Reserve your table quickly and easily online.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 service-item rounded">
                <h2 className="icon-orange mb-3">😋</h2>
                <h5>Enjoy Your Meal</h5>
                <p>Sit back and enjoy a delicious experience.</p>
              </div>
            </div>
          </div>
        </div>

        {/*GALLERY SECTION*/}
        <div className="container py-5">
          <div className="text-center mb-5">
            <h5 className="section-title ff-secondary text-primary fw-normal">
              Gallery
            </h5>

            <h1 className="mb-3">Our Restaurant Moments</h1>

            <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
              A glimpse of our kitchen, dishes, and happy customers.
            </p>
          </div>

          <div className="row g-3">
            <div className="col-md-3 col-6">
              <img
                src="/image8.png"
                className="img-fluid rounded"
                alt="Kitchen"
              />
            </div>

            <div className="col-md-3 col-6">
              <img src="/image9.png" className="img-fluid rounded" alt="Food" />
            </div>

            <div className="col-md-3 col-6">
              <img
                src="/image10.png"
                className="img-fluid rounded"
                alt="Restaurant"
              />
            </div>

            <div className="col-md-3 col-6">
              <img
                src="/image11.png"
                className="img-fluid rounded"
                alt="Customers"
              />
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
      <Footer />
    </>
  );
}

export default Services;
