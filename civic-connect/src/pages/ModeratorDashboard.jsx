import DashboardLayout from "../components/DashboardLayout";

function ModeratorDashboard({ issues, role }) {

  const getStatusColor = (status) => {
    if (status === "Pending") return "#f59e0b";
    if (status === "In Progress") return "#3b82f6";
    if (status === "Resolved") return "#10b981";
    return "#6b7280";
  };

  return (
    <DashboardLayout role={role} title="Moderator Dashboard">

      {issues.length === 0 && (
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "40px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 30px rgba(0,0,0,0.4)",
            textAlign: "center",
            fontSize: "18px",
            color: "#cbd5e1",
          }}
        >
          🚫 No issues available for review.
        </div>
      )}

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "35px",
            marginBottom: "25px",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 0 30px rgba(0,0,0,0.4)",
            transition: "all 0.4s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow =
              "0 0 40px rgba(59,130,246,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 0 30px rgba(0,0,0,0.4)";
          }}
        >
          <h3 style={{ marginBottom: "12px", fontSize: "22px" }}>
            {issue.title}
          </h3>

          <p style={{ color: "#cbd5e1", marginBottom: "18px" }}>
            {issue.description}
          </p>

          <p style={{ marginBottom: "20px" }}>
            Current Status:
            <span
              style={{
                marginLeft: "12px",
                padding: "6px 14px",
                borderRadius: "25px",
                fontSize: "14px",
                backgroundColor: getStatusColor(issue.status),
                color: "white",
                boxShadow: `0 0 15px ${getStatusColor(issue.status)}70`,
              }}
            >
              {issue.status}
            </span>
          </p>

          <button
            style={{
              padding: "12px 22px",
              background: "linear-gradient(90deg,#ef4444,#dc2626)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(239,68,68,0.4)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.07)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
            onClick={() => alert("Issue flagged for review.")}
          >
            🚩 Flag Issue
          </button>
        </div>
      ))}

    </DashboardLayout>
  );
}

export default ModeratorDashboard;