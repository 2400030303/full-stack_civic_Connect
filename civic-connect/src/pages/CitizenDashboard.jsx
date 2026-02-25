import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";

function CitizenDashboard({ role }) {
  return (
    <DashboardLayout role={role} title="Citizen Dashboard">

      <div
        style={{
          backgroundColor: "#1f2937",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
        }}
      >
        <Link to="/report">
          <button
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Report New Issue
          </button>
        </Link>

        <Link to="/login">
          <button
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#6b7280",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </Link>
      </div>

    </DashboardLayout>
  );
}

export default CitizenDashboard;