import React, { useState } from "react";
import BackToTop from "../common/BackToTop";
import Header from "../common/Header.jsx";
import Footer from "/src/components/common/footer";
import { apiUrl, token } from "../backend/http";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    const userToken = token();

    // CHECK LOGIN
    if (!userToken) {
      toast.error("Please login first");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

      return;
    }

    let validationErrors = {};

    if (!formData.name.trim()) {
      validationErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      validationErrors.email = "Email is required";
    }

    if (!formData.message.trim()) {
      validationErrors.message = "Message is required";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    try {
      setLoading(true);

      const res = await fetch(apiUrl + "contact", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (result.status === true) {
        toast.success(result.message);

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <div className="container-fluid hero-header bg-dark text-white">
        <div className="container py-5">
          <div className="row min-vh-100 align-items-center">
            <div className="container text-center">
              <h1 className="display-2 fw-bold mb-4">Contact Us</h1>

              <div className="d-flex justify-content-center gap-3 text-uppercase fw-semibold">
                <span className="text-warning">Home</span>
                <span>/</span>

                <span className="text-white">Contact</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-xxl py-5 px-0 wow fadeInUp">
        <div className="row g-0 align-items-stretch">
          <div className="text-center wow fadeInUp">
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">
              Contact Us
            </h5>
            <h1 className="mb-5">Contact For Any Purpose</h1>
            <p className="mb-4">
              Our dedicated experts are here to help you with any of your
              questions,contact us by
              <br />
              filling out the form below and we will be in touch shortly.
            </p>
          </div>
          <br />
          <div className="col-lg-3 col-md-6 mx-auto">
            <div className="contact-box text-center p-4 ">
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

              <div className="d-flex justify-content-center pt-2">
                <a href="#" className="btn btn-outline-light btn-sm me-2">
                  <i className="fab fa-twitter"></i>
                </a>

                <a href="#" className="btn btn-outline-light btn-sm me-2">
                  <i className="fab fa-facebook-f"></i>
                </a>

                <a href="#" className="btn btn-outline-light btn-sm me-2">
                  <i className="fab fa-youtube"></i>
                </a>

                <a href="#" className="btn btn-outline-light btn-sm">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="container py-5">
            <div className="row g-4 align-items-stretch">
              {/* MAP */}
              <div className="col-lg-6">
                <div className="h-100">
                  <iframe
                    title="Google Map"
                    className="w-100 h-100 rounded"
                    style={{ minHeight: "450px", border: "0" }}
                    src="https://maps.google.com/maps?q=Bizerte%20Corniche%207000%20Bizerte&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    allowFullScreen=""
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              {/* CONTACT FORM */}
              <div className="col-lg-6">
                <div className="bg-white p-4 shadow rounded h-100">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      {/* NAME */}
                      <div className="col-md-6">
                        <input
                          type="text"
                          name="name"
                          className={`form-control py-3 ${
                            errors.name ? "is-invalid" : ""
                          }`}
                          placeholder="Your Name *"
                          value={formData.name}
                          onChange={handleChange}
                        />

                        {errors.name && (
                          <div className="invalid-feedback">{errors.name}</div>
                        )}
                      </div>

                      {/* EMAIL */}
                      <div className="col-md-6">
                        <input
                          type="email"
                          name="email"
                          className={`form-control py-3 ${
                            errors.email ? "is-invalid" : ""
                          }`}
                          placeholder="Your Email *"
                          value={formData.email}
                          onChange={handleChange}
                        />

                        {errors.email && (
                          <div className="invalid-feedback">{errors.email}</div>
                        )}
                      </div>

                      {/* SUBJECT */}
                      <div className="col-12">
                        <input
                          type="text"
                          name="subject"
                          className="form-control py-3"
                          placeholder="Subject"
                          value={formData.subject}
                          onChange={handleChange}
                        />
                      </div>

                      {/* MESSAGE */}
                      <div className="col-12">
                        <textarea
                          name="message"
                          rows="7"
                          className={`form-control ${
                            errors.message ? "is-invalid" : ""
                          }`}
                          placeholder="Message *"
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>

                        {errors.message && (
                          <div className="invalid-feedback">
                            {errors.message}
                          </div>
                        )}
                      </div>

                      {/* BUTTON */}
                      <div className="col-12">
                        <button
                          type="submit"
                          disabled={loading}
                          className="btn w-100 py-3 text-white fw-bold"
                          style={{
                            backgroundColor: "#FEA116",
                          }}
                        >
                          {loading ? "SENDING..." : "SEND MESSAGE"}
                        </button>
                      </div>
                    </div>
                  </form>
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

export default Contact;
