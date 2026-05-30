import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors";
import Specialisations from "./pages/Specialisations";
import Hospitals from "./pages/Hospitals";
import Appointments from "./pages/Appointments";
// ➕ IMPORTED: New administration credentials profile setup panel
import UserCredentialsManager from "./pages/UserCredentialsManager";

import "./App.css"; 

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // ==========================================
  // INITIALIZE SESSION MONITORING
  // ==========================================
  useEffect(() => {
    const activeSessionUser = localStorage.getItem("carezio_user");
    if (activeSessionUser) {
      setUser(JSON.parse(activeSessionUser));
    }
    setCheckingAuth(false);
  }, []);

  // ==========================================
  // DISCONNECT PROFILE SESSION
  // ==========================================
  const handleLogout = () => {
    localStorage.removeItem("carezio_token");
    localStorage.removeItem("carezio_user");
    setUser(null);
  };

  // Prevent UI flashing during auth evaluation
  if (checkingAuth) {
    return (
      <div style={{ display: "flex", height: "100vh", alignItems: "center", justifyContent: "center", backgroundColor: "#f8fafc", color: "#64748b", fontFamily: "inherit" }}>
        <h3>Initializing CareZio Engine Gateway...</h3>
      </div>
    );
  }

  // Intercept view and demand authorization if no session exists
  if (!user) {
    return <Login onLoginSuccess={(authenticatedUser) => setUser(authenticatedUser)} />;
  }

  return (
    <BrowserRouter>
      <div className="dashboard-container">

        {/* Left Sidebar Layout */}
        <aside className="sidebar">
          <Sidebar />
        </aside>

        {/* Main Application Stream */}
        <main className="main-content">
          
          {/* Top Navbar Section */}
          <header className="top-navbar">
            <div className="search-wrapper">
              <input 
                type="text" 
                placeholder="Search patients, visits, doctors..." 
                className="search-input"
              />
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              {/* Dynamic User Profile Area */}
              <div className="profile-section">
                <div className="profile-info">
                  <p className="profile-name">{user.name}</p>
                  <p className="profile-role" style={{ textTransform: "capitalize" }}>
                    {user.role} Account
                  </p>
                </div>
                
                {/* Fallback avatar ring */}
                <div className="profile-avatar" style={{ display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#eff6ff", color: "#2563eb" }}>
                  <User size={16} />
                </div>
              </div>

              {/* Functional System Log Out Trigger */}
              <button 
                onClick={handleLogout}
                title="Disconnect Gateway"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#f1f5f9",
                  border: "none",
                  padding: "8px",
                  borderRadius: "10px",
                  color: "#64748b",
                  cursor: "pointer",
                  transition: "all 0.15s"
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = "#fee2e2"; e.currentTarget.style.color = "#dc2626"; }}
                onMouseOut={(e) => { e.currentTarget.style.background = "#f1f5f9"; e.currentTarget.style.color = "#64748b"; }}
              >
                <LogOut size={18} />
              </button>
            </div>
          </header>
          
          {/* Main Floating Rounded Canvas Container */}
          <div className="canvas-card">
            <Routes>
              {/* Base Fallback View Routes */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/appointments" element={<Appointments />} />
              
              {/* Context-Driven Operational Role Access Guards */}
              <Route 
                path="/doctors" 
                element={user.role === "admin" || user.role === "clinic" ? <Doctors /> : <Navigate to="/" />} 
                />
              <Route 
                path="/specialisations" 
                element={user.role === "admin" ? <Specialisations /> : <Navigate to="/" />} 
                />
              <Route 
                path="/hospitals" 
                element={user.role === "admin" ? <Hospitals /> : <Navigate to="/" />} 
                />

              {/* ➕ ADDED: Protected Admin Route for the Credentials Manager panel */}
              <Route 
                path="/credentials-manager" 
                element={user.role === "admin" ? <UserCredentialsManager /> : <Navigate to="/" />} 
              />

              {/* Wildcard Route Interception */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>

        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;