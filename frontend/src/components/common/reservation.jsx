import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, token } from "../backend/http";
import { useContext } from "react";
import { AuthContext } from "../backend/context/Auth";
import { useNavigate } from "react-router-dom";

function Reservation() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    //BLOCK SI NON CONNECTÉ
    if (!user) {
      toast.error("You must be logged in to make a reservation!");
      navigate("/login");
      return;
    }

    const res = await fetch(apiUrl + "client/reservations_new", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token()}`,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!result.status) {
      toast.error(result.message || "Error");
    } else {
      toast.success("Reservation created successfully");
      reset();
    }
  };
  return (
    <>
      <div className="container-xxl py-5 px-0 wow fadeInUp">
        <div className="row g-0 align-items-stretch">
          <div className="text-center wow fadeInUp">
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">
              Booking
            </h5>
            <h1 className="mb-5">book yourself a table</h1>
          </div>

          <div className="col-md-6">
            <div className="h-100">
              <div className="video h-100">
                <video
                  className="w-100 h-100"
                  controls
                  style={{ objectFit: "cover" }}
                >
                  <source src="video1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>

          <div className="col-md-6 bg-dark d-flex align-items-center">
            <div className="p-5 w-100">
              <h5 className="section-title ff-secondary text-start text-primary fw-normal">
                Reservation
              </h5>

              <h1 className="text-white mb-4">Book A Table Online</h1>

              <form onSubmit={handleSubmit(onSubmit)} className="row g-3">
                {/* NAME */}
                <div className="col-md-6">
                  <input
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Full Name"
                    {...register("name", { required: "Name required" })}
                  />
                  <small className="text-danger">{errors.name?.message}</small>
                </div>

                {/* EMAIL */}
                <div className="col-md-6">
                  <input
                    type="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    placeholder="Email"
                    {...register("email", { required: "Email required" })}
                  />
                  <small className="text-danger">{errors.email?.message}</small>
                </div>

                {/* DATE */}
                <div className="col-md-6">
                  <input
                    type="date"
                    className={`form-control ${errors.date ? "is-invalid" : ""}`}
                    {...register("date", { required: "Date required" })}
                  />
                  <small className="text-danger">{errors.date?.message}</small>
                </div>

                {/* TIME */}
                <div className="col-md-6">
                  <input
                    type="time"
                    className={`form-control ${errors.time ? "is-invalid" : ""}`}
                    {...register("time", { required: "Time required" })}
                  />
                  <small className="text-danger">{errors.time?.message}</small>
                </div>

                {/* PEOPLE */}
                <div className="col-md-12">
                  <select
                    className={`form-select ${errors.number_of_people ? "is-invalid" : ""}`}
                    {...register("number_of_people", {
                      required: "Required",
                    })}
                  >
                    <option value="">People</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8+</option>
                  </select>
                  <small className="text-danger">
                    {errors.number_of_people?.message}
                  </small>
                </div>

                {/* REQUEST */}
                <div className="col-12">
                  <textarea
                    className="form-control"
                    placeholder="Special request"
                    {...register("request")}
                  />
                </div>

                {/* BUTTON */}
                <div className="col-12">
                  <button className="btn btn-primary w-100 py-3">
                    Book Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reservation;
