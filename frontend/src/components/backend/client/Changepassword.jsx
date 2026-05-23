import React, { useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/Footer";
import {
  FaUser,
  FaShoppingCart,
  FaLock,
  FaSignOutAlt,
  FaEnvelope,
} from "react-icons/fa";
import { AuthContext } from "../context/Auth";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, token } from "../http";

function Changepassword() {
  const { logout } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(apiUrl + "client/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify({
          old_password: data.old_password,
          new_password: data.new_password,
          confirm_password: data.confirm_password,
        }),
      });

      const result = await res.json();

      if (result.status === false) {
        toast.error(result.message);
      } else {
        toast.success("Password updated successfully");
        reset();
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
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
          <h2> Change Password</h2>
        </div>
      </div>

      {/* MAIN */}
      <div className="container-fluid py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-3 sidebar-sticky">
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

            {/* contenu */}
            <div className="col-lg-9">
              <div className="card-premium p-4">
                <h3 className="text-primary mb-4">Change Password</h3>

                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* OLD_PASSWORD */}
                  <div className="mb-3">
                    <label className="text-primary">Old Password</label>

                    <input
                      {...register("old_password", {
                        required: "This field is required",
                      })}
                      type="password"
                      className={`form-control ${
                        errors.old_password && "is-invalid"
                      }`}
                      placeholder="Enter old password"
                    />

                    {errors.old_password && (
                      <p className="invalid-feedback">
                        {errors.old_password.message}
                      </p>
                    )}
                  </div>

                  {/* NEW_PASSWORD */}
                  <div className="mb-3">
                    <label className="text-primary">New Password</label>

                    <input
                      {...register("new_password", {
                        required: "This field is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                      })}
                      type="password"
                      className={`form-control ${
                        errors.new_password && "is-invalid"
                      }`}
                      placeholder="Enter new password"
                    />

                    {errors.new_password && (
                      <p className="invalid-feedback">
                        {errors.new_password.message}
                      </p>
                    )}
                  </div>

                  {/* CONFIRM_PASSWORD */}
                  <div className="mb-3">
                    <label className="text-primary">Confirm Password</label>

                    <input
                      {...register("confirm_password", {
                        required: "This field is required",
                        validate: (value) =>
                          value === watch("new_password") ||
                          "Passwords do not match",
                      })}
                      type="password"
                      className={`form-control ${
                        errors.confirm_password && "is-invalid"
                      }`}
                      placeholder="Confirm new password"
                    />

                    {errors.confirm_password && (
                      <p className="invalid-feedback">
                        {errors.confirm_password.message}
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Update Password
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Changepassword;
