import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, User } from "lucide-react";
import "../App.css";

function Doctors() {
  const API = "http://localhost:5000";

  const [doctors, setDoctors] = useState([]);
  const [specialisations, setSpecialisations] = useState([]);
  const [hospitals, setHospitals] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    hospital: "",
    specialty: "",
    experience: "",
    fees: "",
    profilePicture: ""
  });

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/doctors`);
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSpecialisations = async () => {
    try {
      const res = await axios.get(`${API}/specialisations`);
      setSpecialisations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadHospitals = async () => {
    try {
      const res = await axios.get(`${API}/hospitals`);
      setHospitals(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadDoctors();
    loadSpecialisations();
    loadHospitals();
  }, []);

  const addDoctor = async () => {
    try {
      await axios.post(`${API}/add-doctor`, {
        ...form,
        experience: Number(form.experience),
        fees: Number(form.fees)
      });

      setForm({
        name: "",
        hospital: "",
        specialty: "",
        experience: "",
        fees: "",
        profilePicture: ""
      });

      setIsModalOpen(false);
      loadDoctors();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDoctor = async (id) => {
    try {
      await axios.delete(`${API}/doctor/${id}`);
      loadDoctors();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="doctors-page-content">

      {/* 1. CANVAS SECTION HEADER */}
      <div className="canvas-header">
        <h1 className="canvas-title">Doctors Roster</h1>
        <button className="btn-add-action" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          Add Doctor
        </button>
      </div>

      {/* 2. OVERHAULED MEDICAL DATA TABLE FRAME */}
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: "70px" }}>Profile</th>
              <th>Doctor Name</th>
              <th>Affiliated Hospital</th>
              <th>Medical Specialty</th>
              <th>Experience</th>
              <th>Consultation Fees</th>
              <th style={{ textAlign: "right", paddingRight: "24px" }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                  Loading registered medical practitioners...
                </td>
              </tr>
            ) : doctors.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "32px", color: "#94a3b8" }}>
                  No medical officers registered inside this roster block.
                </td>
              </tr>
            ) : (
              doctors.map((doc) => (
                <tr key={doc.id}>
                  
                  {/* Rounded Profile Avatar Logic */}
                  <td>
                    {doc.profilePicture ? (
                      <img
                        src={doc.profilePicture}
                        className="profile-avatar"
                        style={{ width: "36px", height: "36px", objectFit: "cover", display: "block" }}
                        alt=""
                        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                      />
                    ) : null}
                    <div 
                      className="profile-avatar-fallback"
                      style={{ 
                        width: "36px", 
                        height: "36px", 
                        borderRadius: "50%", 
                        backgroundColor: "#eff6ff", 
                        color: "#2563eb", 
                        display: doc.profilePicture ? "none" : "flex", 
                        alignItems: "center", 
                        justifyContent: "center" 
                      }}
                    >
                      <User size={16} />
                    </div>
                  </td>

                  <td style={{ fontWeight: 600, color: "#0f172a" }}>Dr. {doc.name}</td>
                  <td style={{ color: "#475569" }}>{doc.hospital}</td>
                  <td>
                    <span style={{ background: "#f1f5f9", padding: "4px 10px", borderRadius: "8px", fontSize: "13px", fontWeight: 500, color: "#334155" }}>
                      {doc.specialty}
                    </span>
                  </td>
                  <td style={{ color: "#64748b", fontWeight: 500 }}>{doc.experience} Years</td>
                  <td style={{ fontWeight: 600, color: "#0f172a" }}>₹{doc.fees}</td>

                  {/* Actions Column */}
                  <td style={{ textAlign: "right", paddingRight: "16px" }}>
                    <button
                      className="action-pill-btn btn-delete"
                      onClick={() => deleteDoctor(doc.id)}
                      title="Remove Doctor Profile"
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

      {/* 3. POPUP MODAL OVERLAY */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h3>Register New Doctor</h3>
              <p>Add medical practitioner credentials into the dashboard engine system.</p>
            </div>

            <div className="modal-grid">
              
              <div className="input-group full-width">
                <label>Doctor Full Name</label>
                <input
                  placeholder="e.g. Alexander Fleming"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Hospital Affiliation</label>
                <select
                  value={form.hospital}
                  onChange={(e) => setForm({ ...form, hospital: e.target.value })}
                >
                  <option value="">Select Hospital</option>
                  {hospitals.map((hospital) => (
                    <option key={hospital.id} value={hospital.name}>
                      {hospital.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>Medical Specialisation</label>
                <select
                  value={form.specialty}
                  onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                >
                  <option value="">Select Specialisation</option>
                  {specialisations.map((spec) => (
                    <option key={spec.id} value={spec.name}>
                      {spec.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>Total Experience (Years)</label>
                <input
                  type="number"
                  placeholder="e.g. 8"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Consultation Fees (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 500"
                  value={form.fees}
                  onChange={(e) => setForm({ ...form, fees: e.target.value })}
                />
              </div>

              <div className="input-group full-width">
                <label>Profile Picture URL</label>
                <input
                  placeholder="https://example.com/image.jpg"
                  value={form.profilePicture}
                  onChange={(e) => setForm({ ...form, profilePicture: e.target.value })}
                />
              </div>

            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                Cancel
              </button>
              <button
                className="btn-save"
                onClick={addDoctor}
                disabled={!form.name || !form.hospital || !form.specialty}
              >
                Save Profile
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Doctors;