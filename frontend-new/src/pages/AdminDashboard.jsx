import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [counts, setCounts] = useState({ doctors: 120, hospitals: 35, clinics: 48, insurance: 12 });

  useEffect(() => {
    // Optional: Connect these directly to master counting analytics routes later
  }, []);

  return (
    <div>
      <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "24px", color: "#0f172a" }}>Dashboard Overview</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
        
        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Total Doctors</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0" }}>{counts.doctors}</div>
          <div style={{ color: "#16a34a", fontSize: "14px" }}>↑ 4% this month</div>
        </div>

        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Hospitals Partnered</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0" }}>{counts.hospitals}</div>
          <div style={{ color: "#64748b", fontSize: "14px" }}>Active facilities</div>
        </div>

        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Active Clinics</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0" }}>{counts.clinics}</div>
          <div style={{ color: "#16a34a", fontSize: "14px" }}>↑ 2 new layouts</div>
        </div>

        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <div style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase" }}>Insurance Plans</div>
          <div style={{ fontSize: "36px", fontWeight: "700", margin: "12px 0" }}>{counts.insurance}</div>
          <div style={{ color: "#64748b", fontSize: "14px" }}>Accepted vendors</div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;