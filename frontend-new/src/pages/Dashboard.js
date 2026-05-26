import React from "react";

function Dashboard() {
  return (
    <div className="dashboard-page-content">
      {/* Page Header Layout Section */}
      <div className="canvas-header">
        <h1 className="canvas-title">Dashboard Overview</h1>
      </div>

      {/* Metrics Row Grid Layout */}
      <div className="dashboard-stats-grid">
        
        <div className="metric-stat-card">
          <span className="metric-card-label">Total Doctors</span>
          <h2 className="metric-card-number">120</h2>
          <span className="metric-card-trend trend-positive">↑ 4% this month</span>
        </div>

        <div className="metric-stat-card">
          <span className="metric-card-label">Hospitals Partnered</span>
          <h2 className="metric-card-number">35</h2>
          <span className="metric-card-trend">Active facilities</span>
        </div>

        <div className="metric-stat-card">
          <span className="metric-card-label">Active Clinics</span>
          <h2 className="metric-card-number">48</h2>
          <span className="metric-card-trend trend-positive">↑ 2 new layouts</span>
        </div>

        <div className="metric-stat-card">
          <span className="metric-card-label">Insurance Plans</span>
          <h2 className="metric-card-number">12</h2>
          <span className="metric-card-trend">Accepted vendors</span>
        </div>

      </div>

      {/* Placeholder for future analytic charts or recent appointment lists */}
      <div style={{ marginTop: "32px", color: "#94a3b8", fontSize: "14px", fontStyle: "italic" }}>
        Additional analytic summary content or activity graphs can be added here...
      </div>
    </div>
  );
}

export default Dashboard;