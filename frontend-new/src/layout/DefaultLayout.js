import React from "react";
import {
  CSidebar,
  CSidebarNav,
  CNavItem,
  CHeader,
  CHeaderBrand,
  CContainer
} from "@coreui/react";
import { Link, Outlet } from "react-router-dom";

export default function DefaultLayout() {
  return (
    <div className="d-flex">

      {/* SIDEBAR */}
      <CSidebar visible style={{ minHeight: "100vh" }}>
        <CSidebarNav>

          <CNavItem>
            <Link to="/">🏠 Dashboard</Link>
          </CNavItem>

          <CNavItem>
            <Link to="/doctors">🧑‍⚕️ Doctors</Link>
          </CNavItem>

          <CNavItem>
            <Link to="/patients">🧑‍🤝‍🧑 Patients</Link>
          </CNavItem>

          <CNavItem>
            <Link to="/appointments">📅 Appointments</Link>
          </CNavItem>

        </CSidebarNav>
      </CSidebar>

      {/* MAIN AREA */}
      <div className="w-100">

        <CHeader className="px-3">
          <CHeaderBrand>🏥 Hospital Admin Panel</CHeaderBrand>
        </CHeader>

        <CContainer className="p-4">
          <Outlet />
        </CContainer>

      </div>
    </div>
  );
}