import React, { useEffect, useState } from "react";
import axios from "axios";

function ClinicDashboard({ user }) {
  const [stats, setStats] = useState({ totalAssignedDoctors: 0, activeQueueToday: 0, completedToday: 0 });

  useEffect(() => {
    if (user.id) {
      axios.get(`http://localhost:5000/api/clinic/dashboard-stats/${user.id}`)
        .then(res => setStats(res.data))
        .catch(err => console.log(err));
    }
  }, [user.id]);

  return (
    <div>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px", color: "#0f172a" }}>Clinic Facility Station</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
        
        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>On-Duty Doctors</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0" }}>{stats.totalAssignedDoctors}</div>
          <div style={{ color: "#64748b", fontSize: "14px" }}>Assigned to this clinic facility</div>
        </div>

        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Current Processing Queue</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0", color: "#2563eb" }}>{stats.activeQueueToday}</div>
          <div style={{ color: "#2563eb", fontSize: "14px" }}>Waiting inside facility lounges</div>
        </div>

        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Checkouts Completed</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0", color: "#16a34a" }}>{stats.completedToday}</div>
          <div style={{ color: "#16a34a", fontSize: "14px" }}>Sessions closed today</div>
        </div>

      </div>
    </div>
  );
}

export default ClinicDashboard;