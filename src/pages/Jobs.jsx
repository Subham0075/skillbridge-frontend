import { useEffect, useState } from "react";
import axios from "axios";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/jobs`)
      .then((res) => {
        setJobs(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const applyJob = (jobId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first");
    return;
  }

  axios
    .post(`${import.meta.env.VITE_API_URL}/api/applications/apply`, {
      user_id: user.id,
      job_id: jobId,
    })
    .then(() => {
      alert("Applied Successfully");
    })
    .catch(() => {
      alert("Already applied or error");
    });
};

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Available Jobs</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {jobs.map((job) => (
          <div key={job.id} className="glass">
            <h3 style={{ marginBottom: "10px", fontSize: "18px" }}>
              {job.title}
            </h3>

            <p style={{ opacity: 0.8 }}>
              <b>Company:</b> {job.company}
            </p>
            <p style={{ opacity: 0.8 }}>
              <b>Location:</b> {job.location}
            </p>
            <p style={{ opacity: 0.8 }}>
              <b>Salary:</b> {job.salary}
            </p>

            <p
              style={{ marginTop: "10px", fontSize: "14px", lineHeight: "1.4" }}
            >
              {job.description}
            </p>

            <button
              className="btn"
              onClick={() => applyJob(job.id)}
              style={{ marginTop: "12px" }}
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
