import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";

function App() {
  return <BrowserRouter>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/submit" element={<SubmitComplaint />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/complaints/:id" element={<ComplaintDetails />} />
        <Route path="*" element={<div className="page"><h1>Page not found</h1></div>} />
      </Routes>
    </main>
    <footer className="footer">
      <span>CampusCare · Campus Facility Complaint Management</span>
      <span>Submitted by Aditya Singh · Roll No. 2500320100100</span>
    </footer>
  </BrowserRouter>;
}

export default App;
