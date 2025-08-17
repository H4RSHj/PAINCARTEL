
import React from 'react';
import { useNavigate } from "react-router-dom";

export default function Cartel() {
  const navigate = useNavigate();

  const handleNavigation = (label) => {
    switch (label) {
      case "Luxury District":
        navigate("/Luxurydistrict");
        break;
      case "The Evaluation":
        navigate("/Evaluation");
        break;
      case "The Protocol":
        navigate("/Protocol");
        break;
      case "The Vault":
        navigate("/Vault");
        break;
      default:
        break;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center", // vertical center
        alignItems: "center",     // horizontal center
        height: "100vh",
        textAlign: "center",
        backgroundColor: "#000000",
        color: "#FFFFFF",
        fontFamily: '"Neue Haas", "Helvetica Neue", Gotham, sans-serif',
        padding: "20px",
        position: "relative",
      }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "fixed",
          top: "50%",
          right: "20px",
          transform: "translateY(-50%)",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "transparent",
          color: "#FFFFFF",
          border: "2px solid #FFFFFF",
          fontSize: "28px",
          fontWeight: "700",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "background-color 0.3s, color 0.3s",
          zIndex: 1000,
        }}
        onMouseOver={(e) => {
          e.target.style.backgroundColor = "#FFFFFF";
          e.target.style.color = "#000000";
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = "transparent";
          e.target.style.color = "#FFFFFF";
        }}
      >
        ←
      </button>

      <h1 style={{
        fontFamily: "'Orbitron', sans-serif",
        marginBottom: "40px",
        fontSize: "2.5rem"
      }}>
        Welcome to the Cartel
      </h1>

      {/* CTA Buttons centered in the page */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "nowrap",
          justifyContent: "center",
        }}
      >
        {["Luxury District", "The Evaluation", "The Protocol", "The Vault"].map((label) => (
          <button
            key={label}
            onClick={() => handleNavigation(label)}
            style={{
              padding: "16px 24px",
              minWidth: "150px",         // ensures buttons take space
              whiteSpace: "nowrap",      // prevents text from wrapping
              backgroundColor: "black",
              color: "white",
              border: "2px solid white",
              borderRadius: "8px",
              fontWeight: "400",
              fontSize: "16px",
              letterSpacing: "0.05em",
              cursor: "pointer",
              transition: "background-color 0.3s, color 0.3s",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "white";
              e.target.style.color = "black";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "black";
              e.target.style.color = "white";
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
