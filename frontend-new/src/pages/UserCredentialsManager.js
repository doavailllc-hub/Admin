// src/pages/UserCredentialsManager.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { ShieldCheck, User, Building2, FlaskConical, KeyRound, Mail, AlertCircle } from "lucide-react";

function UserCredentialsManager() {
  const API = "http://localhost:5000";

  // Form states
  const [selectedRole, setSelectedRole] = useState(""); // 'admin' | 'doctor' | 'clinic' | 'lab'
  const [entities, setEntities] = useState([]);         // List for the second dropdown
  const [selectedEntityId, setSelectedEntityId] = useState(""); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI Status indicators
  const [loadingEntities, setLoadingEntities] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" }); // type: 'success' | 'error'

  // 🔄 FETCH ENTITIES DYNAMICALLY WHEN ROLE DROPDOWN CHANGES
  useEffect(() => {
    if (!selectedRole) {
      setEntities([]);
      return;
    }

    // Admin profile options are hardcoded, other roles map straight to database tracking tables
    if (selectedRole === "admin") {
      setEntities([{ id: "NEW_ADMIN", name: "Create New Master Admin Profile" }]);
      setSelectedEntityId("NEW_ADMIN");
      return;
    }

    const fetchRoleEntities = async () => {
      try {
        setLoadingEntities(true);
        setSelectedEntityId("");
        setEmail("");
        setPassword("");
        setMessage({ text: "", type: "" });

        const res = await axios.get(`${API}/api/admin/fetch-entities/${selectedRole}`);
        setEntities(res.data);
      } catch (err) {
        console.error("Failed to fetch matching options list:", err);
        setMessage({ text: "Failed to load entities for the selected role.", type: "error" });
      } finally {
        setLoadingEntities(false);
      }
    };

    fetchRoleEntities();
  }, [selectedRole]);

  // 🔄 TRIGGER SUBMIT FORM ACTION (ADD OR UPDATE HANDLER)
  const handleCredentialUpdate = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });
    setSubmitting(true);

    try {
      const payload = {
        role: selectedRole,
        entityId: selectedEntityId, // Will pass database ID or "NEW_ADMIN"
        email: email.trim().toLowerCase(),
        password: password
      };

      const res = await axios.post(`${API}/api/admin/upsert-credentials`, payload);

      setMessage({ text: res.data.message || "Credentials processed successfully!", type: "success" });
      
      // Reset input fields securely on successful updates
      setPassword("");
      if (selectedRole === "admin") setEmail("");
    } catch (err) {
      console.error("Credential manager route error:", err);
      setMessage({ 
        text: err.response?.data?.error || "Failed to communicate with authentication gateway.", 
        type: "error" 
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ padding: "32px", maxWidth: "600px", margin: "0 auto", fontFamily: "inherit" }}>
      
      {/* Configuration Section Header */}
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#0f172a", margin: 0 }}>System Credentials Manager</h1>
        <p style={{ fontSize: "14px", color: "#64748b", marginTop: "4px" }}>
          Provision or reset login emails and access tokens for decentralized platform accounts.
        </p>
      </div>

      {message.text && (
        <div style={{ 
          backgroundColor: message.type === "success" ? "#f0fdf4" : "#fef2f2", 
          color: message.type === "success" ? "#15803d" : "#dc2626", 
          padding: "14px", borderRadius: "12px", fontSize: "14px", fontWeight: 500, 
          marginBottom: "24px", border: `1px solid ${message.type === "success" ? "#bbf7d0" : "#fee2e2"}` 
        }}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleCredentialUpdate} style={{ display: "flex", flexDirection: "column", gap: "20px", background: "#ffffff", padding: "32px", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02)" }}>
        
        {/* STEP 1: SELECT SYSTEMIC SYSTEM ROLE */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>1. Select Account Clearance Level</label>
          <div style={{ position: "relative" }}>
            <select
              required
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "14px", outline: "none", backgroundColor: "#f8fafc", color: "#1e293b", cursor: "pointer" }}
            >
              <option value="">-- Choose Access Role --</option>
              <option value="admin">Master Administrator</option>
              <option value="doctor">Medical Practitioner (Doctor)</option>
              <option value="clinic">Registered Clinic Station</option>
              <option value="lab">Diagnostic Laboratory Unit</option>
            </select>
          </div>
        </div>

        {/* STEP 2: DYNAMICALLY RENDER OPTION DROPDOWN ONCE ROLE IS TARGETED */}
        {selectedRole && (
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>
              2. Assign Profile Location Identity
            </label>
            <select
              required
              disabled={loadingEntities}
              value={selectedEntityId}
              onChange={(e) => setSelectedEntityId(e.target.value)}
              style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "14px", outline: "none", backgroundColor: loadingEntities ? "#e2e8f0" : "#f8fafc", color: "#1e293b", cursor: "pointer" }}
            >
              {loadingEntities ? (
                <option>Querying operational infrastructure records...</option>
              ) : (
                <>
                  <option value="">-- Select Specific Named Profile Target --</option>
                  {entities.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </>
              )}
            </select>
          </div>
        )}

        {/* STEP 3: ASSIGN LOGISTICS INPUT ELEMENTS */}
        {selectedEntityId && (
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginTop: "10px", paddingWithTop: "16px", borderTop: "1px dashed #e2e8f0" }}>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>Set System Login Email</label>
              <div style={{ position: "relative" }}>
                <Mail size={16} style={{ position: "absolute", left: "14px", top: "15px", color: "#94a3b8" }} />
                <input
                  type="email"
                  required
                  placeholder="credential-id@carezio.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: "100%", padding: "12px 14px 12px 42px", boxSizing: "border-box", border: "1px solid #cbd5e1", borderRadius: "10px", fontSize: "14px", outline: "none" }}
                />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>Assign Access Password Token</label>
              <div style={{ position: "relative" }}>
                <KeyRound size={16} style={{ position: "absolute", left: "14px", top: "15px", color: "#94a3b8" }} />
                <input
                  type="password"
                  required
                  placeholder="Enter system access clearance password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: "100%", padding: "12px 14px 12px 42px", boxSizing: "border-box", border: "1px solid #cbd5e1", borderRadius: "10px", fontSize: "14px", outline: "none" }}
                />
              </div>
              <span style={{ fontSize: "11px", color: "#94a3b8", display: "flex", alignItems: "center", gap: "4px" }}>
                <AlertCircle size={12} /> If the account already possesses credentials, submitting this form resets them immediately.
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{ width: "100%", padding: "14px", border: "none", borderRadius: "10px", background: "#2563eb", color: "#ffffff", fontSize: "14px", fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer", marginTop: "12px", transition: "background 0.2s" }}
            >
              {submitting ? "Processing Matrix Write Updates..." : "Save & Update Profile Credentials"}
            </button>
          </div>
        )}

      </form>
    </div>
  );
}

export default UserCredentialsManager;