import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Building2 } from "lucide-react";
import "../App.css";

function Hospitals() {
  const API = "http://localhost:5000";

  const [hospitals, setHospitals] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    location: "",
    image: "",
    description: ""
  });

  const loadHospitals = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/hospitals`);
      setHospitals(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHospitals();
  }, []);

  const addHospital = async () => {
    try {
      await axios.post(`${API}/add-hospital`, form);

      setForm({
        name: "",
        location: "",
        image: "",
        description: ""
      });

      setIsModalOpen(false);
      loadHospitals();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteHospital = async (id) => {
    try {
      await axios.delete(`${API}/hospital/${id}`);
      loadHospitals();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="hospitals-page-content">

      {/* 1. CANVAS SECTION HEADER */}
      <div className="canvas-header">
        <h1 className="canvas-title">Hospitals Directory</h1>
        <button className="btn-add-action" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          Add Hospital
        </button>
      </div>

      {/* 2. OVERHAULED DATA TABLE FRAME */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: "80px" }}>Thumbnail</th>
              <th>Hospital Name</th>
              <th>Location / Region</th>
              <th style={{ maxWidth: "350px" }}>Operational Description</th>
              <th style={{ textAlign: "right", paddingRight: "24px", width: "80px" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                  Loading partner medical facilities...
                </td>
              </tr>
            ) : hospitals.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "32px", color: "#94a3b8" }}>
                  No medical centers or clinics currently mapped inside the engine database.
                </td>
              </tr>
            ) : (
              hospitals.map((hospital) => (
                <tr key={hospital.id}>
                  
                  {/* Rounded Complex Avatar or Icon Fallback Box */}
                  <td>
                    {hospital.image ? (
                      <img
                        src={hospital.image}
                        className="profile-avatar"
                        style={{ width: "42px", height: "42px", borderRadius: "10px", objectFit: "cover", display: "block" }}
                        alt=""
                        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                      />
                    ) : null}
                    <div 
                      className="profile-avatar-fallback"
                      style={{ 
                        width: "42px", 
                        height: "42px", 
                        borderRadius: "10px", 
                        backgroundColor: "#f1f5f9", 
                        color: "#64748b", 
                        display: hospital.image ? "none" : "flex", 
                        alignItems: "center", 
                        justifyContent: "center" 
                      }}
                    >
                      <Building2 size={18} />
                    </div>
                  </td>

                  <td style={{ fontWeight: 600, color: "#0f172a" }}>{hospital.name}</td>
                  <td style={{ color: "#2563eb", fontWeight: 500 }}>{hospital.location}</td>
                  <td style={{ maxWidth: "350px", color: "#64748b", fontSize: "13px", lineHeight: "1.5" }}>
                    {hospital.description || <span style={{ fontStyle: "italic", color: "#cbd5e1" }}>No summary provided</span>}
                  </td>

                  {/* Table Actions Trigger Alignment */}
                  <td style={{ textAlign: "right", paddingRight: "16px" }}>
                    <button
                      className="action-pill-btn btn-delete"
                      onClick={() => deleteHospital(hospital.id)}
                      title="Remove Facility Record"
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

      {/* 3. MODERNIZED CAREZIO FORM OVERLAY MODAL */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>Register Partner Facility</h3>
              <p>Map structural complex locations directly into the global operations registry.</p>
            </div>

            <div className="modal-grid">
              
              <div className="input-group full-width">
                <label>Hospital Hub Name</label>
                <input
                  placeholder="e.g. City Central Medical Center"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="input-group full-width">
                <label>Regional Location Address</label>
                <input
                  placeholder="e.g. Ernakulam, Kerala"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>

              <div className="input-group full-width">
                <label>Exterior Cover Photo URL</label>
                <input
                  placeholder="https://example.com/building-facade.jpg"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>

              <div className="input-group full-width">
                <label>Facility Infrastructure Description Summary</label>
                <textarea
                  rows="4"
                  style={{
                    padding: "10px 14px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "10px",
                    fontSize: "14px",
                    outline: "none",
                    color: "#1e293b",
                    fontFamily: "inherit",
                    resize: "vertical"
                  }}
                  placeholder="Outline specialties, department blocks, structural tiers or emergency trauma bed capacities..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                Cancel
              </button>
              <button
                className="btn-save"
                onClick={addHospital}
                disabled={!form.name || !form.location}
              >
                Save Facility
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Hospitals;