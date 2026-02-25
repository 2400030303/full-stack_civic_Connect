import DashboardLayout from "../components/DashboardLayout";

function PoliticianDashboard({ issues, setIssues, role }) {

  const updateStatus = (id, newStatus) => {
    setIssues(
      issues.map((issue) =>
        issue.id === id
          ? { ...issue, status: newStatus }
          : issue
      )
    );
  };

  const getColor = (status) => {
    if (status === "Pending") return "#f59e0b";
    if (status === "In Progress") return "#3b82f6";
    if (status === "Resolved") return "#10b981";
    return "gray";
  };

  return (
    <DashboardLayout role={role} title="Politician Dashboard">

      {/* Stats */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          marginBottom: "50px",
          flexWrap: "wrap",
        }}
      >
        <StatCard title="Total Issues" value={issues.length} color="#6366f1" />
        <StatCard title="Pending" value={issues.filter(i => i.status === "Pending").length} color="#f59e0b" />
        <StatCard title="In Progress" value={issues.filter(i => i.status === "In Progress").length} color="#3b82f6" />
        <StatCard title="Resolved" value={issues.filter(i => i.status === "Resolved").length} color="#10b981" />
      </div>

      {issues.length === 0 && (
        <div
          style={{
            padding: "25px",
            background: "linear-gradient(145deg,#1f2937,#111827)",
            borderRadius: "14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          }}
        >
          No issues reported yet.
        </div>
      )}

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            background: "rgba(31,41,55,0.85)",
            backdropFilter: "blur(6px)",
            padding: "30px",
            marginBottom: "25px",
            borderRadius: "14px",
            boxShadow: "0 12px 25px rgba(0,0,0,0.35)",
            transition: "all 0.3s ease",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-5px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <h3 style={{ marginBottom: "12px", fontSize: "20px" }}>
            {issue.title}
          </h3>

          <p style={{ color: "#cbd5e1", marginBottom: "18px", lineHeight: "1.6" }}>
            {issue.description}
          </p>

          <div style={{ marginBottom: "18px" }}>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: "25px",
                backgroundColor: getColor(issue.status),
                color: "white",
                fontSize: "13px",
                fontWeight: "500",
              }}
            >
              {issue.status}
            </span>
          </div>

          <select
            value={issue.status}
            onChange={(e) =>
              updateStatus(issue.id, e.target.value)
            }
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #374151",
              width: "220px",
              backgroundColor: "#0f172a",
              color: "white",
              transition: "0.3s",
              cursor: "pointer",
            }}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      ))}

    </DashboardLayout>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "rgba(31,41,55,0.85)",
        backdropFilter: "blur(6px)",
        padding: "25px",
        borderRadius: "14px",
        width: "230px",
        textAlign: "center",
        borderLeft: `6px solid ${color}`,
        boxShadow: "0 12px 25px rgba(0,0,0,0.35)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-5px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      <h4 style={{ marginBottom: "12px", fontWeight: "500" }}>
        {title}
      </h4>
      <h2 style={{ color, fontSize: "26px" }}>
        {value}
      </h2>
    </div>
  );
}

export default PoliticianDashboard;