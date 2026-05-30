// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUserMd,
  FaHospital,
  FaClinicMedical,
  FaShieldAlt,
  FaThLarge,
  FaCalendarCheck,
  FaKey
} from "react-icons/fa";
import logo from "../assets/logo.png";

function Sidebar() {
  // Retrieve the logged-in user's session data
  const currentUser = JSON.parse(localStorage.getItem("carezio_user")) || { role: "user" };
  const isDoctor = currentUser.role === "doctor";
  const isAdmin = currentUser.role === "admin";

  return (
    <>
      {/* 1. Sidebar Top Logo Container */}
      <div className="sidebar-logo">
        <img src={logo} alt="CareZio Logo" className="logo-img" style={{ maxHeight: "40px", objectFit: "contain" }} />
      </div>

      {/* 2. Modern Grouped Navigation Menu Wrapper */}
      <nav className="sidebar-menu">
        <div>
          <p className="menu-group-title">Main Menu</p>
          <ul className="menu-list">
            
            {/* Visible to EVERYONE (Admin, Clinic, Doctor) */}
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
                end
              >
                <FaThLarge size={16} />
                <span>Dashboard</span>
              </NavLink>
            </li>

            {/* Visible to EVERYONE (Admin, Clinic, Doctor) */}
            <li>
              <NavLink 
                to="/appointments" 
                className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
              >
                <FaCalendarCheck size={16} />
                <span>Appointments</span>
              </NavLink>
            </li>

            {/* 🔒 HIDDEN FOR DOCTORS: Only Admin and Clinic can see these */}
            {!isDoctor && (
              <>
                <li>
                  <NavLink 
                    to="/doctors" 
                    className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
                  >
                    <FaUserMd size={16} />
                    <span>Doctors</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink 
                    to="/hospitals" 
                    className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
                  >
                    <FaHospital size={16} />
                    <span>Hospitals</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink 
                    to="/specialisations" 
                    className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
                  >
                    <FaClinicMedical size={16} />
                    <span>Specializations</span>
                  </NavLink>
                </li>

                <li>
                  <NavLink 
                    to="/insurance" 
                    className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
                  >
                    <FaShieldAlt size={16} />
                    <span>Insurance</span>
                  </NavLink>
                </li>
              </>
            )}

            {/* 🔐 ADMIN ACCESSIBLE ONLY */}
            {isAdmin && (
              <li>
                <NavLink 
                  to="/credentials-manager" 
                  className={({ isActive }) => `menu-item-link ${isActive ? 'active' : ''}`}
                >
                  <FaKey size={14} />
                  <span>Credentials</span>
                </NavLink>
              </li>
            )}

          </ul>
        </div>
      </nav>
    </>
  );
}

export default Sidebar;