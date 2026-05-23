import React, { useContext, useEffect, useState } from "react";
import { useRef, useMemo } from "react";
import Header from "/src/components/common/Header";
import Footer from "/src/components/common/footer";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { AuthContext } from "../../context/Auth";
import { apiUrl } from "../../http";
import { token } from "../../http";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

function Create({ placeholder }) {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "content",
    }),
    [placeholder],
  );
  const [imageFile, setImageFile] = useState(null);
  const [imageId, setImageId] = useState(null);
  const uploadImage = async () => {
    const formData = new FormData();
    formData.append("image", imageFile);

    const res = await fetch(apiUrl + "temp-images", {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await res.json();

    setImageId(result.data.id);
    return result.data.id;
  };
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      let imageId = null;

      // UPLOAD IMAGE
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
        console.log("UPLOAD RESULT:", uploadResult);

        if (!uploadRes.ok || !uploadResult.status) {
          toast.error("Image upload failed");
          return;
        }

        imageId = uploadResult.data.id;
      }

      // MENU DATA
      const menuData = {
        ...data,
        description: content,
        imageId,
      };

      const res = await fetch(apiUrl + "admin/menu", {
        method: "POST",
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
        toast.success("Menu created successfully");
        navigate("/admin/menu");
      } else {
        toast.error(result.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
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
                <h4 className="fw-bold mb-0 text-primary">Create Menu</h4>

                <Link to="/admin/menu">
                  <button className="btn btn-primary">BACK</button>
                </Link>
              </div>

              <div className="card-premium p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* NAME */}
                  <div className="mb-3">
                    <label
                      htmlFor=""
                      className="form-label fw-medium text-primary"
                    >
                      Name
                    </label>

                    <input
                      {...register("name", {
                        required: "this field is required",
                      })}
                      type="text"
                      placeholder="Name"
                      className={`form-control ${errors.name && "is-invalid"}`}
                    />
                    {errors.name && (
                      <p className="invalid-feedback">{errors.name?.message}</p>
                    )}
                  </div>

                  {/* SHORT DESCRIPTION */}
                  <div className="mb-3">
                    <label
                      htmlFor=""
                      className="form-label fw-medium text-primary"
                    >
                      Short Description
                    </label>

                    <JoditEditor
                      ref={editor}
                      value={content}
                      config={config}
                      tabIndex={1} // tabIndex of textarea
                      onBlur={(newContent) => setContent(newContent)} // preferred to use only this option to update the content for performance reasons
                      onChange={(newContent) => setContent(newContent)}
                    />

                    {errors.description && (
                      <p className="invalid-feedback">
                        {errors.description?.message}
                      </p>
                    )}
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor=""
                      className="form-label fw-medium text-primary"
                    >
                      Price
                    </label>

                    <input
                      placeholder="price"
                      {...register("price", {
                        required: "this field is required",
                      })}
                      type="number"
                      className={`form-control ${errors.price && "is-invalid"}`}
                    ></input>
                    {errors.price && (
                      <p className="invalid-feedback">
                        {errors.price?.message}
                      </p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor=""
                      className="form-label fw-medium text-primary"
                    >
                      Category
                    </label>

                    <select className="form-select" {...register("category")}>
                      <option>Breakfast</option>
                      <option>Lunch</option>
                      <option>Dinner</option>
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
                      className={`form-control ${errors.image && "is-invalid"}`}
                      onChange={(e) => {
                        setImageFile(e.target.files[0]);
                      }}
                    />
                  </div>

                  {/* BUTTON */}
                  <button type="submit" className="btn btn-primary">
                    SUBMIT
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
}

export default Create;
