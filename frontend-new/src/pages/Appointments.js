import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Check, Clock, Play, Ban } from "lucide-react";
import ConsultationPage from "./ConsultationPage"; 
import "../App.css"; 

function Appointments() {
  const API = "http://localhost:5000";

  // Read systemic session context parameters cleanly
  const currentUser = JSON.parse(localStorage.getItem("carezio_user")) || { role: "admin", id: null };
  const { role, id } = currentUser;
  const isDoctor = role === "doctor";

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Tracks the full active appointment object for consultation
  const [activeAppointment, setActiveAppointment] = useState(null);

  const [form, setForm] = useState({
    patient_name: "",
    age: "",
    phone_number: "",
    place: "",
    booking_date: "",
    booking_time: "",
    doctor_id: "",
    status: "Pending"
  });

  const loadAppointments = async () => {
    try {
      setLoading(true);
      let res;
      if (isDoctor && id) {
        res = await axios.get(`${API}/doctor/appointments/${id}`);
      } else {
        res = await axios.get(`${API}/appointments`);
      }
      setAppointments(res.data);
    } catch (err) {
      console.log("Error loading appointments pipeline:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadDoctors = async () => {
    try {
      const res = await axios.get(`${API}/doctors`);
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadAppointments();
    loadDoctors();
  }, [role, id]);

  const addAppointment = async () => {
    try {
      await axios.post(`${API}/add-appointment`, form);
      setForm({
        patient_name: "",
        age: "",
        phone_number: "",
        place: "",
        booking_date: "",
        booking_time: "",
        doctor_id: "",
        status: "Pending"
      });
      setIsModalOpen(false);
      loadAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteAppointment = async (apptId) => {
    try {
      await axios.delete(`${API}/appointment/${apptId}`);
      loadAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (apptId, action) => {
    try {
      await axios.post(`${API}/appointment/${apptId}/${action}`);
      loadAppointments(); 
    } catch (err) {
      console.log(`Error updating status to ${action}:`, err);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case "consult": return "badge-consult"; 
      case "done": return "badge-arrived"; 
      case "hold": return "badge-hold";   
      case "cancel": return "badge-booked";       
      default: return "badge-pending";      
    }
  };

  // Switch context cleanly if an active consultation session object is loaded
  if (activeAppointment) {
    return (
      <ConsultationPage 
        selectedAppointment={activeAppointment} 
        onBack={() => {
          setActiveAppointment(null);
          loadAppointments(); 
        }} 
      />
    );
  }

  return (
    <div className="appointments-page-content">

      <div className="canvas-header">
        <h1 className="canvas-title">Appointments</h1>
        {!isDoctor && (
          <button className="btn-add-action" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            Add Appointment
          </button>
        )}
      </div>

      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Doctor Name</th>
              <th>Booking Date</th>
              <th>Time Slot</th>
              <th>Token</th>
              <th>Status</th>
              <th style={{ textAlign: "right", paddingRight: "40px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="9" style={{ textAlign: "center", padding: "32px", color: "#64748b" }}>
                  Loading appointments data pipeline...
                </td>
              </tr>
            ) : appointments.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: "center", padding: "32px", color: "#94a3b8" }}>
                  No active medical appointments recorded for this metric block.
                </td>
              </tr>
            ) : (
              appointments.map((a) => {
                const isLocked = a.status === "Done" || a.status === "Cancel";

                return (
                  // ✅ FIXED: Using unique assignment table primary key instead of strings
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600, color: "#0f172a" }}>{a.patient_name}</td>
                    <td>{a.age || "—"}</td>
                    <td style={{ color: "#64748b" }}>{a.phone_number}</td>
                    <td style={{ fontWeight: 500 }}>{a.doctor_name || "Unassigned"}</td>
                    <td>{a.booking_date}</td>
                    <td>
                      <span style={{ background: "#f1f5f9", padding: "4px 8px", borderRadius: "6px", fontSize: "13px", fontWeight: 500 }}>
                        {a.booking_time}
                      </span>
                    </td>
                    <td>
                      <code style={{ background: "#eff6ff", color: "#2563eb", padding: "2px 6px", borderRadius: "4px", fontWeight: "bold" }}>
                        {a.token_number || "—"}
                      </code>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(a.status)}`}>
                        • {a.status}
                      </span>
                    </td>

                    <td>
                      <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end", alignItems: "center" }}>
                        
                        <button
                          onClick={async () => {
                            // 1. Fire status transaction tracking update cleanly to backend 
                            await updateStatus(a.id, "consult");
                            
                            // 2. ✅ FIXED: Pass object mapping safely containing database keys (patient_id, doctor_id)
                            setActiveAppointment({
                              ...a,
                              patient_id: a.patient_id, 
                              doctor_id: a.doctor_id || id
                            });
                          }}
                          disabled={isLocked || a.status === "Consult"}
                          style={{ background: a.status === "Consult" ? "#93c5fd" : "#2563eb", color: "#fff", padding: "6px 12px", borderRadius: "6px", border: "none", cursor: isLocked ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "600" }}
                        >
                          <Play size={12} />
                          Consult
                        </button>

                        <button
                          onClick={() => updateStatus(a.id, "done")}
                          disabled={isLocked}
                          style={{ background: isLocked ? "#cbd5e1" : "#16a34a", color: "#fff", padding: "6px 12px", borderRadius: "6px", border: "none", cursor: isLocked ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "600" }}
                        >
                          <Check size={12} />
                          Done
                        </button>

                        <button
                          onClick={() => updateStatus(a.id, "hold")}
                          disabled={isLocked || a.status === "Hold"}
                          style={{ background: a.status === "Hold" ? "#fdb274" : "#ea580c", color: "#fff", padding: "6px 12px", borderRadius: "6px", border: "none", cursor: isLocked ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "600" }}
                        >
                          <Clock size={12} />
                          Hold
                        </button>

                        <button
                          onClick={() => updateStatus(a.id, "cancel")}
                          disabled={isLocked}
                          style={{ background: isLocked ? "#cbd5e1" : "#dc2626", color: "#fff", padding: "6px 12px", borderRadius: "6px", border: "none", cursor: isLocked ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: "600" }}
                        >
                          <Ban size={12} />
                          Cancel
                        </button>

                        {!isDoctor && (
                          <button
                            onClick={() => deleteAppointment(a.id)}
                            style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer", marginLeft: "4px", padding: "4px" }}
                            title="Delete Permanently"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL OPEN BLOCK */}
      {isModalOpen && !isDoctor && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Appointment</h3>
              <p>Schedule a patient slot directly into the queue system.</p>
            </div>
            <div className="modal-grid">
              <div className="input-group">
                <label>Patient Name</label>
                <input value={form.patient_name} onChange={(e) => setForm({ ...form, patient_name: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Age</label>
                <input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Phone Number</label>
                <input value={form.phone_number} onChange={(e) => setForm({ ...form, phone_number: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Place</label>
                <input value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Booking Date</label>
                <input type="date" value={form.booking_date} onChange={(e) => setForm({ ...form, booking_date: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Booking Time</label>
                <input type="time" value={form.booking_time} onChange={(e) => setForm({ ...form, booking_time: e.target.value })} />
              </div>
              <div className="input-group full-width">
                <label>Assign Primary Medical Officer</label>
                <select value={form.doctor_id} onChange={(e) => setForm({ ...form, doctor_id: e.target.value })}>
                  <option value="">Select Doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>Dr. {d.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="btn-save" onClick={addAppointment} disabled={!form.patient_name || !form.doctor_id}>Save Appointment</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Appointments;