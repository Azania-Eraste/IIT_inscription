// src/components/Navbar.jsx
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{
      padding: "1rem",
      backgroundColor: "#000000",
      color: "#ffffff",
      width: "100%",
      boxSizing: "border-box",
      display: "flex",
      justifyContent: "space-between",

      alignItems: "center",
      flexWrap: "wrap"
    }}>
      <Link to="/" style={{ color: "#ffffff", fontWeight: "bold", textDecoration: "none" }}>IIT</Link>
      <div style={{ display: "flex", gap: "1.5rem" , justifyContent: "space-evenly"}}>
      <Link to="/inscription" style={{ color: "#ffffff", fontWeight: "bold", textDecoration: "none" }}>Inscription</Link>
      <Link to="/filiere" style={{ color: "#ffffff", fontWeight: "bold", textDecoration: "none" }}>Filière</Link>
      <Link to="/classe" style={{ color: "#ffffff", fontWeight: "bold", textDecoration: "none" }}>Classe</Link>
      <Link to="/dashboard" style={{
        color: "#000000",
        backgroundColor: "#ff0000",
        padding: "0.5rem 1rem",
        borderRadius: "6px",
        fontWeight: "bold",
        textDecoration: "none"
      }}>Dashboard</Link></div>
      
    </nav>
  );
};

export default Navbar;
