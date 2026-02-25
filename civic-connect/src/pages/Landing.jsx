import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Landing() {
  const navigate = useNavigate();

  const [showQuote, setShowQuote] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowQuote(true);
    }, 800); // Quote appears after 0.8s

    return () => clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      navigate(`/${currentUser.role}`);
    } else {
      navigate("/signup");
    }
  };

  return (
    <div style={containerStyle}>
      
      {/* Hero Section */}
      <div style={heroSection}>
        <div style={textSection}>
          <h1 style={titleStyle}>
            Empowering Citizens.
            <br />
            <span style={highlightStyle}>
              Connecting Governance.
            </span>
          </h1>

          {/* Animated Quote */}
          <h3 className="animated-quote">
  "Of the people, By the people, For the people."
</h3>

          <p style={subtitleStyle}>
            Civic Connect is a smart digital platform that improves
            communication between citizens, politicians, moderators,
            and administrators — bringing transparency and responsiveness
            into governance.
          </p>

          <button onClick={handleGetStarted} style={buttonStyle}>
            🚀 Get Started
          </button>
        </div>

        <div style={imageSection}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
            alt="Civic Illustration"
            style={{ width: "350px" }}
          />
        </div>
      </div>

      {/* Features Section */}
      <div style={featureSection}>
        <FeatureCard title="Report Issues" text="Citizens can report civic problems easily." />
        <FeatureCard title="Track Progress" text="Politicians can update status in real-time." />
        <FeatureCard title="Transparency" text="Admins ensure integrity and oversight." />
      </div>

    </div>
  );
}

function FeatureCard({ title, text }) {
  return (
    <div style={featureCard}>
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>
      <p style={{ color: "#cbd5e1" }}>{text}</p>
    </div>
  );
}

/* Styles */

const containerStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#0f172a,#1e293b)",
  color: "white",
  padding: "60px 80px",
};

const heroSection = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "100px",
  flexWrap: "wrap",
};

const textSection = {
  maxWidth: "600px",
};

const imageSection = {
  marginTop: "40px",
};

const titleStyle = {
  fontSize: "48px",
  fontWeight: "700",
  marginBottom: "20px",
};

const highlightStyle = {
  background: "linear-gradient(90deg,#3b82f6,#60a5fa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const subtitleStyle = {
  fontSize: "18px",
  color: "#cbd5e1",
  lineHeight: "1.6",
  marginBottom: "30px",
};

const buttonStyle = {
  padding: "14px 30px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(90deg,#2563eb,#3b82f6)",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

const featureSection = {
  display: "flex",
  justifyContent: "space-between",
  gap: "20px",
  flexWrap: "wrap",
};

const featureCard = {
  background: "rgba(31,41,55,0.85)",
  backdropFilter: "blur(10px)",
  padding: "30px",
  borderRadius: "16px",
  width: "300px",
  boxShadow: "0 15px 30px rgba(0,0,0,0.4)",
  transition: "all 0.3s ease",
};

export default Landing;