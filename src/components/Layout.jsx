import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {

  const [open, setOpen] = useState(false);

  return (
    <div className="page-wrapper">
      <Navbar toggleSidebar={() => setOpen(!open)} />
      <Sidebar isOpen={open} />

      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

export default Layout;
