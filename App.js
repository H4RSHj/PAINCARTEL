import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Cartel from "./cartel";
import LuxuryDistrict from "./LuxuryDistrict";
import Evaluation from "./Evaluation";
import Vault from "./Vault"; 
import Protocol from "./Protocol";  



export default function App() {
  return (
    <Router>
      <Routes>
        {/* Default Home page */}
        <Route path="/" element={<Home />} />
        
        {/* Cartel page */}
        <Route path="/cartel" element={<Cartel />} />

        {/* Luxury District page */}
        <Route path="/LuxuryDistrict" element={<LuxuryDistrict />} />

        {/* Evaluation page */}
        <Route path="/Evaluation" element={<Evaluation />} />
        {/* Vault page */}
        <Route path="/Vault" element={<Vault />} />
        {/* Protocol page */}
        <Route path="/Protocol" element={<Protocol />} />
        
      </Routes>
    </Router>
  );
}

