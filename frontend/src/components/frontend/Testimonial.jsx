import React from "react";
import BackToTop from "../common/BackToTop";
import Header from "../common/Header.jsx";
import Testimonialhome from "/src/components/common/testimonialhome";
import Footer from "/src/components/common/footer";

function Testimonial() {
  const testimonials = [
    {
      name: "John Carter",
      job: "Food Blogger",
      comment:
        "The food here is absolutely incredible. Every dish is full of flavor and beautifully presented.",
      image: "/image40.png",
    },
    {
      name: "Emily Johnson",
      job: "Graphic Designer",
      comment:
        "I loved the atmosphere of this place. Elegant, relaxing and premium experience.",
      image: "/image38.png",
    },
    {
      name: "Michael Brown",
      job: "Entrepreneur",
      comment:
        "Perfect place for business dinners. Very professional staff and great menu.",
      image: "/image39.png",
    },
    {
      name: "Sophia Wilson",
      job: "Travel Influencer",
      comment:
        "One of the best dining experiences I had during my trip. Truly unforgettable.",
      image: "/image41.png",
    },
    {
      name: "Daniel Martinez",
      job: "Chef",
      comment:
        "As a chef myself, I can say this restaurant maintains a very high standard. The ingredients are fresh and well combined.",
      image: "/image43.png",
    },
    {
      name: "Olivia Taylor",
      job: "Marketing Manager",
      comment:
        "The service was quick and the food arrived perfectly hot. I really enjoyed the overall experience.",
      image: "/image42.png",
    },
    {
      name: "James Anderson",
      job: "Photographer",
      comment:
        "The presentation of the dishes is amazing. I couldn’t resist taking pictures before eating.",
      image: "/image44.png",
    },
    {
      name: "Isabella Thomas",
      job: "Student",
      comment:
        "Affordable prices and great taste. A perfect place to hang out with friends.",
      image: "/image46.png",
    },
    {
      name: "William Jackson",
      job: "Engineer",
      comment:
        "Everything was perfectly organized. Clean environment and friendly staff made my visit enjoyable.",
      image: "/image47.png",
    },

    {
      name: "Harper Lee",
      job: "Writer",
      comment:
        "A calm and inspiring place. I enjoyed both the food and the peaceful atmosphere.",
      image: "/image45.png",
    },
  ];
  return (
    <>
      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <div className="container-fluid hero-header bg-dark text-white">
        <div className="container py-5">
          <div className="row min-vh-100 align-items-center">
            <div className="container text-center">
              <h1 className="display-2 fw-bold mb-4">clients Testimonial</h1>

              <div className="d-flex justify-content-center gap-3 text-uppercase fw-semibold">
                <span className="text-warning">Home</span>
                <span>/</span>
                <span className="text-warning">Explore</span>
                <span>/</span>
                <span className="text-white">Testimonial</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp">
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">
              Testimonial
            </h5>
            <h1 className="mb-5">Our Clients Say:</h1>
          </div>
          <div className="row g-4">
            {testimonials.map((item, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div className="testimonial-item p-4 h-100 shadow-sm ">
                  {/* ICON */}
                  <div className="text-warning mb-3">
                    <i className="fa fa-quote-left fa-2x"></i>
                  </div>
                  {/* COMMENT */}
                  <p className="mb-4">{item.comment}</p>
                  {/* USER */}
                  <div className="d-flex align-items-center">
                    <img
                      className="rounded-circle me-3"
                      src={item.image}
                      alt="user"
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                    />
                    <div>
                      <h6 className="mb-0">{item.name}</h6>
                      <small>{item.job}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BackToTop />
      <Footer />
    </>
  );
}

export default Testimonial;
