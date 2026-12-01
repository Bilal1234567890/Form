import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LOGO =
  "https://pbs.twimg.com/profile_images/2118687131623124992/KvqKPFLr.jpg";

export default function LandingPage() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);
  const [disabled, setDisabled] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    const savedEnd = localStorage.getItem("countdownEnd");
    let endTime = savedEnd
      ? parseInt(savedEnd)
      : Date.now() + 24 * 60 * 60 * 1000;
    if (!savedEnd) localStorage.setItem("countdownEnd", endTime);

    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 0) setDisabled(true);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 10) {
      navigate("/admin");
      setClickCount(0);
    }

    // Reset count if user stops clicking for 2 seconds
    setTimeout(() => setClickCount(0), 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <img
          src={LOGO}
          alt="Logo"
          style={{ ...styles.logo, cursor: "pointer" }}
          onClick={handleLogoClick}
        />
        <Typewriter text="THE WEB DEVELOPER" style={styles.name} />
        <Typewriter
          text="BMS Alpha-Tech Hub"
          style={styles.company}
          delay={800}
        />

        <div style={{ marginTop: "60px" }}>
          <div style={{ fontSize: "48px", animation: "bounce 1.5s infinite" }}>
            🤖
          </div>
          <button
            style={{
              ...styles.button,
              opacity: disabled ? 0.5 : 1,
              cursor: disabled ? "not-allowed" : "pointer",
              marginTop: "10px",
            }}
            disabled={disabled}
            onClick={() => navigate("/form")}
          >
            Fill the form
          </button>
        </div>

        <div style={{ marginTop: "30px", color: "#ccc" }}>
          Time remaining: <strong>{formatTime(timeLeft)}</strong>
        </div>
      </div>
    </div>
  );
}

// Keep your Typewriter component and styles the same
function Typewriter({ text, style, delay = 0 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 70);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return <div style={style}>{displayed}</div>;
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f0f, #1a1a2e)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontFamily: "system-ui, sans-serif",
  },
  content: { textAlign: "center" },
  logo: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    border: "4px solid #fff",
    objectFit: "cover",
  },
  name: { fontSize: "32px", fontWeight: "bold", marginTop: "20px" },
  company: { fontSize: "18px", color: "#aaa", marginTop: "8px" },
  button: {
    padding: "14px 40px",
    fontSize: "18px",
    background: "#fff",
    color: "#000",
    border: "none",
    borderRadius: "50px",
    fontWeight: "600",
  },
};
