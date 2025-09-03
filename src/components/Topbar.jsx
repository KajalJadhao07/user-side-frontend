import React from "react";
import { useNavigate } from "react-router-dom";

function TopBar() {
  const navigate = useNavigate();
  return (
    <div className="topbar">
      <div className="topbar-left">
        <span className="topbar-logo">CIBIL<span style={{ color: "#198ae6" }}>VIEW</span></span>
      </div>
      <div className="topbar-right">
        <span
          className="topbar-avatar"
          onClick={() => navigate("/profile")}
          style={{ cursor: "pointer" }}
          title="Profile"
        >
          👤
        </span>
      </div>
    </div>
  );
}

export default TopBar;