import React, { useState, useEffect } from "react";
import axios from "axios";
import { ArrowLeft, Save, History, FileText, User, MapPin, Phone, Calendar, Hash } from "lucide-react";

function ConsultationPage({ selectedAppointment, onBack }) {
  const API = "http://localhost:5000";
  const [prescription, setPrescription] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [patientHistory, setPatientHistory] = useState([]);

  // ==========================================
  // ⏳ FETCH PATIENT HISTORY BY PATIENT_ID
  // ==========================================
  useEffect(() => {
    const fetchPatientHistory = async () => {
      try {
        const historyRes = await axios.get(
          `${API}/patient-history?patient_id=${selectedAppointment.patient_id}`
        );
        setPatientHistory(historyRes.data || []);
      } catch (err) {
        console.error("Error fetching patient medical logs:", err);
      }
    };
    if (selectedAppointment && selectedAppointment.patient_id) {
      fetchPatientHistory();
    }
  }, [selectedAppointment]);

  // ==========================================
  // 💾 SAVE INDEPENDENT CLINICAL PRESCRIPTION
  // ==========================================
  const handleSaveConsultation = async () => {
    try {
      await axios.post(`${API}/save-consultation/${selectedAppointment.id}`, {
        prescription: prescription,
        patient_id: selectedAppointment.patient_id, 
        doctor_id: selectedAppointment.doctor_id
      });
      alert("Consultation records saved securely inside database registry.");
      onBack(); 
    } catch (err) {
      console.error("Error distributing medical records payload:", err);
      alert("Failed to save independent prescription entry data.");
    }
  };

  return (
    <div style={{ padding: "8px", width: "100%", fontFamily: "'Inter', sans-serif", color: "#0f172a", boxSizing: "border-box" }}>
      
      {/* 1. TOP HEADER ACTION BLOCK */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button 
            onClick={onBack}
            style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "10px", borderRadius: "10px", cursor: "pointer", display: "flex", alignItems: "center", color: "#64748b", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: "24px", fontWeight: "700", letterSpacing: "-0.02em", margin: "0 0 4px 0", color: "#0f172a" }}>Consultation Room</h1>
            <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>Active Clinical Session</p>
          </div>
        </div>

        <button
          onClick={() => setShowHistory(!showHistory)}
          style={{ background: showHistory ? "#f1f5f9" : "#fff", border: "1px solid #cbd5e1", padding: "10px 20px", borderRadius: "10px", fontSize: "14px", fontWeight: "500", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", color: "#334155", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}
        >
          <History size={16} />
          {showHistory ? "Hide History Panel" : "View Patient History"}
        </button>
      </div>

      {/* 2. WIDE HORIZONTAL PATIENT BIO BANNER CARD */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "24px", marginBottom: "32px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "24px" }}>
          
          <div>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.05em", marginBottom: "6px" }}>Patient Name</div>
            <div style={{ fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px", color: "#0f172a" }}>
              <User size={16} style={{ color: "#2563eb" }} />
              {selectedAppointment.patient_name}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.05em", marginBottom: "6px" }}>Age</div>
            <div style={{ fontSize: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "8px", color: "#334155" }}>
              <Calendar size={16} style={{ color: "#64748b" }} />
              {selectedAppointment.age ? `${selectedAppointment.age} Years` : "—"}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.05em", marginBottom: "6px" }}>Contact Number</div>
            <div style={{ fontSize: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "8px", color: "#334155" }}>
              <Phone size={16} style={{ color: "#64748b" }} />
              {selectedAppointment.phone_number}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.05em", marginBottom: "6px" }}>Location / Place</div>
            <div style={{ fontSize: "16px", fontWeight: "500", display: "flex", alignItems: "center", gap: "8px", color: "#334155" }}>
              <MapPin size={16} style={{ color: "#64748b" }} />
              {selectedAppointment.place || "—"}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: "600", letterSpacing: "0.05em", marginBottom: "6px" }}>Queue Token</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "2px" }}>
              <span style={{ background: "#eff6ff", color: "#2563eb", padding: "4px 12px", borderRadius: "8px", fontWeight: "700", fontSize: "14px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Hash size={14} />
                {selectedAppointment.token_number || "0"}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. CORE PRESCRIPTION WORKSPACE GRID */}
      <div style={{ display: "flex", gap: "32px", alignItems: "flex-start", width: "100%" }}>
        
        {/* LEFT COMPONENT: RX MAIN WORKSPACE AREA */}
        <div style={{ flex: 1, background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "32px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid #f1f5f9", paddingBottom: "16px" }}>
            <FileText size={20} style={{ color: "#2563eb" }} />
            <h3 style={{ fontSize: "16px", fontWeight: "600", margin: 0, color: "#1e293b" }}>
              Clinical Notes & Diagnosis Prescription
            </h3>
          </div>
          
          <textarea
            value={prescription}
            onChange={(e) => setPrescription(e.target.value)}
            placeholder="Type clinical summary findings, symptoms observations, and medicine prescription lists here..."
            style={{ width: "100%", height: "280px", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "20px", fontSize: "15px", lineHeight: "1.6", resize: "none", outline: "none", fontFamily: "inherit", boxSizing: "border-box", color: "#334155", background: "#f8fafc" }}
          />

          {/* RIGHT-ALIGNED ACTION EXECUTION BUTTON */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
            <button
              onClick={handleSaveConsultation}
              disabled={!prescription.trim()}
              style={{ background: !prescription.trim() ? "#cbd5e1" : "#16a34a", color: "#fff", border: "none", padding: "12px 32px", borderRadius: "10px", fontSize: "14px", fontWeight: "600", cursor: !prescription.trim() ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "8px", boxShadow: prescription.trim() ? "0 4px 12px rgba(22, 163, 74, 0.2)" : "none" }}
            >
              <Save size={16} />
              Save & Close Consultation
            </button>
          </div>
        </div>

        {/* RIGHT COMPONENT: SIDE TIMELINE HISTORY DRAWER */}
        {showHistory && (
          <div style={{ width: "420px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "28px", maxHeight: "472px", overflowY: "auto", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "20px", color: "#1e293b", borderBottom: "1px solid #f1f5f9", paddingBottom: "12px" }}>Past Case Records</h3>
            
            {patientHistory.length === 0 ? (
              <div style={{ textAlign: "center", padding: "48px 0", color: "#94a3b8" }}>
                <History size={32} style={{ strokeWidth: 1.5, marginBottom: "8px", color: "#cbd5e1" }} />
                <p style={{ fontSize: "14px", margin: 0 }}>No matching medical visits logged for this profile.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {patientHistory.map((h, index) => (
                  <div key={index} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px", borderRadius: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748b", marginBottom: "8px", fontWeight: "500" }}>
                      <span>{new Date(h.booking_date).toLocaleDateString()}</span>
                      <span style={{ color: "#2563eb" }}>Dr. {h.doctor_name}</span>
                    </div>
                    <p style={{ fontSize: "14px", margin: 0, color: "#334155", whiteSpace: "pre-line", lineHeight: "1.5" }}>{h.prescription}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default ConsultationPage;