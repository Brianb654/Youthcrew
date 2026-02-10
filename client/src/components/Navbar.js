import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ isAdminLoggedIn, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    onLogout();
    navigate("/admin");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-left">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <h2 className="navbar-logo">YouthCrew</h2>
        </Link>
      </div>

      {/* Links */}
      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/announcements" onClick={() => setMenuOpen(false)}>Announcements</Link>
        <Link to="/members" onClick={() => setMenuOpen(false)}>Members</Link>
        <Link to="/wheelspin" onClick={() => setMenuOpen(false)}>Wheelspin</Link>
        <Link to="/users" onClick={() => setMenuOpen(false)}>Users</Link>

        {/* Admin / Dashboard */}
        {isAdminLoggedIn ? (
          <Link to="/admin/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        ) : (
          <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
        )}
      </div>

      {/* Logout button (top-right) */}
      {isAdminLoggedIn && (
        <div className="navbar-right">
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </nav>
  );
};

export default Navbar;
