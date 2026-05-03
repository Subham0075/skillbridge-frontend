import { Link } from "react-router-dom";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <nav
      style={{
        padding: "15px 30px",
        background: "#020617",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/jobs" style={linkStyle}>
          Jobs
        </Link>

        {user && (
          <Link to="/applications" style={linkStyle}>
            My Applications
          </Link>
        )}

        {/* 👇 Only show admin if admin */}
        {user && user.role === "admin" && (
          <Link to="/admin" style={linkStyle}>
            Admin
          </Link>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {user ? (
          <>
            <span style={{ color: "#94a3b8" }}>Welcome, {user.name}</span>
            <button className="btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>
              Login
            </Link>
            <Link to="/register" style={linkStyle}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "#e5e7eb",
  textDecoration: "none",
};
