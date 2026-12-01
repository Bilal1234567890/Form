import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const questionMap = {
  fullName: "What’s your full name?",
  email: "What’s your email address?",
  gender: "Are you male or female?",
  phone: "What’s your phone number?",
  whatYouDo: "What do you do?",
  activities: "What are you currently working on?",
  category: "Category",
  github: "GitHub",
  socials: "Social media handles",
};

export default function ReviewPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState(state?.answers || {});
  const [editing, setEditing] = useState(null);
  const [temp, setTemp] = useState("");

  const saveEdit = (key) => {
    setAnswers({ ...answers, [key]: temp });
    setEditing(null);
  };

  const submit = () => {
    const existing = JSON.parse(localStorage.getItem("applications") || "[]");
    existing.push({ ...answers, submittedAt: new Date().toLocaleString() });
    localStorage.setItem("applications", JSON.stringify(existing));
    alert("Submitted successfully!");
    navigate("/");
  };

  return (
    <div style={{ padding: 20, maxWidth: 700, margin: "0 auto", fontFamily: "system-ui" }}>
      <h2>Review your information</h2>
      {Object.keys(questionMap).map((key) =>
        answers[key] ? (
          <div key={key} style={{ marginBottom: 20, padding: 16, background: "#f8f9fa", borderRadius: 12 }}>
            <strong>{questionMap[key]}</strong>
            {editing === key ? (
              <div>
                <input
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  style={{ width: "100%", padding: 8, marginTop: 8 }}
                />
                <button onClick={() => saveEdit(key)} style={{ marginTop: 8 }}>Save</button>
              </div>
            ) : (
              <div>
                <p>{answers[key]}</p>
                <button onClick={() => { setEditing(key); setTemp(answers[key]); }}>Edit</button>
              </div>
            )}
          </div>
        ) : null
      )}
      <button
        onClick={submit}
        style={{ padding: "14px 30px", background: "#000", color: "#fff", border: "none", borderRadius: 8, marginTop: 20 }}
      >
        Submit Application
      </button>
    </div>
  );
}