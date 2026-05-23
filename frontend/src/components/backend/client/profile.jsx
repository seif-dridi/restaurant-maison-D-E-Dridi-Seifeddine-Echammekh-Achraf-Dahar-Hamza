import React, { useContext } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { AuthContext } from "../context/Auth";
import { useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaUser,
  FaShoppingCart,
  FaLock,
  FaSignOutAlt,
  FaEnvelope,
} from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, token } from "../http";
import { useState } from "react";
function Profile() {
  const { logout } = useContext(AuthContext);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const res = await fetch(apiUrl + "me", {
        headers: {
          Authorization: `Bearer ${token()}`,
        },
      });

      const data = await res.json();

      if (data.status) {
        setUser(data.data);
      }
    };

    getUser();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        zipcode: user.zipcode || "",
      });
    }
  }, [user]);

  const onSubmit = async (data) => {
    const res = await fetch(apiUrl + "client/update-profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token()}`,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!result.status) {
      toast.error("Error updating profile");
    } else {
      toast.success("Profile updated successfully");
    }
  };

  return (
    <>
      <Header />

      {/* HERO */}
      <div
        className="hero-header d-flex align-items-center"
        style={{
          width: "100%",
          minHeight: "40vh",
          background: `linear-gradient(120deg, rgba(15, 23, 43, 0.95), rgba(15, 23, 43, 0.7)), url('/image7.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container text-center text-white">
          <h2>Welcome {user?.name || "Client"}</h2>
          <p>Book your table easily</p>
        </div>
      </div>

      <div className="container-fluid py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <div className="row g-4">
            {/* SIDEBAR */}
            <div className="col-lg-3">
              <div className="card-premium p-3">
                <NavLink
                  to="/client/profile"
                  className={({ isActive }) =>
                    `btn w-100 mb-3 py-3 text-start ${
                      isActive ? "btn-primary" : "btn-light"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <FaUser
                        className={`me-2 ${
                          isActive ? "text-white" : "text-warning"
                        }`}
                      />
                      Profile
                    </>
                  )}
                </NavLink>

                <NavLink
                  to="/client/reservationclient"
                  className={({ isActive }) =>
                    `btn w-100 mb-3 py-3 text-start ${
                      isActive ? "btn-primary" : "btn-light"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <FaShoppingCart
                        className={`me-2 ${
                          isActive ? "text-white" : "text-warning"
                        }`}
                      />
                      Reservations
                    </>
                  )}
                </NavLink>

                <NavLink
                  to="/client/messages"
                  className={({ isActive }) =>
                    `btn w-100 mb-3 py-3 text-start ${
                      isActive ? "btn-primary" : "btn-light"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <FaEnvelope
                        className={`me-2 ${
                          isActive ? "text-white" : "text-warning"
                        }`}
                      />
                      Messages
                    </>
                  )}
                </NavLink>

                <NavLink
                  to="/client/changepassword"
                  className={({ isActive }) =>
                    `btn w-100 mb-3 py-3 text-start ${
                      isActive ? "btn-primary" : "btn-light"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <FaLock
                        className={`me-2 ${
                          isActive ? "text-white" : "text-warning"
                        }`}
                      />
                      Password
                    </>
                  )}
                </NavLink>

                <button onClick={logout} className="btn btn-primary w-100 mt-3">
                  <FaSignOutAlt className="me-2 text-white" />
                  Logout
                </button>
              </div>
            </div>

            {/* CONTENT */}
            <div className="col-lg-9">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="card-premium p-4 p-lg-5 bg-white"
              >
                <div className="mb-5 text-center">
                  <h3 className="fw-bold mb-2 text-primary">
                    Personal Information
                  </h3>
                  <p className="text-muted">
                    Update your profile information and address
                  </p>
                </div>

                <div className="row">
                  {/* NAME */}
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      Full Name
                    </label>

                    <input
                      {...register("name", {
                        required: "Full name is required",
                      })}
                      type="text"
                      className={`form-control py-3 ${errors.name ? "is-invalid" : ""}`}
                      placeholder="Enter your full name"
                    />

                    {errors.name && (
                      <p className="invalid-feedback d-block">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      Email
                    </label>

                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                      type="email"
                      className={`form-control py-3 ${errors.email ? "is-invalid" : ""}`}
                      placeholder="Enter your email"
                    />

                    {errors.email && (
                      <p className="invalid-feedback d-block">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* PHONE */}
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      Phone
                    </label>

                    <input
                      {...register("phone")}
                      type="text"
                      className="form-control py-3"
                      placeholder="Enter phone number"
                    />
                  </div>

                  {/* CITY */}
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      City
                    </label>

                    <input
                      {...register("city")}
                      type="text"
                      className="form-control py-3"
                      placeholder="Enter city"
                    />
                  </div>

                  {/* ADDRESS */}
                  <div className="col-12 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      Address
                    </label>

                    <textarea
                      {...register("address")}
                      rows="4"
                      className="form-control"
                      placeholder="Enter your address"
                    />
                  </div>

                  {/* STATE */}
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      State
                    </label>

                    <input
                      {...register("state")}
                      type="text"
                      className="form-control py-3"
                      placeholder="Enter state"
                    />
                  </div>

                  {/* ZIP */}
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold text-primary">
                      ZIP Code
                    </label>

                    <input
                      {...register("zipcode")}
                      type="text"
                      className="form-control py-3"
                      placeholder="Enter ZIP code"
                    />
                  </div>

                  {/* BUTTON */}
                  <div className="col-12 mt-2">
                    <button type="submit" className="btn btn-primary px-5 py-3">
                      Update Profile
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Profile;
