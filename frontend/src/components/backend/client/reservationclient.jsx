import React, { useEffect, useState } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/Footer";
import { NavLink, Link } from "react-router-dom";
import { useContext } from "react";
import { apiUrl, token } from "../http";
import { toast } from "react-toastify";
import {
  FaUser,
  FaShoppingCart,
  FaLock,
  FaSignOutAlt,
  FaCalendarAlt,
  FaClock,
  FaEnvelope,
} from "react-icons/fa";
import { AuthContext } from "../context/Auth";

function ReservationClient() {
  const { logout } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(apiUrl + "client/reservations_liste", {
          headers: {
            Authorization: `Bearer ${token()}`,
          },
        });

        const data = await res.json();

        if (data.status) {
          setReservations(data.data.reservations ?? []);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  const now = new Date();

  const pending = reservations.filter((r) => r.status === "pending");

  const confirmed = reservations.filter((r) => r.status === "confirmed");

  const cancelled = reservations.filter((r) => r.status === "cancelled");

  const past = confirmed.filter((r) => new Date(r.date + " " + r.time) < now);

  const upcoming = confirmed.filter(
    (r) => new Date(r.date + " " + r.time) >= now,
  );

  // BADGE
  const getBadge = (status) => {
    if (status === "pending") return "bg-secondary";
    if (status === "confirmed") return "bg-success";
    if (status === "cancelled") return "bg-danger";
  };

  // CANCEL
  const handleCancel = async (id) => {
    try {
      const res = await fetch(apiUrl + "client/reservation_cancel/" + id, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token()}`,
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();

      if (data.status) {
        toast.success("Reservation cancelled");

        // update
        setReservations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: "cancelled" } : r)),
        );
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // CARD
  const ReservationCard = ({ item }) => {
    const canCancel =
      item.status === "pending" ||
      (item.status === "confirmed" &&
        new Date(item.date + " " + item.time) >= new Date());

    return (
      <div className="card-premium p-3 mb-3 d-flex justify-content-between align-items-center">
        <div>
          <h6>Table reservation</h6>

          <small className="text-muted d-flex gap-3">
            <span>
              <FaCalendarAlt className="text-warning" /> {item.date}
            </span>
            <span>
              <FaClock className="text-warning" /> {item.time}
            </span>
          </small>

          <small>👥 {item.number_of_people} people</small>
        </div>

        <div className="d-flex flex-column align-items-end gap-2">
          {/* CANCEL BUTTON ONLY (pending + upcoming) */}
          {canCancel ? (
            <button
              onClick={() => handleCancel(item.id)}
              className="btn btn-primary px-3"
            >
              Cancel
            </button>
          ) : (
            /* ONLY for past / cancelled */
            <span className={`badge ${getBadge(item.status)}`}>
              {item.status}
            </span>
          )}
        </div>
      </div>
    );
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
          <h2>My Reservations</h2>
        </div>
      </div>

      {/* MAIN */}
      <div className="container-fluid py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <div className="row g-4">
            {/* SIDEBAR STICKY + ACTIVE LINK */}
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

            {/* CONTENT */}
            <div className="col-lg-9">
              <div className="card-premium p-4">
                <h3 className="mb-4 text-primary">My Reservations</h3>

                <h5 className="text-warning">Pending</h5>
                {pending.length ? (
                  pending.map((r) => <ReservationCard key={r.id} item={r} />)
                ) : (
                  <p>No pending</p>
                )}

                <hr />

                <h5 className="text-success">Upcoming</h5>
                {upcoming.length ? (
                  upcoming.map((r) => <ReservationCard key={r.id} item={r} />)
                ) : (
                  <p>No upcoming</p>
                )}

                <hr />

                <h5 className="text-primary">Past</h5>
                {past.length ? (
                  past.map((r) => <ReservationCard key={r.id} item={r} />)
                ) : (
                  <p>No past</p>
                )}

                <hr />

                <h5 className="text-danger">Cancelled</h5>
                {cancelled.length ? (
                  cancelled.map((r) => <ReservationCard key={r.id} item={r} />)
                ) : (
                  <p>No cancelled</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <NavLink to="/booking">
            <button className="btn btn-primary px-5 py-3">
              Reserve a table
            </button>
          </NavLink>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ReservationClient;
