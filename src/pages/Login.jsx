import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const existingUser = JSON.parse(localStorage.getItem("user"));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(`${import.meta.env.VITE_API_URL}/api/auths/login`, form)
      .then(res => {
        alert("Login successful");
        localStorage.setItem("user", JSON.stringify(res.data.user));
        window.location.href = "/jobs";
      })
      .catch(() => {
        alert("Invalid credentials");
      });
  };

  if (existingUser) {
    return (
      <div style={containerStyle}>
        <div className="glass" style={{ width: "340px", textAlign: "center" }}>
          <h2>You are already logged in</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div className="glass" style={{ width: "340px" }}>
        <h2 style={titleStyle}>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder="Email"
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

          <button className="btn" style={{ width: "100%", marginTop: "10px" }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const containerStyle = {
  height: "90vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const titleStyle = {
  marginBottom: "20px",
  textAlign: "center",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "14px",
  borderRadius: "8px",
  border: "1px solid rgba(255,255,255,0.15)",
  background: "rgba(255,255,255,0.08)",
  color: "#fff",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box"
};