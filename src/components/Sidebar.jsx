import React from "react";
import { FaUser, FaFileAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="profile-section">
        <img
          src="https://i.pravatar.cc/100"
          alt="Profile"
          className="profile-pic"
        />
        <h4 className="name">Sophia Carter</h4>
      </div>
      <ul className="menu">
        <li>
          <Link to="/authordashboard/profile">
            <FaUser className="icon" /> Profile
          </Link>
        </li>
        <li>
          <Link to="/authordashboard/articles">
            <FaFileAlt className="icon" /> My Articles
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
