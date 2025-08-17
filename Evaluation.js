import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Evaluation() {
    const navigate = useNavigate();
  const [choice, setChoice] = useState("");

  return (
    <div
      style={{
        backgroundColor: "#000",
        color: "#fff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px",
        fontFamily: "'Orbitron', sans-serif",
      }}
    >
         {/* Quit button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          padding: "8px 16px",
          backgroundColor: "transparent",
          color: "#fff",
          border: "1px solid #fff",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "14px",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#fff";
          e.target.style.color = "#000";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "transparent";
          e.target.style.color = "#fff";
        }}
      >
        Quit
      </button>
      {/* Heading at top */}
      <h1 style={{ marginTop: "20px", marginBottom: "20px" }}>
        CARTEL QUIZ 
      </h1>
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: "40px" }}>
       THE EVALUATION
        </h2>
        <br></br>

      {/* Question */}
      <p style={{ fontSize: "20px", marginBottom: "20px" }}>
        Consistency or Discipline?
      </p>

      {/* Radio buttons with glow */}
      <div style={{ display: "flex", gap: "40px", fontSize: "18px" }}>
        {["Consistency", "Discipline"].map((option) => (
          <label
            key={option}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.3s ease",
            }}
          >
            <input
              type="radio"
              name="evaluation"
              value={option}
              checked={choice === option}
              onChange={(e) => setChoice(e.target.value)}
              style={{
                accentColor: "#0ff", // makes radio cyan
                width: "18px",
                height: "18px",
              }}
            />
            <span
              style={{
                transition: "color 0.3s, text-shadow 0.3s",
                color: choice === option ? "#0ff" : "#fff",
                textShadow:
                  choice === option ? "0 0 8px #0ff, 0 0 16px #0ff" : "none",
              }}
            >
              {option}
            </span>
          </label>
        ))}
      </div>

      {/* Animated Result */}
      {choice && (
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ marginTop: "30px", fontSize: "18px", color: "#0ff" }}
        >
          You selected: <strong>{choice}</strong>
        </motion.p>
      )}
    </div>
  );
}