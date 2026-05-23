import React, { useEffect, useState } from "react";
import Header from "../common/Header.jsx";
import BackToTop from "../common/BackToTop.jsx";
import "/src/assets/css/style.css";

import Reservation from "/src/components/common/reservation";
import Teamhome from "/src/components/common/teamhome";
import Testimonialhome from "/src/components/common/testimonialhome";
import Footer from "/src/components/common/footer";
import { apiUrl, fileUrl, token } from "../backend/http.jsx";

const Home = () => {
  const [menu, setMenu] = useState({
    breakfast: [],
    lunch: [],
    dinner: [],
  });

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch(`${apiUrl}menus/home`);
        const result = await res.json();

        console.log(result);

        setMenu({
          breakfast: result.breakfast || [],
          lunch: result.lunch || [],
          dinner: result.dinner || [],
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchMenu();
  }, []);

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <div className="container-fluid hero-header bg-dark text-white">
        <div className="container py-5">
          <div className="row min-vh-100 align-items-center">
            <div className="col-lg-6 text-center text-lg-start">
              <h1 className="display-3 mb-3">Enjoy Our Delicious Meals</h1>

              <p className="mb-4">
                Where great taste meets elegance. Dine with style at MaisonDE.
              </p>

              <a href="/booking" className="btn btn-primary py-3 px-5">
                Book A Table
              </a>
            </div>

            <div className="col-lg-6 text-center text-lg-end">
              <img
                style={{ borderRadius: "50%", objectFit: "cover" }}
                src="/image2.png"
                alt="hero"
                className="img-fluid hero-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 col-sm-6 wow fadeInUp">
              <div className="service-item rounded pt-3 h-100">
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
              <div className="service-item rounded pt-3 h-100">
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
              <div className="service-item rounded pt-3 h-100">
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
              <div className="service-item rounded pt-3 h-100">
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
          </div>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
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
                dining experience. We combine fresh ingredients with creative
                recipes to bring you delicious and high-quality meals in a warm
                and elegant atmosphere.
              </p>

              <p className="mb-4">
                Our passion for food and hospitality drives everything we do.
                From carefully prepared dishes to excellent service, we aim to
                make every visit memorable and enjoyable for our guests.
              </p>

              <div className="row g-4 mb-4">
                <div className="col-sm-6">
                  <div className="d-flex align-items-center border-start border-5 border-primary px-3">
                    <h1 className="flex-shrink-0 display-5 text-primary mb-0">
                      15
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
                      50
                    </h1>
                    <div className="ps-4">
                      <p className="mb-0">Popular</p>
                      <h6 className="text-uppercase mb-0">Master Chefs</h6>
                    </div>
                  </div>
                </div>
              </div>

              <a href="/about" className="btn btn-primary py-3 px-5 mt-2">
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MENU SECTION */}

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp">
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">
              Food Menu
            </h5>
            <h1 className="mb-5">Most Popular Items</h1>
          </div>

          <div
            className="tab-class text-center wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <ul className="nav nav-pills justify-content-center mb-5 custom-tabs">
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link active d-flex align-items-center"
                  data-bs-toggle="pill"
                  data-bs-target="#breakfast"
                >
                  <i className="fa fa-coffee me-2 text-primary"></i>
                  <div>
                    <small>Popular</small>
                    <h6>Breakfast</h6>
                  </div>
                </button>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link d-flex align-items-center"
                  data-bs-toggle="pill"
                  data-bs-target="#lunch"
                >
                  <i className="fa fa-hamburger me-2 text-primary"></i>
                  <div>
                    <small>Special</small>
                    <h6>Lunch</h6>
                  </div>
                </button>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link d-flex align-items-center"
                  data-bs-toggle="pill"
                  data-bs-target="#dinner"
                >
                  <i className="fa fa-utensils me-2 text-primary"></i>
                  <div>
                    <small>Lovely</small>
                    <h6>Dinner</h6>
                  </div>
                </button>
              </li>
            </ul>

            <div className="tab-content">
              {/* 🔹 TAB BREAKFAST */}
              <div id="breakfast" className="tab-pane fade show active p-0">
                <div className="row g-4">
                  {menu.breakfast.map((item) => (
                    <div className="col-lg-6" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={`${fileUrl}uploads/menu/${item.image}`}
                          className="img-fluid rounded flex-shrink-0"
                          alt={item.name}
                        />
                        <div className="ps-4 w-100">
                          <h5 className="d-flex justify-content-between border-bottom pb-2">
                            <span>{item.name}</span>
                            <span className="text-primary">{item.price}DT</span>
                          </h5>
                          <small
                            className="fst-italic"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🔹 TAB LUNCH */}
              <div id="lunch" className="tab-pane fade p-0">
                <div className="row g-4">
                  {menu.lunch.map((item) => (
                    <div className="col-lg-6" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={`${fileUrl}uploads/menu/${item.image}`}
                          className="img-fluid rounded flex-shrink-0"
                          alt={item.name}
                        />
                        <div className="ps-4 w-100">
                          <h5 className="d-flex justify-content-between border-bottom pb-2">
                            <span>{item.name}</span>
                            <span className="text-primary">{item.price}DT</span>
                          </h5>
                          <small
                            className="fst-italic"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🔹 TAB DINNER */}
              <div id="dinner" className="tab-pane fade p-0">
                <div className="row g-4">
                  {menu.dinner.map((item) => (
                    <div className="col-lg-6" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={`${fileUrl}uploads/menu/${item.image}`}
                          className="img-fluid rounded flex-shrink-0"
                          alt={item.name}
                        />
                        <div className="ps-4 w-100">
                          <h5 className="d-flex justify-content-between border-bottom pb-2">
                            <span>{item.name}</span>
                            <span className="text-primary">{item.price}DT</span>
                          </h5>
                          <small
                            className="fst-italic"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Reservation />
      {/* TEAM */}
      <Teamhome />
      <Testimonialhome />

      <BackToTop />
      <Footer />
    </>
  );
};

export default Home;
