import { Link, useNavigate } from "react-router-dom";
import Header from "../../common/Header.jsx";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    const res = await fetch("http://localhost:8000/api/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (result.status === false) {
      toast.error(result.message);
    } else {
      toast.success("Registered successfully");

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    }
  };

  return (
    <>
      <Header />

      <div className="hero-header d-flex align-items-center">
        <div className="container">
          <h2 className="text-center text-white mb-4">Register</h2>

          <div className="row justify-content-center">
            <div className="col-md-5">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-4 shadow rounded bg-white"
              >
                <div className="mb-3">
                  <label>Name</label>
                  <input
                    {...register("name", { required: "Name required" })}
                    className={`form-control ${errors.name && "is-invalid"}`}
                  />
                  {errors.name && (
                    <p className="invalid-feedback">{errors.name.message}</p>
                  )}
                </div>

                <div className="mb-3">
                  <label>Email</label>
                  <input
                    {...register("email", {
                      required: "Email required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email",
                      },
                    })}
                    className={`form-control ${errors.email && "is-invalid"}`}
                  />
                  {errors.email && (
                    <p className="invalid-feedback">{errors.email.message}</p>
                  )}
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    {...register("password", { required: "Password required" })}
                    className={`form-control ${errors.password && "is-invalid"}`}
                  />
                  {errors.password && (
                    <p className="invalid-feedback">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <button className="btn btn-primary w-100">Register</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
