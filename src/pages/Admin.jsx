import { useState } from "react";
import axios from "axios";

export default function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Protection
  if (!user || user.role !== "admin") {
    return (
      <div style={centerStyle}>
        <div className="glass" style={{ padding: "30px", textAlign: "center" }}>
          <h2>Access Denied</h2>
          <p>You are not authorized to view this page</p>
        </div>
      </div>
    );
  }

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(`${import.meta.env.VITE_API_URL}/api/jobs/add`, form)
      .then(() => {
        alert("Job Added Successfully");

        setForm({
          title: "",
          company: "",
          location: "",
          salary: "",
          description: "",
        });
      })
      .catch(() => {
        alert("Error adding job");
      });
  };

  // 🔥 focus handlers (clean + reusable)
  const handleFocus = (e) => {
    e.target.style.border = "1px solid #22c55e";
  };

  const handleBlur = (e) => {
    e.target.style.border = "1px solid rgba(255,255,255,0.15)";
  };

  return (
    <div style={centerStyle}>
      <div className="glass" style={{ width: "420px", padding: "30px" }}>
        <h2 style={titleStyle}>Add New Job</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={inputStyle}
          />

          <input
            name="company"
            placeholder="Company"
            value={form.company}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={inputStyle}
          />

          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={inputStyle}
          />

          <input
            name="salary"
            placeholder="Salary"
            value={form.salary}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={inputStyle}
          />

          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={textareaStyle}
          />

          <button className="btn" style={{ width: "100%", marginTop: "10px" }}>
            Add Job
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const centerStyle = {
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

const textareaStyle = {
  ...inputStyle,
  height: "100px",
  resize: "none",
};