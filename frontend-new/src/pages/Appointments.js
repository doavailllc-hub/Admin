import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Check, FastForward } from "lucide-react";
import "../App.css"; // Ensure it references the core updated stylesheet

function Appointments() {
  const API = "http://localhost:5000";

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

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
      const res = await axios.get(`${API}/appointments`);
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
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
  }, []);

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

  const deleteAppointment = async (id) => {
    try {
      await axios.delete(`${API}/appointment/${id}`);
      loadAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (id, action) => {
    try {
      if (action === "done") {
        await axios.post(`${API}/appointment/${id}/done`);
      } else if (action === "skip") {
        await axios.post(`${API}/appointment/${id}/skip`);
      }
      loadAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  // Helper helper to dynamically colour style status pills based on API data arrays
  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case "done": return "badge-arrived"; 
      case "skip": return "badge-booked";   
      default: return "badge-pending";      
    }
  };

  return (
    <div className="appointments-page-content">

      {/* 1. LAYOUT CANVAS HEADER BLOCK */}
      <div className="canvas-header">
        <h1 className="canvas-title">Appointments</h1>
        <button className="btn-add-action" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          Add Appointment
        </button>
      </div>

      {/* 2. OVERHAULED MEDICAL DATA TABLE FRAME */}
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
              <th style={{ textAlign: "right", paddingRight: "24px" }}>Actions</th>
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
              appointments.map((a) => (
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

                  {/* Operational Flow Buttons Alignment */}
                  <td>
                    <div style={{ display: "flex", gap: "4px", justifyContent: "flex-end" }}>
                      <button
                        className="action-pill-btn btn-done"
                        onClick={() => updateStatus(a.id, "done")}
                        disabled={a.status !== "Pending"}
                        title="Mark Completed"
                      >
                        <Check size={14} />
                        Done
                      </button>

                      <button
                        className="action-pill-btn btn-skip"
                        onClick={() => updateStatus(a.id, "skip")}
                        disabled={a.status !== "Pending"}
                        title="Skip Entry"
                      >
                        <FastForward size={14} />
                        Skip
                      </button>

                      <button
                        className="action-pill-btn btn-delete"
                        onClick={() => deleteAppointment(a.id)}
                        title="Delete Record"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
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
              <h3>Add Appointment</h3>
              <p>Schedule a patient slot directly into the queue system matrix.</p>
            </div>

            <div className="modal-grid">
              <div className="input-group">
                <label>Patient Name</label>
                <input
                  placeholder="Enter full name"
                  value={form.patient_name}
                  onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Age</label>
                <input
                  placeholder="Years"
                  type="number"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Phone Number</label>
                <input
                  placeholder="Contact details"
                  value={form.phone_number}
                  onChange={(e) => setForm({ ...form, phone_number: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Place</label>
                <input
                  placeholder="City/Location"
                  value={form.place}
                  onChange={(e) => setForm({ ...form, place: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Booking Date</label>
                <input
                  type="date"
                  value={form.booking_date}
                  onChange={(e) => setForm({ ...form, booking_date: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label>Booking Time</label>
                <input
                  type="time"
                  value={form.booking_time}
                  onChange={(e) => setForm({ ...form, booking_time: e.target.value })}
                />
              </div>

              <div className="input-group full-width">
                <label>Assign Primary Medical Officer</label>
                <select
                  value={form.doctor_id}
                  onChange={(e) => setForm({ ...form, doctor_id: e.target.value })}
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      Dr. {d.name} ({d.specialty || "General Medicine"})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>
                Cancel
              </button>
              <button
                className="btn-save"
                onClick={addAppointment}
                disabled={!form.patient_name || !form.doctor_id}
              >
                Save Appointment
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Appointments;