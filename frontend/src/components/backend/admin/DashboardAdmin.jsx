import React, { useContext, useEffect, useState } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { AuthContext } from "../context/Auth";
import { NavLink } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { apiUrl, token } from "../http";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

function DashboardAdmin() {
  const { logout } = useContext(AuthContext);

  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);

  const fetchDashboard = async () => {
    try {
      const res = await fetch(apiUrl + "admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token()}`,
          Accept: "application/json",
        },
      });

      const data = await res.json();

      if (data.status) setStats(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // afficher les activites recentes
  const fetchActivity = async () => {
    try {
      const res = await fetch(apiUrl + "admin/activity", {
        headers: {
          Authorization: `Bearer ${token()}`,
        },
      });

      const data = await res.json();

      if (data.status) setActivity(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // rafraîchir automatiquement des données
  useEffect(() => {
    fetchDashboard();
    fetchActivity();

    const interval = setInterval(() => {
      fetchDashboard();
      fetchActivity();
    }, 15000);

    return () => clearInterval(interval);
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
          <h2 className="text-center text-white mb-4">Admin Dashboard</h2>
        </div>
      </div>

      {/* sidebar */}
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
                      className="fw-bold text-warning text-decoration-none"
                    >
                      Dashboard
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/admin/menu"
                      className="text-dark text-decoration-none"
                    >
                      Menu
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/admin/messages"
                      className="text-dark text-decoration-none"
                    >
                      Messages
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/admin/reservations"
                      className="text-dark text-decoration-none"
                    >
                      Reservations
                    </NavLink>
                  </li>
                </ul>

                <button onClick={logout} className="btn btn-primary mt-3 w-100">
                  <FaSignOutAlt className="me-2 text-warning" />
                  LOGOUT
                </button>
              </div>
            </div>

            {/* contenu */}
            <div className="col-lg-9">
              {!stats ? (
                <div className="card-premium p-5 text-center">
                  Loading dashboard...
                </div>
              ) : (
                <>
                  {/* indiquer que c a jour */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="mb-0">Dashboard Overview</h4>

                    <span className="badge bg-success">● LIVE</span>
                  </div>

                  {/* les cards de recapitulation */}
                  <div className="row g-3 mb-4">
                    {[
                      {
                        label: "Users",
                        value: stats.users.total,
                        sub: `+${stats.users.new} new`,
                        icon: "👤",
                      },
                      {
                        label: "Menus",
                        value: stats.menus,
                        sub: "items",
                        icon: "🍽️",
                      },
                      {
                        label: "Reservations",
                        value: stats.reservations.total,
                        sub: `${stats.reservations.pending} pending`,
                        icon: "📅",
                      },
                      {
                        label: "Messages",
                        value: stats.messages.total,
                        sub: `${stats.messages.unread} unread`,
                        icon: "💬",
                      },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="col-md-3"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="p-3 rounded-4 shadow-sm kpi-card">
                          <div className="d-flex justify-content-between">
                            <span style={{ fontSize: "22px" }}>
                              {item.icon}
                            </span>
                          </div>

                          <h6 className="mt-2">{item.label}</h6>

                          <h3 className="text-dark">{item.value}</h3>

                          <small className="text-muted">{item.sub}</small>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* CHART */}
                  <div className="row g-4">
                    {/* PIE */}
                    <div className="col-md-6">
                      <motion.div
                        className="card-premium p-4"
                        whileHover={{ scale: 1.01 }}
                      >
                        <h5>Reservations Status</h5>

                        <ResponsiveContainer width="100%" height={250}>
                          <PieChart>
                            <Pie
                              data={[
                                {
                                  name: "Pending",
                                  value: stats.reservations.pending,
                                },
                                {
                                  name: "Confirmed",
                                  value: stats.reservations.confirmed,
                                },
                                {
                                  name: "Cancelled",
                                  value: stats.reservations.cancelled,
                                },
                              ]}
                              dataKey="value"
                              outerRadius={90}
                            >
                              <Cell fill="#fea116" />
                              <Cell fill="#28a745" />
                              <Cell fill="#dc3545" />
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </motion.div>
                    </div>

                    {/* activites recentes */}
                    <div className="col-md-6">
                      <motion.div
                        className="card-premium p-4 activity-box"
                        whileHover={{ scale: 1.01 }}
                      >
                        <h5>Recent Activity</h5>

                        <ul className="list-unstyled mt-3">
                          {activity.length > 0 ? (
                            activity.map((item, i) => (
                              <li key={i} className="activity-item">
                                <span className="dot"></span>

                                <span className="badge bg-warning text-dark me-2">
                                  {item.type}
                                </span>

                                {item.text}
                              </li>
                            ))
                          ) : (
                            <p className="text-muted">No activity</p>
                          )}
                        </ul>
                      </motion.div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default DashboardAdmin;
