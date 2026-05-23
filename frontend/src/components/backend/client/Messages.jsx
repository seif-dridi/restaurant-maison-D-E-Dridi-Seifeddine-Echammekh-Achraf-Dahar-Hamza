import React, { useEffect, useState, useContext } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/Footer";
import { NavLink } from "react-router-dom";
import {
  FaUser,
  FaShoppingCart,
  FaLock,
  FaSignOutAlt,
  FaEnvelope,
  FaTrash,
} from "react-icons/fa";
import { AuthContext } from "../context/Auth";
import { apiUrl, token } from "../http";
import { toast } from "react-toastify";

function MessagesClient() {
  const { logout } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    try {
      const me = await fetch(apiUrl + "me", {
        headers: { Authorization: `Bearer ${token()}` },
      });

      const meData = await me.json();
      const email = meData?.data?.email;

      const res = await fetch(apiUrl + "my-messages/" + email, {
        headers: { Authorization: `Bearer ${token()}` },
      });

      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message ?")) return;

    try {
      const res = await fetch(apiUrl + "messages/" + id, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token()}` },
      });

      const data = await res.json();

      if (data.status) {
        toast.success("Deleted");
        setMessages((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.log(err);
    }
  };
  const getBorder = (status) => {
    if (status === "replied") return "border-success";
    if (status === "read") return "border-primary";
    return "border-warning";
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
          background:
            "linear-gradient(120deg, rgba(15,23,43,0.95), rgba(15,23,43,0.7)), url('/image7.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container text-center text-white">
          <h2>My Messages</h2>
        </div>
      </div>

      {/* MAIN */}
      <div className="container-fluid py-5" style={{ background: "#f8f9fa" }}>
        <div className="container">
          <div className="row g-4">
            {/* SIDEBAR */}
            <div className="col-lg-3">
              <div className="card-premium p-3">
                <NavLink
                  to="/client/profile"
                  className="btn btn-light w-100 mb-3 py-3 text-start"
                >
                  <FaUser className="me-2 text-warning" />
                  Profile
                </NavLink>

                <NavLink
                  to="/client/reservationclient"
                  className="btn btn-light w-100 mb-3 py-3 text-start"
                >
                  <FaShoppingCart className="me-2 text-warning" />
                  Reservations
                </NavLink>

                <NavLink
                  to="/client/messages"
                  className="btn btn-primary w-100 mb-3 py-3 text-start"
                >
                  <FaEnvelope className="me-2" />
                  Messages
                </NavLink>

                <NavLink
                  to="/client/changepassword"
                  className="btn btn-light w-100 mb-3 py-3 text-start"
                >
                  <FaLock className="me-2 text-warning" />
                  Password
                </NavLink>

                <button onClick={logout} className="btn btn-primary w-100 mt-3">
                  <FaSignOutAlt className="me-2" />
                  Logout
                </button>
              </div>
            </div>

          
            <div className="col-lg-9">
              <div className="card-premium p-4">
                <h3 className="mb-4" style={{ color: "#fea116" }}>
                  My Messages
                </h3>

                {messages.length > 0 ? (
                  <div className="d-flex flex-column gap-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="card-premium p-4 bg-white rounded-4"
                        style={{
                          borderLeft: "5px solid #fea116",
                          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                        }}
                      >
                       
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="w-100">
                            <h6 className="fw-bold mb-2">
                              {msg.subject || "No subject"}
                            </h6>

                            <p className="mb-3 text-dark">{msg.message}</p>

                            {/* RESPONSE */}
                            {msg.response && (
                              <div
                                className="p-3 rounded-3 mb-2"
                                style={{
                                  background: "#fff8ee",
                                  border: "1px solid #fea116",
                                }}
                              >
                                <small>
                                  <strong style={{ color: "#fea116" }}>
                                    Reply:
                                  </strong>{" "}
                                  {msg.response}
                                </small>
                              </div>
                            )}
                          </div>

                          {/* STATUS */}
                          <span
                            className="badge px-3 py-2"
                            style={{
                              backgroundColor:
                                msg.status === "replied"
                                  ? "#28a745"
                                  : msg.status === "read"
                                    ? "#fea116"
                                    : "#6c757d",
                              color: "#fff",
                            }}
                          >
                            {msg.status}
                          </span>
                        </div>

                        {/* ACTIONS */}
                        <div className="d-flex justify-content-end gap-2 mt-3">
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="btn btn-primary"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted">No messages found</p>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <NavLink to="/contact">
            <button className="btn btn-primary px-5 py-3">contact us</button>
          </NavLink>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default MessagesClient;
