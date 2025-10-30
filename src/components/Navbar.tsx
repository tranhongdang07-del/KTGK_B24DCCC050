import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => navigate("/")}>📝 Blog Manager</h2>
      <div className="menu">
        <NavLink to="/" className="link">Trang chủ</NavLink>
        <button onClick={() => navigate("/create")} className="create-btn">
          Viết bài
        </button>
      </div>
    </nav>
  );
}
