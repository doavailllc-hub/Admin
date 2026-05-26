import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, ShieldCheck } from "lucide-react";
import "../App.css";

function Specialisations() {
  const API = "http://localhost:5000";

  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  // LOAD DATA
  const loadSpecialisations = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/specialisations`);
      setList(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSpecialisations();
  }, []);

  // ADD
  const addSpecialisation = async () => {
    if (!name.trim()) return;

    try {
      await axios.post(`${API}/add-specialisation`, {
        name: name.trim()
      });

      setName("");
      loadSpecialisations();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE
  const deleteSpecialisation = async (id) => {
    try {
      await axios.delete(`${API}/specialisation/${id}`);
      loadSpecialisations();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="specialisations-page-content">

      {/* 1. CANVAS SECTION HEADER */}
      <div className="canvas-header" style={{ marginBottom: "16px" }}>
        <h1 className="canvas-title">Medical Specialisations</h1>
      </div>

      {/* 2. INLINE MANAGEMENT ACTION GROUP */}
      <div 
        className="inline-management-card"
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "24px",
          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.02)"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flexGrow: 1 }}>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Create New Specialty Focus
          </label>
          <input
            style={{
              padding: "10px 14px",
              border: "1px solid #cbd5e1",
              borderRadius: "10px",
              fontSize: "14px",
              outline: "none",
              color: "#1e293b",
              width: "100%",
              boxSizing: "border-box"
            }}
            placeholder="e.g. Cardiology, Pediatrics, Dermatology..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSpecialisation()}
          />
        </div>

        <button 
          className="btn-add-action" 
          onClick={addSpecialisation}
          disabled={!name.trim()}
          style={{ 
            alignSelf: "flex-end", 
            height: "41px",
            opacity: name.trim() ? 1 : 0.5,
            cursor: name.trim() ? "pointer" : "not-allowed"
          }}
        >
          <Plus size={16} />
          Add Specialty
        </button>
      </div>

      {/* 3. OVERHAULED MEDICAL DATA TABLE FRAME */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: "100px" }}>System ID</th>
              <th>Medical Department / Specialisation</th>
              <th style={{ textAlign: "right", paddingRight: "24px", width: "100px" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                  Loading category index pipeline...
                </td>
              </tr>
            ) : list.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: "center", padding: "32px", color: "#94a3b8" }}>
                  No medical specialties indexed inside this system environment block.
                </td>
              </tr>
            ) : (
              list.map((item, index) => (
                <tr key={item.id || index}>
                  
                  {/* Gray Code Badge Block for system IDs */}
                  <td>
                    <code style={{ background: "#f1f5f9", color: "#475569", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                      #{item.id || index + 1}
                    </code>
                  </td>

                  {/* Icon + Specialisation Name Alignment */}
                  <td>
                    <div style={{ display: "flex", align飲食: "center", gap: "8px", fontWeight: 600, color: "#0f172a" }}>
                      <ShieldCheck size={16} style={{ color: "#2563eb", marginTop: "1px" }} />
                      {item.name}
                    </div>
                  </td>

                  {/* Compact Table Trash Trigger Action */}
                  <td style={{ textAlign: "right", paddingRight: "16px" }}>
                    <button
                      className="action-pill-btn btn-delete"
                      onClick={() => deleteSpecialisation(item.id)}
                      title="Delete Specialty Category"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Specialisations;