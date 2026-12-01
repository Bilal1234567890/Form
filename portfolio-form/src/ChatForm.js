import { useState, useEffect, useRef } from "react";

const LOGO =
  "https://pbs.twimg.com/profile_images/2118687131623124992/KvqKPFLr.jpg";

const realQuestions = [
  {
    key: "fullName",
    text: "What’s your full name?",
    validate: (v) => v.trim().split(/\s+/).length <= 3 && v.trim().length > 0,
    error: "Name is invalid. Please enter 1, 2, or 3 words only.",
  },
  {
    key: "email",
    text: "What’s your email address?",
    validate: (v) =>
      /@gmail\.com$|@yahoo\.com$|@oal\.com$|\.edu\.ng$/i.test(v.trim()),
    error:
      "Invalid email. Only @gmail.com, @yahoo.com, @oal.com and .edu.ng are accepted.",
  },
  {
    key: "gender",
    text: "Are you male or female?",
    validate: (v) => /^(male|female)$/i.test(v.trim()),
    error: "Please answer with only 'male' or 'female'.",
  },
  {
    key: "phone",
    text: "What’s your phone number?",
    validate: (v) => /^\d{11}$/.test(v.trim()),
    error: "We only accept numbers. Phone number must be exactly 11 digits.",
  },
  { key: "whatYouDo", text: "What do you do like your activity? (brief description)" },
  { key: "activities", text: "What are you currently working on?" },
  {
    key: "category",
    text: "Which category best describes you? (Tech / Developer, Web3, Forex Trader, Other)",
  },
  {
    key: "github",
    text: "If you're in tech, share your GitHub (optional)",
    optional: true,
  },
  {
    key: "socials",
    text: "Share your social media handles (WhatsApp, X, Instagram, etc.) you can seprate them with, link 1, link2 and link 3.",
  },
];

const questionLabels = {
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

export default function ChatForm() {
  const [theme, setTheme] = useState("dark");
  const [messages, setMessages] = useState([]);
  const [currentTyping, setCurrentTyping] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState("");
  const [answers, setAnswers] = useState({});
  const [qIndex, setQIndex] = useState(-1);
  const [phase, setPhase] = useState("intro");
  const [showReview, setShowReview] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [editValue, setEditValue] = useState("");
  const messagesEndRef = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, currentTyping]);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      startTyping("Hi! I’m THE WEB DEVELOPER. How are you doing today?");
    }
  }, []);

  const startTyping = (text, callback) => {
    setIsTyping(true);
    setCurrentTyping("");
    let i = 0;
    const interval = setInterval(() => {
      setCurrentTyping(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
        setMessages((prev) => [...prev, { from: "bot", text }]);
        setCurrentTyping("");
        if (callback) setTimeout(callback, 400);
      }
    }, 35);
  };

  const addUserMessage = (text) => {
    setMessages((prev) => [...prev, { from: "user", text }]);
  };

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    addUserMessage(text);
    setInput("");

    if (phase === "intro") {
      startTyping("Glad to hear that! Do you like this dark mode?", () =>
        setPhase("theme"),
      );
      return;
    }

    if (phase === "theme") {
      const positive =
        /yes|great|nice|good|love|perfect|ok|yeah|yep|sure/i.test(text);
      if (positive) {
        startTyping("Great! Let’s continue.", () => askNextQuestion());
      } else {
        startTyping(
          "No problem! You can switch to light mode if you prefer.",
          () => setPhase("theme_choice"),
        );
      }
      return;
    }

    if (phase === "questions") {
      const q = realQuestions[qIndex];
      if (q.validate && !q.validate(text)) {
        startTyping(q.error);
        return;
      }
      setAnswers((prev) => ({ ...prev, [q.key]: text }));
      askNextQuestion();
    }
  };

  const askNextQuestion = () => {
    const next = qIndex + 1;
    if (next >= realQuestions.length) {
      startTyping(
        "All questions are done. Click the button below to review your information before submitting.",
        () => setPhase("review_ready"),
      );
      return;
    }
    setQIndex(next);
    startTyping(realQuestions[next].text);
    setPhase("questions");
  };

  const openReview = () => setShowReview(true);

  const saveEdit = () => {
    if (editingKey) {
      setAnswers((prev) => ({ ...prev, [editingKey]: editValue }));
      setEditingKey(null);
    }
  };

  const doneReview = () => {
    setShowReview(false);
    setPhase("submit_ready");
  };

  const finalSubmit = () => {
    const existing = JSON.parse(localStorage.getItem("applications") || "[]");
    existing.push({ ...answers, submittedAt: new Date().toLocaleString() });
    localStorage.setItem("applications", JSON.stringify(existing));

    startTyping("Goodbye, have a good luck with your portfolio! 🚀", () => {
      setShowSuccess(true);
    });
  };

  const startOver = () => {
    setMessages([]);
    setAnswers({});
    setQIndex(-1);
    setPhase("intro");
    setShowReview(false);
    setShowSuccess(false);
    hasStarted.current = false;
    startTyping("Hi! I’m THE WEB DEVELOPER. How are you doing today?");
  };

  const isDark = theme === "dark";

  return (
    <div
      style={{
        background: isDark ? "#0d0d0d" : "#f4f6f9",
        minHeight: "100vh",
        color: isDark ? "#fff" : "#111",
        position: "relative",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "14px 16px",
          borderBottom: "1px solid #333",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: isDark ? "#111" : "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src={LOGO}
            alt="logo"
            style={{ width: 40, height: 40, borderRadius: "50%" }}
          />
          <div>
            <div style={{ fontWeight: 700 }}>BMS Alpha-Tech Hub</div>
            <div style={{ fontSize: 12, color: "#888" }}>
              Free Portfolio Application
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            style={{
              padding: "6px 12px",
              borderRadius: 20,
              border: "1px solid #555",
              background: "transparent",
              color: isDark ? "#fff" : "#111",
            }}
          >
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
          <button
            onClick={startOver}
            style={{
              padding: "6px 12px",
              borderRadius: 20,
              border: "1px solid #555",
              background: "transparent",
              color: isDark ? "#fff" : "#111",
            }}
          >
            Start Over
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div
        style={{
          padding: 16,
          maxWidth: 700,
          margin: "0 auto",
          paddingBottom: 120,
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 10,
              marginBottom: 12,
              justifyContent: m.from === "user" ? "flex-end" : "flex-start",
            }}
          >
            {m.from === "bot" && (
              <img
                src={LOGO}
                style={{ width: 34, height: 34, borderRadius: "50%" }}
              />
            )}
            <div
              style={{
                background:
                  m.from === "bot" ? (isDark ? "#1e1e1e" : "#fff") : "#2563eb",
                color: m.from === "user" ? "#fff" : isDark ? "#fff" : "#111",
                padding: "14px 18px",
                borderRadius: 18,
                maxWidth: "80%",
                fontSize: "16.5px",
                fontWeight: "500",
                border: m.from === "bot" ? "1px solid #444" : "none",
              }}
            >
              {m.from === "bot" && (
                <div
                  style={{
                    fontSize: 12,
                    color: "#aaa",
                    marginBottom: 6,
                    fontWeight: 700,
                  }}
                >
                  THE WEB DEVELOPER
                </div>
              )}
              {m.text}
            </div>
          </div>
        ))}

        {isTyping && currentTyping && (
          <div style={{ display: "flex", gap: 10 }}>
            <img
              src={LOGO}
              style={{ width: 34, height: 34, borderRadius: "50%" }}
            />
            <div
              style={{
                background: isDark ? "#1e1e1e" : "#fff",
                padding: "14px 18px",
                borderRadius: 18,
                border: "1px solid #444",
                fontSize: "16.5px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "#aaa",
                  marginBottom: 6,
                  fontWeight: 700,
                }}
              >
                THE WEB DEVELOPER
              </div>
              {currentTyping}|
            </div>
          </div>
        )}

        {phase === "theme_choice" && (
          <button
            onClick={() => {
              setTheme("light");
              startTyping("Switched to light mode. Let’s continue.", () =>
                askNextQuestion(),
              );
            }}
            style={{
              margin: "16px 0 0 44px",
              padding: "12px 20px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 20,
              fontWeight: "600",
            }}
          >
            Switch to Light Mode
          </button>
        )}

        {phase === "review_ready" && (
          <button
            onClick={openReview}
            style={{
              margin: "16px 0 0 44px",
              padding: "12px 20px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 20,
              fontWeight: "600",
            }}
          >
            Review your information before submitting
          </button>
        )}

        {phase === "submit_ready" && (
          <button
            onClick={finalSubmit}
            style={{
              margin: "16px 0 0 44px",
              padding: "12px 20px",
              background: "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: 20,
              fontWeight: "600",
            }}
          >
            Submit
          </button>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      {!showReview && phase !== "submit_ready" && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            padding: 12,
            background: isDark ? "#0d0d0d" : "#fff",
            borderTop: "1px solid #333",
          }}
        >
          <div
            style={{
              maxWidth: 700,
              margin: "0 auto",
              display: "flex",
              gap: 10,
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              style={{
                flex: 1,
                padding: "14px 16px",
                borderRadius: 24,
                border: "none",
                background: isDark ? "#1e1e1e" : "#f0f0f0",
                color: isDark ? "#fff" : "#111",
                fontSize: "16px",
              }}
            />
            <button
              onClick={handleSend}
              style={{
                padding: "0 20px",
                borderRadius: 24,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                fontWeight: "600",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReview && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
          }}
        >
          <div
            style={{
              background: isDark ? "#1e1e1e" : "#fff",
              color: isDark ? "#fff" : "#111",
              width: "90%",
              maxWidth: 600,
              maxHeight: "80vh",
              overflow: "auto",
              borderRadius: 16,
              padding: 20,
            }}
          >
            <h3>Review your information</h3>
            {Object.keys(questionLabels).map(
              (key) =>
                answers[key] && (
                  <div
                    key={key}
                    style={{
                      marginBottom: 16,
                      padding: 12,
                      background: isDark ? "#2a2a2a" : "#f8f9fa",
                      borderRadius: 10,
                    }}
                  >
                    <strong>{questionLabels[key]}</strong>
                    {editingKey === key ? (
                      <div style={{ marginTop: 8 }}>
                        <input
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          style={{ width: "100%", padding: 8 }}
                        />
                        <button onClick={saveEdit} style={{ marginTop: 8 }}>
                          Save
                        </button>
                      </div>
                    ) : (
                      <div>
                        <p>{answers[key]}</p>
                        <button
                          onClick={() => {
                            setEditingKey(key);
                            setEditValue(answers[key]);
                          }}
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ),
            )}
            <button
              onClick={doneReview}
              style={{
                width: "100%",
                padding: 12,
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                marginTop: 10,
              }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 60,
          }}
        >
          <div
            style={{
              background: "#fff",
              color: "#111",
              padding: 30,
              borderRadius: 16,
              textAlign: "center",
              maxWidth: 400,
            }}
          >
            <h2>Congratulations! 🎉</h2>
            <p>Your application has been submitted successfully.</p>
            <p>Please wait for the result. Thank YOU</p>
            <button
              onClick={() => (window.location.href = "/")}
              style={{
                marginTop: 20,
                padding: "12px 24px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: 8,
              }}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
