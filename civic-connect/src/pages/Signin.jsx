import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signin({ setRole }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignin = () => {
    const { email, password } = form;

    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    setRole(user.role);
    navigate(`/${user.role}`);
  };

  return (
    <div style={pageWrapper}>
      <div style={card}>
        <h1 style={title}>Welcome Back</h1>
        <p style={subtitle}>Sign in to continue to Civic Connect</p>

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={handleSignin}
          style={buttonStyle}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.03)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          Sign In
        </button>
      </div>

      {/* Floating background glow */}
      <div style={glowOne}></div>
      <div style={glowTwo}></div>
    </div>
  );
}

/* ---------- Styles ---------- */

const pageWrapper = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  overflow: "hidden",
};

const card = {
  width: "420px",
  padding: "60px 50px",
  borderRadius: "25px",
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(30px)",
  WebkitBackdropFilter: "blur(30px)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
  display: "flex",
  flexDirection: "column",
  gap: "25px",
  zIndex: 2,
};

const title = {
  textAlign: "center",
  fontSize: "28px",
  fontWeight: "600",
};

const subtitle = {
  textAlign: "center",
  fontSize: "14px",
  color: "rgba(255,255,255,0.6)",
  marginBottom: "10px",
};

const inputStyle = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  outline: "none",
  fontSize: "14px",
  backgroundColor: "rgba(255,255,255,0.85)",
  transition: "all 0.3s ease",
};

const buttonStyle = {
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  fontWeight: "600",
  fontSize: "15px",
  cursor: "pointer",
  background: "linear-gradient(90deg,#3b82f6,#6366f1)",
  color: "white",
  boxShadow: "0 15px 40px rgba(59,130,246,0.5)",
  transition: "all 0.3s ease",
};

/* Floating glow effects */

const glowOne = {
  position: "absolute",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle,#3b82f6,transparent)",
  top: "-100px",
  left: "-100px",
  opacity: 0.3,
  filter: "blur(120px)",
};

const glowTwo = {
  position: "absolute",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle,#6366f1,transparent)",
  bottom: "-100px",
  right: "-100px",
  opacity: 0.3,
  filter: "blur(120px)",
};

export default Signin;