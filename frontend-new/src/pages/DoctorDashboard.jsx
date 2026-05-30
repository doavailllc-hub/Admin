import React, { useEffect, useState } from "react";
import axios from "axios";

function DoctorDashboard({ user }) {
  const [stats, setStats] = useState({ 
    todaysAppointments: 0, 
    totalUniquePatients: 0, 
    totalPendingQueue: 0 
  });

  useEffect(() => {
    // 🧠 RESILIENT IDENTIFIER FALLBACK: 
    // If the parent didn't pass the user object in time, pull it straight from localStorage
    let activeUserId = user?.id;
    
    if (!activeUserId) {
      const cachedUser = localStorage.getItem("carezio_user");
      if (cachedUser) {
        const parsed = JSON.parse(cachedUser);
        activeUserId = parsed?.id;
      }
    }

    if (activeUserId) {
      axios.get(`http://localhost:5000/doctor/dashboard-stats/${activeUserId}`)
        .then(res => {
          const data = res.data;
          
          // ✨ PROPERTY ALIGNMENT FIX: 
          // Maps both 'totalPendingQueue' and backend's 'pendingQueue' safely to prevent 0 displays
          setStats({
            todaysAppointments: data.todaysAppointments || 0,
            totalUniquePatients: data.totalUniquePatients || 0,
            totalPendingQueue: data.totalPendingQueue !== undefined ? data.totalPendingQueue : (data.pendingQueue || 0)
          });
        })
        .catch(err => console.error("Error fetching stats metrics:", err));
    }
  }, [user?.id]);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px", color: "#0f172a" }}>
        Doctor Practice Overview
      </h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
        
        {/* Card 1: Today's Appointments */}
        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Today's Appts</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0", color: "#2563eb" }}>
            {stats.todaysAppointments}
          </div>
          <div style={{ color: "#64748b", fontSize: "14px" }}>Scheduled for today</div>
        </div>

        {/* Card 2: Total Unique Patients */}
        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Total Unique Patients</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0", color: "#0f172a" }}>
            {stats.totalUniquePatients}
          </div>
          <div style={{ color: "#16a34a", fontSize: "14px" }}>Lifetime patient reach</div>
        </div>

        {/* Card 3: Active Live Queue */}
        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Active Live Queue</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0", color: "#ea580c" }}>
            {stats.totalPendingQueue}
          </div>
          <div style={{ color: "#ea580c", fontSize: "14px" }}>Patients waiting now</div>
        </div>

      </div>
    </div>
  );
}

export default DoctorDashboard;