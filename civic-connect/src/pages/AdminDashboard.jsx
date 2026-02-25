import DashboardLayout from "../components/DashboardLayout";

function AdminDashboard({ issues, role }) {

  const totalIssues = issues.length;
  const pending = issues.filter(i => i.status === "Pending").length;
  const inProgress = issues.filter(i => i.status === "In Progress").length;
  const resolved = issues.filter(i => i.status === "Resolved").length;

  return (
    <DashboardLayout role={role} title="Admin Dashboard">

      {/* Statistics */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
          marginBottom: "60px",
        }}
      >
        <StatCard title="Total Issues" value={totalIssues} color="#6366f1" />
        <StatCard title="Pending" value={pending} color="#f59e0b" />
        <StatCard title="In Progress" value={inProgress} color="#3b82f6" />
        <StatCard title="Resolved" value={resolved} color="#10b981" />
      </div>

      {/* System Management Section */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "40px",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 0 30px rgba(0,0,0,0.4)",
          transition: "all 0.4s ease",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 0 50px rgba(99,102,241,0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 0 30px rgba(0,0,0,0.4)";
        }}
      >
        <h3 style={{ marginBottom: "25px", fontSize: "22px" }}>
          System Management
        </h3>

        <p style={{ marginBottom: "15px", color: "#cbd5e1" }}>
          • Monitor reported issues
        </p>

        <p style={{ marginBottom: "15px", color: "#cbd5e1" }}>
          • Ensure platform integrity
        </p>

        <p style={{ color: "#cbd5e1" }}>
          • Oversee user interactions
        </p>
      </div>

    </DashboardLayout>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        padding: "35px",
        borderRadius: "18px",
        width: "260px",
        textAlign: "center",
        border: `1px solid ${color}50`,
        boxShadow: `0 0 25px ${color}30`,
        transition: "all 0.4s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px)";
        e.currentTarget.style.boxShadow = `0 0 45px ${color}80`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = `0 0 25px ${color}30`;
      }}
    >
      <h4 style={{ marginBottom: "18px", opacity: 0.8 }}>
        {title}
      </h4>

      <h1 style={{ color, fontSize: "48px", margin: 0 }}>
        {value}
      </h1>
    </div>
  );
}

export default AdminDashboard;