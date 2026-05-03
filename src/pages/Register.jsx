import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const existingUser = JSON.parse(localStorage.getItem("user"));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 basic validation
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        form
      );

      alert(res.data.message || "Registered Successfully");

      navigate("/login");

    } catch (err) {
      console.log(err);

      // 🔥 show actual backend message
      const msg =
        err.response?.data?.message ||
        err.message ||
        "Registration failed";

      alert(msg);

    } finally {
      setLoading(false);
    }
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
        <h2 style={titleStyle}>Register</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e) => e.target.style.border = "1px solid #22c55e"}
            onBlur={(e) => e.target.style.border = "1px solid rgba(255,255,255,0.15)"}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e) => e.target.style.border = "1px solid #22c55e"}
            onBlur={(e) => e.target.style.border = "1px solid rgba(255,255,255,0.15)"}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            style={inputStyle}
            onFocus={(e) => e.target.style.border = "1px solid #22c55e"}
            onBlur={(e) => e.target.style.border = "1px solid rgba(255,255,255,0.15)"}
          />

          <button
            className="btn"
            style={{ width: "100%", marginTop: "10px" }}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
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
  boxSizing: "border-box",
};