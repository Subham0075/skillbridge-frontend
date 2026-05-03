import { useEffect, useState } from "react";
import axios from "axios";

export default function MyApplications() {
  const [jobs, setJobs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/applications/user/${user.id}`)
      .then((res) => {
        setJobs(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // 🔐 not logged in
  if (!user) {
    return (
      <div style={centerStyle}>
        <div className="glass" style={{ padding: "30px" }}>
          <h2>Please login to view applications</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>My Applications</h2>

      {jobs.length === 0 ? (
        <p>No applications yet</p>
      ) : (
        <div style={gridStyle}>
          {jobs.map((job) => (
            <div key={job.id} className="glass">
              <h3>{job.title}</h3>
              <p><b>Company:</b> {job.company}</p>
              <p><b>Location:</b> {job.location}</p>
              <p><b>Salary:</b> {job.salary}</p>
              <p style={{ marginTop: "10px" }}>{job.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// styles
const centerStyle = {
  height: "90vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "20px",
};