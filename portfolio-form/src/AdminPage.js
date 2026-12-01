import { useEffect, useState } from "react";

export default function AdminPage() {
  const [apps, setApps] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("applications") || "[]");
    const graded = data.map((app) => ({
      ...app,
      score: calculateScore(app),
    }));
    // Sort by highest score first
    graded.sort((a, b) => b.score - a.score);
    setApps(graded);
  }, []);

  const calculateScore = (app) => {
    let score = 0;

    // Name + Email = 20%
    if (app.fullName?.trim()) score += 10;
    if (app.email?.trim()) score += 10;

    // Gender + Phone = 10%
    if (app.gender?.trim()) score += 5;
    if (app.phone?.trim()) score += 5;

    // What you do (description) = 20%
    const words = (app.whatYouDo || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    if (words >= 100) score += 20;
    else if (words >= 50) score += 15;
    else if (words >= 20) score += 10;
    else if (words >= 5) score += 5;

    // Category = 10%
    if (app.category?.trim()) score += 10;

    // GitHub = 20%
    if (app.github?.trim()) score += 20;

    // Social media links = 20% (max 3 links)
    const socialText = app.socials || "";
    const linkCount = (socialText.match(/https?:\/\/[^\s]+/g) || []).length;
    if (linkCount >= 3) score += 20;
    else if (linkCount === 2) score += 13;
    else if (linkCount === 1) score += 7;

    return Math.min(100, score);
  };

  if (selected) {
    return (
      <div
        style={{
          padding: 20,
          fontFamily: "system-ui",
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        <button onClick={() => setSelected(null)} style={{ marginBottom: 20 }}>
          ← Back to list
        </button>
        <h2>
          {selected.fullName}{" "}
          <span style={{ color: "#16a34a", fontSize: 18 }}>
            ({selected.score}%)
          </span>
        </h2>

        <table
          style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}
        >
          <tbody>
            <tr style={rowStyle}>
              <td style={labelStyle}>Full Name</td>
              <td style={valueStyle}>{selected.fullName}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Email</td>
              <td style={valueStyle}>{selected.email}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Gender</td>
              <td style={valueStyle}>{selected.gender}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Phone</td>
              <td style={valueStyle}>{selected.phone}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>What You Do</td>
              <td style={valueStyle}>{selected.whatYouDo}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Activities</td>
              <td style={valueStyle}>{selected.activities}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Category</td>
              <td style={valueStyle}>{selected.category}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>GitHub</td>
              <td style={valueStyle}>{selected.github || "—"}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Social Media</td>
              <td style={valueStyle}>{selected.socials}</td>
            </tr>
            <tr style={rowStyle}>
              <td style={labelStyle}>Submitted At</td>
              <td style={valueStyle}>{selected.submittedAt}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "system-ui",
        maxWidth: 800,
        margin: "0 auto",
      }}
    >
      <h1>Applications ({apps.length})</h1>
      <p style={{ color: "#666", marginBottom: 20 }}>Sorted by highest score</p>

      {apps.length === 0 && <p>No applications yet.</p>}

      {apps.map((app, i) => (
        <div
          key={i}
          onClick={() => setSelected(app)}
          style={{
            padding: "16px 20px",
            border: "1px solid #e5e5e5",
            borderRadius: 12,
            marginBottom: 12,
            cursor: "pointer",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#fff",
          }}
        >
          <div>
            <strong style={{ fontSize: 16 }}>
              {app.fullName || "No name"}
            </strong>
            <div style={{ fontSize: 14, color: "#555", marginTop: 4 }}>
              {app.email}
            </div>
          </div>
          <div
            style={{
              background:
                app.score >= 80
                  ? "#16a34a"
                  : app.score >= 50
                    ? "#f59e0b"
                    : "#ef4444",
              color: "white",
              padding: "6px 12px",
              borderRadius: 20,
              fontWeight: "bold",
              fontSize: 14,
            }}
          >
            {app.score}%
          </div>
        </div>
      ))}
    </div>
  );
}

const rowStyle = { borderBottom: "1px solid #eee" };
const labelStyle = {
  padding: "12px 16px",
  fontWeight: "600",
  width: "180px",
  background: "#f8f9fa",
};
const valueStyle = { padding: "12px 16px" };
