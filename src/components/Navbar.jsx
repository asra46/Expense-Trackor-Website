import React from "react";
import "./component.css";

const Navbar = () => {

  const toggleSidebar = () => {
    const sidebar = document.querySelector(".sidebar");
    sidebar?.classList.toggle("open");
  };

  return (
    <nav className="navbar bg-primary p-2 nav fixed-top">

      {/* MENU BUTTON (mobile + tablet only) */}
      <button
        className="menu-btn"
        onClick={toggleSidebar}
      >
        ☰
      </button>

      <h2 className="text-white fw-light  px-5">Expense Tracker</h2>
    </nav>
  );
};

export default Navbar;
