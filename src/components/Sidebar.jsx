import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./component.css"

const Sidebar = ({ isOpen }) => {

  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user?.name) setUserName(user.name);
}, []);


  const Logout = () => {
  localStorage.removeItem("loggedInUser");
navigate("/login");

  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : " "}`}>
      <div className="profile mb-5 mt-5  text-center text-capitalize">
        <h2>{userName}</h2>
      </div>

      <ul className="mt-5 gap-5  p-3">
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/income">Income</NavLink></li>
        <li><NavLink to="/expense">Expense</NavLink></li>
      </ul>

      <button className="logout-btn  px-5 mt-3" onClick={Logout}>Logout</button>
    </aside>
  );
};

export default Sidebar;
