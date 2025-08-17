import React from 'react';
import { Link } from 'react-router-dom';


export default function Home() {
  return (
    <div>
      <img
        src="/cartelimages/PCLogo.png"
        alt="Pain Cartel Logo"
        style={{
          position: "fixed",   // keeps it fixed on top-left
          top: "20px",
          left: "20px",
          width: "100px", // adjust size as needed
          height: "100px",
          borderRadius: "50%", // makes it circular
          objectFit: "cover",
          zIndex: 1000         // ensures it stays above other content
        }}
      />
      <header>
        <h1
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
            fontWeight: 600, // Apple uses medium-bold
            fontSize: "64px", // Big & clean
            letterSpacing: "-1px", // slight negative spacing for tight look
            lineHeight: "1.1",
            color: "#fff",
            margin: "20px 0",
            textAlign: "center",
          }}
        >
          PAIN CARTEL
        </h1>
        <h2 style={{ fontFamily: "'Orbitron', sans-serif" }}>
          PAIN | DISCIPLINE | EVOLVE
        </h2>
      </header>
      <main>
        {/* Quiz and progress components will be added here later */}
        <p
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 400,
            textAlign: "center",
            marginTop: "20px",
            color: "white",   // simple white text
          }}
        >
          Welcome to the Pain Cartel app. Your blueprint for discipline and mastery.
        </p>
        <br>
        </br>
        <img
          src="/cartelimages/warrior.png"
          alt="Cartel Animation"
          style={{ width: "100%", borderRadius: "8px", marginBottom: "20px" }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <Link to="/cartel" style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "10px 20px",
                backgroundColor: "black", // No fill
                color: "white",                  // White text
                border: "2px solid white",       // White outline
                borderRadius: "5px",
                fontSize: "16px",
                cursor: "pointer",
              }}

            >
              Enter The Cartel
            </button>
          </Link>
        </div>
      </main>
      <footer>
        <small>© 2025 Pain Cartel</small>
      </footer>
    </div>
  );
}