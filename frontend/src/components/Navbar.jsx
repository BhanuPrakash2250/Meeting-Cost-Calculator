import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="logo-circle">M</div>
        <div>
          <h2>MeetCost AI</h2>
          <p>Smart Meeting Cost Calculator</p>
        </div>
      </div>

      <div className="nav-links">
        <a href="/">Dashboard</a>
        <a href="/">Analytics</a>
        <a href="/">Reports</a>
      </div>

      <button className="nav-btn">Get Started</button>
    </nav>
  );
};

export default Navbar;