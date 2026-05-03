import { useNavigate } from "react-router-dom";
import HeroSlider from "../components/HeroSlider";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        color: "#e5e7eb",
      }}
    >
      {/* MAIN CONTAINER */}
      <div
        style={{
          display: "flex",
          width: "100%",
          maxWidth: "1100px",
          gap: "40px",
        }}
      >
        {/* LEFT SIDE (TEXT) */}
        <div style={{ flex: 1 }}>
          <h1
            style={{
              fontSize: "48px",
              fontWeight: "bold",
              marginBottom: "20px",
            }}
          >
            SkillBridge
          </h1>

          <h2
            style={{
              fontSize: "32px",
              marginBottom: "15px",
              color: "#22c55e",
            }}
          >
            Bridge Skills to Opportunities
          </h2>

          <p
            style={{
              fontSize: "16px",
              color: "#9ca3af",
              marginBottom: "30px",
              lineHeight: "1.6",
            }}
          >
            Build your future. Apply smarter. Grow faster with a platform
            designed for modern job seekers.
          </p>

          <button
            onClick={() => navigate("/jobs")}
            style={{
              padding: "12px 24px",
              background: "#22c55e",
              border: "none",
              borderRadius: "8px",
              color: "#020617",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Explore Jobs
          </button>
        </div>

        {/* RIGHT SIDE (PLACEHOLDER CARD) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "300px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#9ca3af",
            }}
          >
            <HeroSlider />
          </div>
        </div>
      </div>
    </div>
  );
}