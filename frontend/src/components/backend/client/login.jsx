import { Link, useNavigate } from "react-router-dom";
import Header from "../../common/Header.jsx";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../context/Auth.jsx";

const Login = () => {
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    console.log("FORM SUBMITTED", data);

    const res = await fetch("http://localhost:8000/api/user/login", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
    console.log("STATUS HTTP:", res.status);

    const result = await res.json();
    console.log("RESULT:", result);
    console.log(result);
    if (result.status === false) {
      toast.error(result.message);
    } else {
      const userInfo = {
        token: result.data.token,
      };

      localStorage.setItem("userInfo", JSON.stringify(userInfo));
      login(userInfo);
      navigate("/client/profile");
    }
  };
  return (
    <>
      <Header />

      <div className="hero-header d-flex align-items-center">
        <div className="container">
          <h2 className="text-center text-white mb-4">Login</h2>

          <div className="row justify-content-center">
            <div className="col-md-5">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="p-4 shadow rounded bg-white"
              >
                <div className="mb-3">
                  <label>Email</label>
                  <input
                    {...register("email", {
                      required: "this field is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    type="email"
                    className={`form-control ${errors.email && "is-invalid"}`}
                    placeholder="Enter email"
                  />
                  {errors.email && (
                    <p className="invalid-feedback">{errors.email?.message}</p>
                  )}
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    {...register("password", {
                      required: "this field is required",
                    })}
                    type="password"
                    className={`form-control ${errors.password && "is-invalid"}`}
                    placeholder="Enter password"
                  />
                  {errors.password && (
                    <p className="invalid-feedback">
                      {errors.password?.message}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>

                <p className="text-center mt-3">
                  Don't have an account? <Link to="/register">Register</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
     
    </>
  );
};

export default Login;
