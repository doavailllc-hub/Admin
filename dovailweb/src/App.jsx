import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import AppointmentPage from "./pages/AppointmentPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx"; 
import HospitalPage from "./pages/HospitalPage.jsx";
import LabPage from "./pages/LabPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import QuickLoanPage from "./pages/QuickLoanPage.jsx";
import Footer from "./components/Footer.jsx"; // ◄ Successfully registered

export default function App() {
  const [currentPage, setCurrentPage] = useState("doctors");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("dovail_user");
    return savedUser ? JSON.parse(savedUser) : { name: "Sharon", email: "sharon@example.com", phone: "+91 98765 43210", bloodGroup: "O+", address: "Calicut, Kerala" }; 
  });

  const navigateTo = (page, data = null) => {
    if ((page === "appointments" || page === "profile") && !user) {
      if (data) setSelectedDoctor(data);
      setCurrentPage("auth");
      return;
    }
    if (data) setSelectedDoctor(data);
    setCurrentPage(page);
  };

  const handleUpdateUser = (updatedData) => {
    setUser(updatedData);
    localStorage.setItem("dovail_user", JSON.stringify(updatedData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("dovail_user");
    setCurrentPage("doctors");
  };

  return (
    // Added 'flex flex-col' so footer behaves nicely on tall viewports
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <Navbar 
        onNavigate={navigateTo} 
        activePage={currentPage} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      {/* Added 'flex-grow' to keep footer pushed down */}
      <div className="w-full flex-grow">
        {currentPage === "doctors" && (
          <Home onBookDoctor={(doctor) => navigateTo("appointments", doctor)} />
        )}
        
        {currentPage === "appointments" && (
          <AppointmentPage doctor={selectedDoctor} user={user} onBack={() => navigateTo("doctors")} />
        )}
        
        {currentPage === "auth" && (
          <AuthPage onLoginSuccess={(data) => { setUser(data); localStorage.setItem("dovail_user", JSON.stringify(data)); setCurrentPage("doctors"); }} onBack={() => navigateTo("doctors")} />
        )}

        {currentPage === "hospitals" && (
          <HospitalPage onBack={() => setCurrentPage("doctors")} />
        )}

        {currentPage === "membership" && (
          <PricingPage onBack={() => setCurrentPage("doctors")} />
        )}

        {currentPage === "loans" && (
          <QuickLoanPage user={user} onBack={() => setCurrentPage("doctors")} />
        )}

        {currentPage === "labs" && (
          <LabPage onBack={() => setCurrentPage("doctors")} />
        )}

        {currentPage === "profile" && (
          <ProfilePage user={user} onUpdateProfile={handleUpdateUser} />
        )}
      </div>

      {/* 🏁 Global Footer Added Cleanly */}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}