import React, { useContext, useEffect, useState } from "react";
import { useRef, useMemo } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { NavLink, Link, useNavigate, useParams } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/Auth";
import { apiUrl, fileUrl } from "../../http";
import { token } from "../../http";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

const Edit = ({ placeholder }) => {
  const { logout } = useContext(AuthContext);

  const editor = useRef(null);

  const navigate = useNavigate();

  const params = useParams();

  const [content, setContent] = useState("");

  const [menu, setMenu] = useState({});

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "content",
    }),
    [placeholder],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // fetch le menu
  useEffect(() => {
    const fetchMenu = async () => {
      const res = await fetch(apiUrl + "admin/menu/" + params.id, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });

      const result = await res.json();

      if (result.status) {
        const m = result.data.menu;

        setMenu(m);
        setContent(m.description || "");
        setPreview(m.image); // image depuis backend

        reset({
          name: m.name,
          price: m.price,
          category: m.category,
        });
      }
    };

    fetchMenu();
  }, []);
  // submit du nouveau menu
  const onSubmit = async (data) => {
    try {
      let imageId = null;

      // IMAGE UPLOAD
      if (imageFile) {
        const formData = new FormData();

        formData.append("image", imageFile);

        const uploadRes = await fetch(apiUrl + "temp-images", {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
          body: formData,
        });

        const uploadResult = await uploadRes.json();

        console.log(uploadResult);

        if (!uploadRes.ok || !uploadResult.status) {
          toast.error("Image upload failed");
          return;
        }

        imageId = uploadResult.data.id;
      }

      // donnes du menu
      const menuData = {
        ...data,
        description: content,
        imageId: imageFile ? imageId : null,
      };

      // UPDATE menu
      const res = await fetch(apiUrl + "admin/menu/" + params.id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify(menuData),
      });

      const result = await res.json();

      console.log(result);

      if (res.ok && result.status === true) {
        toast.success("Menu updated successfully");

        navigate("/admin/menu");
      } else {
        toast.error(result.message || "Something went wrong");
      }
    } catch (err) {
      console.log(err);

      toast.error("Server error");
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
            {/* CONTENT */}
            <div className="col-lg-9 col-md-8 p-4">
              <div className="card-premium no-hover p-3 d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0 text-primary">Edit Menu</h4>

                <Link to="/admin/menu">
                  <button className="btn btn-primary">BACK</button>
                </Link>
              </div>

              <div className="card-premium p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* NAME */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-primary">
                      Name
                    </label>

                    <input
                      {...register("name", {
                        required: "This field is required",
                      })}
                      type="text"
                      placeholder="Name"
                      className={`form-control ${
                        errors.name ? "is-invalid" : ""
                      }`}
                    />

                    {errors.name && (
                      <p className="invalid-feedback">{errors.name.message}</p>
                    )}
                  </div>

                  {/* DESCRIPTION */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-primary">
                      Short Description
                    </label>

                    <JoditEditor
                      ref={editor}
                      value={content}
                      config={config}
                      tabIndex={1}
                      onBlur={(newContent) => setContent(newContent)}
                      onChange={(newContent) => setContent(newContent)}
                    />
                  </div>

                  {/* PRICE */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-primary">
                      Price
                    </label>

                    <input
                      {...register("price", {
                        required: "This field is required",
                      })}
                      type="number"
                      placeholder="Price"
                      className={`form-control ${
                        errors.price ? "is-invalid" : ""
                      }`}
                    />

                    {errors.price && (
                      <p className="invalid-feedback">{errors.price.message}</p>
                    )}
                  </div>

                  {/* CATEGORY */}
                  <div className="mb-4">
                    <label className="form-label fw-medium text-primary">
                      Category
                    </label>

                    <select className="form-select" {...register("category")}>
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                    </select>
                  </div>

                  {/* IMAGE */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-primary">
                      Image
                    </label>

                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        setImageFile(file);

                        if (file) {
                          setPreview(URL.createObjectURL(file));
                        }
                      }}
                    />
                    {preview && (
                      <img
                        src={
                          imageFile
                            ? preview
                            : fileUrl + "uploads/menu/" + preview
                        }
                        alt="menu"
                        width="120"
                        className="mt-3 rounded"
                      />
                    )}
                  </div>

                  {/* BUTTON */}
                  <button type="submit" className="btn btn-primary">
                    UPDATE MENU
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Edit;
