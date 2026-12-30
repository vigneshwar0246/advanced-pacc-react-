
import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/home" className="navbar-logo">
        <img src="/logo.png" alt="7MINS Logo" />
      </Link>

      <nav className="navbar-links">
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

      <button className="navbar-logout" onClick={logout}>
        LOG OUT
      </button>
    </header>
  );
}

export default Navbar;
