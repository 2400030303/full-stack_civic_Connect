import { useState } from "react";

function ReportIssue({ issues, setIssues }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (title === "" || description === "") {
      alert("Please fill all fields");
      return;
    }

    const newIssue = {
      id: Date.now(),
      title,
      description,
      status: "Pending",
    };

    setIssues([...issues, newIssue]);

    setTitle("");
    setDescription("");
  };

  const getColor = (status) => {
    if (status === "Pending") return "#f59e0b";
    if (status === "In Progress") return "#3b82f6";
    if (status === "Resolved") return "#10b981";
    return "gray";
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Report Issue</h2>

      {/* Form Card */}
      <div
        style={{
          backgroundColor: "#1f2937",
          padding: "30px",
          borderRadius: "10px",
          marginBottom: "40px",
        }}
      >
        <input
          type="text"
          placeholder="Issue Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "none",
          }}
        />

        <textarea
          placeholder="Issue Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            height: "120px",
            borderRadius: "5px",
            border: "none",
            marginBottom: "15px",
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Submit Issue
        </button>
      </div>

      {/* My Issues Section */}
      <h3 style={{ marginBottom: "20px" }}>My Issues</h3>

      {issues.length === 0 && (
        <div
          style={{
            backgroundColor: "#1f2937",
            padding: "20px",
            borderRadius: "8px",
          }}
        >
          No issues submitted yet.
        </div>
      )}

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            backgroundColor: "#1f2937",
            padding: "20px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h4 style={{ marginBottom: "10px" }}>
            {issue.title}
          </h4>

          <p style={{ color: "#cbd5e1", marginBottom: "10px" }}>
            {issue.description}
          </p>

          <span
            style={{
              padding: "6px 12px",
              borderRadius: "20px",
              backgroundColor: getColor(issue.status),
              color: "white",
              fontSize: "14px",
            }}
          >
            {issue.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default ReportIssue;