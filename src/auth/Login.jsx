import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import sideImg from "../images/istockphoto-1149316200-612x612.jpg";
import "../components/component.css"

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmail(value);
    }

    if (name === "password") {
      setPassword(value);
    }
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (email === "" || password === "") {
      setMsg("Please fill all fields");
      return;
    }

    // get users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // find matching user
    const userFound = users.find(
      (u) => u.email === email && u.password === password
    );

   if (userFound) {
  // save current logged in user
  localStorage.setItem("loggedInUser", JSON.stringify(userFound));

  alert("Login Successfully 🎉");
  setMsg("Login Successful");
  navigate("/dashboard");
}
 else {
      setMsg("Invalid email or password");
    }
  };

  return (
    <div className="container py-5 form">
      <div className="row d-flex align-items-center g-4">
        
        <div className="col-md-6">
          <h1 className="fw-bold fs-2">Welcome Back</h1>
          <p>Please enter your details to login</p>

          <p className="text-danger">{msg}</p>

          <form onSubmit={handleSubmit}>
            
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={password}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>

          <p className="mt-3">
            Don’t have an account?
            <NavLink to="/signup" className="ms-1">
              Sign Up
            </NavLink>
          </p>
        </div>

        <div className="col-md-6 text-center">
          <img src={sideImg} alt="Login" className="img-fluid rounded" />
        </div>
      </div>
    </div>
  );
};

export default Login;
