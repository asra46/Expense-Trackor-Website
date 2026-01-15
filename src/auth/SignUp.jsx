import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Img from "../images/istockphoto-1299301772-612x612.jpg";
import "../components/component.css"


const SignUp = () => {
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    let newErrors = {};

    // Validation
    if (!data.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(data.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!data.password) {
      newErrors.password = "Password is required";
    } else if (data.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    // If any validation errors → stop here
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess("");
      return;
    }

    // Save data to localStorage
    const getData = JSON.parse(localStorage.getItem("users")) || [];

    // check duplicate email
    const exists = getData.find((u) => u.email === data.email);
    if (exists) {
      setErrors({ email: "Email already registered" });
      return;
    }

    const updated = [...getData, data];
    localStorage.setItem("users", JSON.stringify(updated));

    setErrors({});
    setSuccess("Signup successful 🎉 Redirecting to login...");

    // Redirect to login
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
  };

  return (
    <div className="container py-5 form">
      <div className="row d-flex align-items-center">

        {/* Left Side */}
        <div className="col-md-6">
          <h1 className="fw-bold fs-2">Create an Account</h1>
          <p>Join us today by entering your details below</p>

          {success && <p className="text-success">{success}</p>}

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                onChange={handleChange}
              />
              {errors.name && <small className="text-danger">{errors.name}</small>}
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                onChange={handleChange}
              />
              {errors.email && <small className="text-danger">{errors.email}</small>}
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                onChange={handleChange}
              />
              {errors.password && (
                <small className="text-danger">{errors.password}</small>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Sign Up
            </button>
          </form>

          <p className="mt-3">
            Already have an account?
            <NavLink to="/login" className="ms-1">
              Login
            </NavLink>
          </p>
        </div>

        {/* Right Side */}
        <div className="col-md-6 text-center">
          <img src={Img} alt="Signup" className="img-fluid rounded" />
        </div>
      </div>
    </div>
  );
};

export default SignUp;
