import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function TestimonialHome() {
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
  ];

  return (
    <div className="container-xxl py-5">
      <div className="text-center wow fadeInUp">
        <h5 className="section-title ff-secondary text-center text-primary fw-normal">
          Testimonial
        </h5>
        <h1 className="mb-5">Our Clients Say:</h1>
      </div>

      <Swiper
        className="testimonial-swiper"
        modules={[Pagination]}
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        speed={600}
        grabCursor={true}
        pagination={{
          clickable: true,
          el: ".testimonial-pagination",
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((item, i) => (
          <SwiperSlide key={i}>
            <div className="testimonial-card">
              <i className="fa fa-quote-left text-warning fs-3 mb-3"></i>

              <p className="text-muted">{item.comment}</p>

              <div className="d-flex align-items-center mt-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-circle me-3"
                  style={{ width: 50, height: 50, objectFit: "cover" }}
                />

                <div>
                  <h6 className="mb-0">{item.name}</h6>
                  <small>{item.job}</small>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/*pagination OUTSIDE swiper*/}
      <div className="testimonial-pagination"></div>
    </div>
  );
}

export default TestimonialHome;
