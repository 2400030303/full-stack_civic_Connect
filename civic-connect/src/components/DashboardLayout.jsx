function DashboardLayout({ children, title }) {
  return (
    <div style={pageWrapper}>
      <div style={container}>
        <div style={contentCard}>
          <h1 style={titleStyle}>{title}</h1>
          <div style={divider}></div>

          <div style={{ marginTop: "40px" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const pageWrapper = {
  minHeight: "100vh",
  paddingTop: "100px",
  paddingBottom: "60px",
};

const container = {
  maxWidth: "1100px",     // 👈 important (controls width)
  margin: "0 auto",       // 👈 centers everything
  padding: "0 20px",      // 👈 prevents edge touching
};

const contentCard = {
  background: "rgba(204, 28, 227, 0.09)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  padding: "50px",
  borderRadius: "20px",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
};

const titleStyle = {
  fontSize: "30px",
  fontWeight: "600",
};

const divider = {
  height: "1px",
  background: "rgba(255,255,255,0.08)",
  marginTop: "20px",
};

export default DashboardLayout;