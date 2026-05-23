import React, { useContext, useEffect, useState } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { NavLink } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/Auth";
import { apiUrl, token } from "../../http";
import { toast } from "react-toastify";

function ShowReservations() {
  const [pendingReservations, setPendingReservations] = useState([]);
  const [upcomingReservations, setUpcomingReservations] = useState([]);
  const { logout } = useContext(AuthContext);

  const fetchPending = async () => {
    try {
      const res = await fetch(apiUrl + "admin/reservations/pending", {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      const result = await res.json();

      if (result.status === true) {
        setPendingReservations(result.data.reservations);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUpcoming = async () => {
    try {
      const res = await fetch(apiUrl + "admin/reservations/upcoming", {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      const result = await res.json();

      console.log("UPCOMING RESPONSE:", result);

      if (result.status === true) {
        setUpcomingReservations(result.data.reservations);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(apiUrl + "admin/reservations/" + id + "/status", {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify({ status }),
      });

      const result = await res.json();

      if (result.status === true) {
        toast.success(result.message);

        fetchPending();
        fetchUpcoming();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const confirmReservation = async (id) => {
    try {
      const res = await fetch(apiUrl + "admin/reservations/" + id + "/status", {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify({
          status: "confirmed",
        }),
      });

      const result = await res.json();

      if (result.status === true) {
        toast.success(result.message);

        fetchPending();
        fetchUpcoming();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteReservation = async (id) => {
    if (confirm("Are you sure you want to delete this reservation?")) {
      try {
        const res = await fetch(apiUrl + "admin/reservations/" + id, {
          method: "DELETE",
          headers: {
            "Content-type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });

        const result = await res.json();

        if (result.status === true) {
          toast.success(result.message);

          fetchPending();
          fetchUpcoming();
        } else {
          toast.error(result.message);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    fetchPending();
    fetchUpcoming();
  }, []);

  return (
    <>
      <Header />

      {/* HERO */}
      <div
        className="hero-header d-flex align-items-center"
        style={{
          width: "100%",
          minHeight: "50vh",
          background: `linear-gradient(120deg, rgba(15, 23, 43, 0.95), rgba(15, 23, 43, 0.7)), url('/image7.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <h2 className="text-center text-white mb-4">
            Reservations Management
          </h2>
        </div>
      </div>

      {/* MAIN */}
      <main className="py-4 mt-4">
        <div className="container">
          <div className="row">
            {/* SIDEBAR */}
            <div className="col-lg-3">
              <div className="card-premium no-hover p-4">
                <ul className="list-unstyled d-flex flex-column gap-3">
                  <li>
                    <NavLink
                      to="/admin/dashboard"
                      className={({ isActive }) =>
                        isActive
                          ? "text-decoration-none fw-medium text-warning"
                          : "text-decoration-none fw-medium text-dark"
                      }
                    >
                      Dashboard
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/admin/menu"
                      className={({ isActive }) =>
                        isActive
                          ? "text-decoration-none fw-medium text-warning"
                          : "text-decoration-none fw-medium text-dark"
                      }
                    >
                      Menu
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/admin/messages"
                      className={({ isActive }) =>
                        isActive
                          ? "text-decoration-none fw-medium text-warning"
                          : "text-decoration-none fw-medium text-dark"
                      }
                    >
                      Messages
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/admin/reservations"
                      className={({ isActive }) =>
                        isActive
                          ? "text-decoration-none fw-medium text-warning"
                          : "text-decoration-none fw-medium text-dark"
                      }
                    >
                      Reservations
                    </NavLink>
                  </li>
                </ul>

                <button onClick={logout} className="btn btn-primary mt-3">
                  <FaSignOutAlt className="me-2 text-warning" /> LOGOUT
                </button>
              </div>
            </div>

            {/* CONTENT */}
            <div className="col-lg-9 col-md-8 p-4">
              {/* PENDING */}
              <div className="card-premium p-4 mb-4">
                <h4 className="fw-bold text-primary mb-3">
                  Pending Reservations
                </h4>

                <table className="table table-striped text-center">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Guests</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pendingReservations.map((r) => (
                      <tr key={r.id}>
                        <td>{r.id}</td>
                        <td>{r.user?.name}</td>
                        <td>{r.date}</td>
                        <td>{r.time}</td>
                        <td>
                          {r.number_of_people >= 8 ? "8+" : r.number_of_people}
                        </td>
                        <td>
                          <button
                            onClick={() => updateStatus(r.id, "confirmed")}
                            className="btn btn-primary me-2"
                          >
                            Confirm
                          </button>

                          <button
                            onClick={() => updateStatus(r.id, "cancelled")}
                            className="btn btn-primary me-2"
                          >
                            Cancel
                          </button>

                          <button
                            onClick={() => deleteReservation(r.id)}
                            className="btn btn-primary"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* UPCOMING */}
              <div className="card-premium p-4">
                <h4 className="fw-bold text-primary mb-3">
                  Upcoming Reservations
                </h4>

                <table className="table table-striped text-center">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Guests</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {upcomingReservations.map((r) => (
                      <tr key={r.id}>
                        <td>{r.id}</td>
                        <td>{r.user?.name}</td>
                        <td>{r.date}</td>
                        <td>{r.time}</td>
                        <td>
                          {r.number_of_people >= 8 ? "8+" : r.number_of_people}
                        </td>
                        <td>
                          <button
                            onClick={() => deleteReservation(r.id)}
                            className="btn btn-primary"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ShowReservations;
