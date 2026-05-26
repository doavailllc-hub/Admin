// src/pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { ShieldAlert, User, Building2, Lock, Mail } from "lucide-react";

function Login({ onLoginSuccess }) {
  const [role, setRole] = useState("admin"); // 'admin' | 'clinic' | 'doctor'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email: email.trim().toLowerCase(), // Sanitize input string casing
        password,
        role: role.toLowerCase(),          // Ensure uniform lowercase matching
      });

      // Save access privileges safely to localStorage
      localStorage.setItem("carezio_token", res.data.token);
      localStorage.setItem("carezio_user", JSON.stringify(res.data.user));

      // Bubble up state to parent App component
      if (onLoginSuccess) {
        onLoginSuccess(res.data.user);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Authentication gateway connection timed out.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", backgroundColor: "#f8fafc", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "24px", padding: "40px", width: "400px", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}>
        
        {/* Portal Header branding */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", margin: 0 }}>CareZio Hub</h2>
          <p style={{ fontSize: "14px", color: "#64748b", marginTop: "6px" }}>Select systemic clearance level profile</p>
        </div>

        {/* Professional Segmented Control Tab Switcher */}
        <div style={{ display: "flex", background: "#f1f5f9", padding: "4px", borderRadius: "12px", marginBottom: "24px" }}>
          <button
            type="button"
            onClick={() => setRole("admin")}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "10px 0", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", backgroundColor: role === "admin" ? "#ffffff" : "transparent", color: role === "admin" ? "#2563eb" : "#64748b", boxShadow: role === "admin" ? "0 2px 4px rgba(0,0,0,0.04)" : "none" }}
          >
            <ShieldAlert size={15} /> Admin
          </button>
          <button
            type="button"
            onClick={() => setRole("clinic")}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "10px 0", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", backgroundColor: role === "clinic" ? "#ffffff" : "transparent", color: role === "clinic" ? "#2563eb" : "#64748b", boxShadow: role === "clinic" ? "0 2px 4px rgba(0,0,0,0.04)" : "none" }}
          >
            <Building2 size={15} /> Clinic
          </button>
          <button
            type="button"
            onClick={() => setRole("doctor")}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "10px 0", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.2s", backgroundColor: role === "doctor" ? "#ffffff" : "transparent", color: role === "doctor" ? "#2563eb" : "#64748b", boxShadow: role === "doctor" ? "0 2px 4px rgba(0,0,0,0.04)" : "none" }}
          >
            <User size={15} /> Doctor
          </button>
        </div>

        {error && (
          <div style={{ backgroundColor: "#fef2f2", color: "#dc2626", padding: "12px 14px", borderRadius: "10px", fontSize: "13px", fontWeight: 500, marginBottom: "20px", border: "1px solid #fee2e2" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          
          {/* Identity input card setup */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>System ID Email</label>
            <div style={{ position: "relative" }}>
              <Mail size={16} style={{ position: "absolute", left: "14px", top: "13px", color: "#94a3b8" }} />
              <input
                type="email"
                required
                placeholder="name@carezio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: "100%", padding: "11px 14px 11px 40px", boxSizing: "border-box", border: "1px solid #cbd5e1", borderRadius: "10px", fontSize: "14px", outline: "none", color: "#1e293b" }}
              />
            </div>
          </div>

          {/* Secure validation element wrapper */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>Access Token Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={16} style={{ position: "absolute", left: "14px", top: "13px", color: "#94a3b8" }} />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "100%", padding: "11px 14px 11px 40px", boxSizing: "border-box", border: "1px solid #cbd5e1", borderRadius: "10px", fontSize: "14px", outline: "none", color: "#1e293b" }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ width: "100%", padding: "12px", border: "none", borderRadius: "10px", background: "#2563eb", color: "#ffffff", fontSize: "14px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", marginTop: "8px", transition: "background 0.2s" }}
          >
            {loading ? "Verifying Matrix Secure Handshake..." : `Sign In to ${role.charAt(0).toUpperCase() + role.slice(1)} Panel`}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;