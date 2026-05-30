// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const API = "http://localhost:5000";

  // 1. FIXED: Extract user metrics using the correct "carezio_user" key matching your Login component
  const currentUser = JSON.parse(localStorage.getItem("carezio_user")) || { role: "admin", id: null, name: "User" };
  const { role, id, name } = currentUser;

  // Layout states for managing metric content blocks dynamically
  const [stats, setStats] = useState({
    card1: { label: "", value: "...", trend: "", trendClass: "" },
    card2: { label: "", value: "...", trend: "", trendClass: "" },
    card3: { label: "", value: "...", trend: "", trendClass: "" },
    card4: { label: "", value: "...", trend: "", trendClass: "" },
  });
  const [loading, setLoading] = useState(true);

  // 2. FETCH DATA DEPENDING ON CONTEXTUAL ACCOUNT CLEARANCE
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Standardized entirely on lowercase strings to align with database table properties
        if (role === "admin") {
          setStats({
            card1: { label: "Total Doctors", value: "120", trend: "↑ 4% this month", trendClass: "trend-positive" },
            card2: { label: "Hospitals Partnered", value: "35", trend: "Active facilities", trendClass: "" },
            card3: { label: "Active Clinics", value: "48", trend: "↑ 2 new layouts", trendClass: "trend-positive" },
            card4: { label: "Insurance Plans", value: "12", trend: "Accepted vendors", trendClass: "" },
          });
        } 
        
        else if (role === "doctor" && id) {
          const res = await axios.get(`${API}/api/doctor/dashboard-stats/${id}`);
          const data = res.data;
          setStats({
            card1: { label: "Today's Appointments", value: data.todaysAppointments, trend: "Scheduled slots", trendClass: "trend-positive" },
            card2: { label: "Lifetime Patients", value: data.totalUniquePatients, trend: "Unique patient reach", trendClass: "" },
            card3: { label: "Live Queue Size", value: data.totalPendingQueue, trend: "Waiting status entries", trendClass: "trend-positive" },
            card4: { label: "Status Track", value: "Active", trend: "Practicing officer profile", trendClass: "" },
          });
        } 
        
        else if (role === "clinic" && id) {
          const res = await axios.get(`${API}/api/clinic/dashboard-stats/${id}`);
          const data = res.data;
          setStats({
            card1: { label: "On-Duty Staff", value: data.totalAssignedDoctors, trend: "Doctors assigned", trendClass: "" },
            card2: { label: "Active Waiting Lounges", value: data.activeQueueToday, trend: "Processing currently", trendClass: "trend-positive" },
            card3: { label: "Checkouts Finalized", value: data.completedToday, trend: "Done metrics today", trendClass: "trend-positive" },
            card4: { label: "Facility Rank", value: "Premium", trend: "CareZio authorized health branch", trendClass: "" },
          });
        }
      } catch (err) {
        console.error("Error loading dashboard metrics view mapping:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [role, id]);

  return (
    <div className="dashboard-page-content">
      {/* Page Header Layout Section */}
      <div className="canvas-header">
        <h1 className="canvas-title">
          {/* FIXED: Conditional evaluations mapped out in full lowercase to render correctly */}
          {role === "admin" && "System Administration Overview"}
          {role === "doctor" && `Welcome Back, Dr. ${name}`}
          {role === "clinic" && `${name} Station Panel`}
        </h1>
      </div>

      {/* Metrics Row Grid Layout (Maintains your clean grid styling setup) */}
      <div className="dashboard-stats-grid">
        
        <div className="metric-stat-card">
          <span className="metric-card-label">{stats.card1.label}</span>
          <h2 className="metric-card-number">{stats.card1.value}</h2>
          <span className={`metric-card-trend ${stats.card1.trendClass}`}>
            {stats.card1.trend}
          </span>
        </div>

        <div className="metric-stat-card">
          <span className="metric-card-label">{stats.card2.label}</span>
          <h2 className="metric-card-number">{stats.card2.value}</h2>
          <span className={`metric-card-trend ${stats.card2.trendClass}`}>
            {stats.card2.trend}
          </span>
        </div>

        <div className="metric-stat-card">
          <span className="metric-card-label">{stats.card3.label}</span>
          <h2 className="metric-card-number">{stats.card3.value}</h2>
          <span className={`metric-card-trend ${stats.card3.trendClass}`}>
            {stats.card3.trend}
          </span>
        </div>

        <div className="metric-stat-card">
          <span className="metric-card-label">{stats.card4.label}</span>
          <h2 className="metric-card-number">{stats.card4.value}</h2>
          <span className={`metric-card-trend ${stats.card4.trendClass}`}>
            {stats.card4.trend}
          </span>
        </div>

      </div>

      {/* Analytics/Charts Extension Container */}
      <div style={{ marginTop: "32px", color: "#94a3b8", fontSize: "14px", fontStyle: "italic" }}>
        {loading ? "Refreshing active metrics..." : "Additional analytic summary content or activity graphs can be added here..."}
      </div>
    </div>
  );
}

export default Dashboard;