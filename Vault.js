import react from "react";
import { useNavigate } from "react-router-dom";

export default function Vault(){
    const navigate = useNavigate();
 
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                textAlign: "center",
                backgroundColor: "#000000",
                color: "#FFFFFF",
                fontFamily: '"Neue Haas", "Helvetica Neue", Gotham, sans-serif',
                padding: "20px",
            }}
        >
            <h1 style={{ fontFamily: "'Orbitron', sans-serif" }}>The Vault</h1>
            <p>Welcome to the Vault of the Pain Cartel.</p>

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                style={{
                    position: "fixed",
                    top: "20px",
                    left: "20px",
                    padding: "10px 20px",
                    backgroundColor: "transparent",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "16px",
                }}
            >
                Back
            </button>
        </div>
    );  

}