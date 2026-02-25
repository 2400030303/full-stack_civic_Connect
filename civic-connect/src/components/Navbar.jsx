import { Link, useNavigate } from "react-router-dom";

function Navbar({ role, setRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setRole(null);
    navigate("/signin");
  };

  return (
    <div style={navbarWrapper}>
      <div style={navbarContainer}>
        <h2 style={logoStyle}>Civic Connect</h2>

        <div style={navRight}>
          <NavItem to="/">Home</NavItem>

          {!role && (
            <>
              <NavItem to="/signup">Signup</NavItem>
              <NavItem to="/signin">Signin</NavItem>
            </>
          )}

          {role && (
            <>
              <span style={roleBadge}>{role.toUpperCase()}</span>

              <button
                onClick={handleLogout}
                style={logoutBtn}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Reusable Nav Link Component ---------- */

function NavItem({ to, children }) {
  return (
    <Link to={to} style={navLinkStyle}>
      {children}
    </Link>
  );
}

/* ---------- Styles ---------- */

const navbarWrapper = {
  position: "sticky",
  top: 0,
  width: "100%",
  display: "flex",
  justifyContent: "center",
  backdropFilter: "blur(25px)",
  WebkitBackdropFilter: "blur(25px)",
  background: "rgba(255,255,255,0.04)",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
  zIndex: 1000,
};

const navbarContainer = {
  width: "100%",
  maxWidth: "1200px",   // balanced width
  padding: "18px 25px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const logoStyle = {
  margin: 0,
  fontWeight: "600",
  fontSize: "20px",
  letterSpacing: "1px",
  background: "linear-gradient(90deg,#60a5fa,#6366f1)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const navRight = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
};

const navLinkStyle = {
  textDecoration: "none",
  color: "white",
  fontWeight: "500",
  fontSize: "14px",
  position: "relative",
  paddingBottom: "4px",
  transition: "all 0.3s ease",
};

const roleBadge = {
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "12px",
  fontWeight: "600",
  background: "linear-gradient(90deg,#3b82f6,#6366f1)",
  boxShadow: "0 0 20px rgba(59,130,246,0.5)",
};

const logoutBtn = {
  padding: "8px 16px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
  background: "linear-gradient(90deg,#ef4444,#dc2626)",
  color: "white",
  boxShadow: "0 0 20px rgba(239,68,68,0.5)",
  transition: "all 0.3s ease",
};

export default Navbar;