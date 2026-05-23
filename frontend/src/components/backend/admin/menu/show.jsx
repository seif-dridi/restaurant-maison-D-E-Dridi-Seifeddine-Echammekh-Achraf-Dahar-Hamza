import React, { useContext, useEffect, useState } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { NavLink, Link } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/Auth";
import { apiUrl } from "../../http";
import { token } from "../../http";
import { toast } from "react-toastify";

const Show = () => {
  const [menu, setMenu] = useState([]);
  const fetchMenu = async () => {
    const res = await fetch(apiUrl + "admin/menu", {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
    });

    const result = await res.json();
    setMenu(result.data.menus);
    console.log(result);
  };
  const deleteMenu = async (id) => {
    if (confirm("Are you sure you want to delete this item?")) {
      const res = await fetch(apiUrl + "admin/menu/" + id, {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      const result = await res.json();
      if (result.status == true) {
        const newMenu = menu.filter((menu) => menu.id != id);
        setMenu(newMenu);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    }

    console.log(result);
  };
  useEffect(() => {
    fetchMenu();
  }, []);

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
          <h2 className="text-center text-white mb-4">Menu Management</h2>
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
                  <FaSignOutAlt className="me-2 text-warning" /> LOGOUT
                </button>
              </div>
            </div>
            {/* contenu */}
            <div className="col-lg-9 col-md-8 p-4">
              {/* HEADER CARD */}
              <div className="card-premium no-hover p-3 d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0 text-primary">Menu</h4>

                <Link to="/admin/menu/create">
                  <button className="btn btn-primary">CREATE</button>
                </Link>
              </div>

              <div className="card-premium p-4">
                <table className="table table-striped text-center">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>PRICE</th>
                      <th>CATEGORY</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menu &&
                      menu.map((menu) => {
                        return (
                          <tr key={`menu-${menu.id}`}>
                            <td>{menu.id}</td>
                            <td>{menu.name}</td>
                            <td>{menu.price}</td>
                            <td>{menu.category}</td>
                            <td>
                              <Link to={`/admin/menu/edit/${menu.id}`}>
                                <button className="btn btn-primary me-2">
                                  Edit
                                </button>
                              </Link>

                              <Link
                                onClick={() => deleteMenu(menu.id)}
                                to={`#`}
                              >
                                <button className="btn btn-primary">
                                  Delete
                                </button>
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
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
};

export default Show;
