import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    const { name, email, password, confirmPassword, role } = form;

    if (!name || !email || !password || !confirmPassword || !role) {
      alert("All fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return;
    }

    if (!passwordRegex.test(password)) {
      alert("Password must be at least 6 characters and contain at least 1 letter and 1 number");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      alert("User already exists");
      return;
    }

    const newUser = {
      name,
      email,
      password,
      role,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful");
    navigate("/signin");
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Create Account
        </h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
        <input name="email" placeholder="Email Address" onChange={handleChange} style={inputStyle} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} style={inputStyle} />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} style={inputStyle} />

        <select name="role" onChange={handleChange} style={inputStyle}>
          <option value="">Select Role</option>
          <option value="citizen">Citizen</option>
          <option value="politician">Politician</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
        </select>

        <button onClick={handleSignup} style={buttonStyle}>
          Signup
        </button>
      </div>
    </div>
  );
}

/* Styles */

const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#0f172a,#1e293b)",
};

const cardStyle = {
  background: "rgba(17, 140, 227, 0.85)",
  backdropFilter: "blur(10px)",
  padding: "50px",
  borderRadius: "18px",
  width: "400px",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
};

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #374151",
  backgroundColor: "#0f172a",
  color: "white",
  outline: "none",
  fontSize: "14px",
};

const buttonStyle = {
  padding: "14px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(90deg,#2563eb,#3b82f6)",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
  fontSize: "15px",
  transition: "all 0.3s ease",
};

export default Signup;