import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Landing from "./pages/Landing";
import CitizenDashboard from "./pages/CitizenDashboard";
import PoliticianDashboard from "./pages/PoliticianDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ModeratorDashboard from "./pages/ModeratorDashboard";
import ReportIssue from "./pages/ReportIssue";
import Navbar from "./components/Navbar";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";

function App() {
  const [issues, setIssues] = useState([]);
  const [role, setRole] = useState(null);

  // Restore session from localStorage
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser && savedUser.role) {
      setRole(savedUser.role);
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar role={role} setRole={setRole} />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin setRole={setRole} />} />

        {/* Protected Routes */}

        <Route
          path="/citizen"
          element={
            role === "citizen"
              ? <CitizenDashboard role={role} />
              : <Navigate to="/signin" replace />
          }
        />

        <Route
          path="/politician"
          element={
            role === "politician"
              ? (
                <PoliticianDashboard
                  issues={issues}
                  setIssues={setIssues}
                  role={role}
                />
              )
              : <Navigate to="/signin" replace />
          }
        />

        <Route
          path="/admin"
          element={
            role === "admin"
              ? <AdminDashboard issues={issues} role={role} />
              : <Navigate to="/signin" replace />
          }
        />

        <Route
          path="/moderator"
          element={
            role === "moderator"
              ? <ModeratorDashboard issues={issues} role={role} />
              : <Navigate to="/signin" replace />
          }
        />

        <Route
          path="/report"
          element={
            role === "citizen"
              ? (
                <ReportIssue
                  issues={issues}
                  setIssues={setIssues}
                  role={role}
                />
              )
              : <Navigate to="/signin" replace />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;