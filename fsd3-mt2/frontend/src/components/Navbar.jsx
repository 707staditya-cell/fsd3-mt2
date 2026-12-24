import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">C</span>
          <span>CampusCare</span>
        </NavLink>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/submit">Submit Complaint</NavLink>
          <NavLink to="/complaints">All Complaints</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
