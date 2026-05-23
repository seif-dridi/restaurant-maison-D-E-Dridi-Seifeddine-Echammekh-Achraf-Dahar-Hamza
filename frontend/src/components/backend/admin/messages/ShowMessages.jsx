import React, { useContext, useEffect, useState } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { NavLink } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/Auth";
import { apiUrl, token } from "../../http";
import { toast } from "react-toastify";

function ShowMessages() {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const markAsRead = async (id) => {
    try {
      const res = await fetch(apiUrl + "messages/" + id + "/read", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      const result = await res.json();

      if (result.status) {
        toast.success("Marked as read");
        fetchMessages();
      } else {
        toast.error("Error");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server error");
    }
  };
  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?"))
      return;

    try {
      const res = await fetch(apiUrl + "messages/" + id, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      const result = await res.json();

      if (result.status) {
        toast.success("Deleted successfully");
        fetchMessages();
      } else {
        toast.error("Delete failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server error");
    }
  };

  // afficher les messages

  const fetchMessages = async () => {
    try {
      const res = await fetch(apiUrl + "admin/messages", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      if (!res.ok) {
        console.log("HTTP ERROR:", res.status);
        return;
      }

      const result = await res.json();

      console.log("MESSAGES RESULT:", result);

      setMessages(result.filter((msg) => msg.status !== "replied"));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // pour repondre

  const openReplyModal = (message) => {
    setSelectedMessage(message);
    setResponse(message.response || "");
  };

  // pour envoyer la reponse

  const sendReply = async () => {
    if (!selectedMessage) return;

    try {
      setLoading(true);

      const res = await fetch(
        apiUrl + "messages/" + selectedMessage.id + "/reply",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
          body: JSON.stringify({
            response: response,
          }),
        },
      );

      const result = await res.json();

      if (result.status) {
        toast.success("Reply sent successfully");

        setSelectedMessage(null);
        setResponse("");
        fetchMessages(); // refresh
      } else {
        toast.error("Error sending reply");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  const { logout } = useContext(AuthContext);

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
          <h2 className="text-center text-white mb-4">Messages Management</h2>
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
                      end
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
                  <FaSignOutAlt className="me-2 text-warning" />
                  LOGOUT
                </button>
              </div>
            </div>

            {/* contenu */}
            <div className="col-lg-9">
              <div className="card-premium p-4">
                <h4 className="mb-3">Messages</h4>

                <table className="table table-striped text-center">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {messages.length > 0 ? (
                      messages.map((msg) => (
                        <tr key={msg.id}>
                          <td>{msg.id}</td>
                          <td>{msg.name}</td>
                          <td>{msg.email}</td>
                          <td>
                            <span
                              className={`badge ${msg.status === "replied" ? "bg-success" : "bg-warning text-dark"}`}
                            >
                              {msg.status}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2 justify-content-center">
                              {/* Reply */}
                              <button
                                className="btn btn-primary btn-sm"
                                onClick={() => openReplyModal(msg)}
                              >
                                Reply
                              </button>

                              {/* Mark as Read */}
                              {msg.status !== "read" && (
                                <button
                                  className="btn btn-primary btn-sm"
                                  onClick={() => markAsRead(msg.id)}
                                >
                                  Read
                                </button>
                              )}

                              {/* Delete */}
                              <button
                                className="btn btn-primary btn-sm"
                                onClick={() => deleteMessage(msg.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5">No messages found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* pop up de reponse */}
      {selectedMessage && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.6)" }}
        >
          <div className="card-premium p-4 bg-white" style={{ width: "600px" }}>
            <h5>Client Message</h5>
            <p>{selectedMessage.message}</p>

            <textarea
              className="form-control"
              rows="5"
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Write reply..."
            />

            <div className="mt-3 d-flex justify-content-end gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedMessage(null)}
              >
                Cancel
              </button>

              <button
                className="btn btn-primary"
                onClick={sendReply}
                disabled={loading}
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default ShowMessages;
