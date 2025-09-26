import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const classes = [
  "L2 Informatique",
  "L2 Génie Logiciel",
  "L3 Réseaux",
  "L3 IA"
];

const Classe = () => {
  return (
    <div style={{ minHeight: "100vh", width: "auto", backgroundColor: "#ffffff" }}>
      <Navbar />
      <main style={{ padding: "80px 20px 20px", textAlign: "center" }}>
        <h2 style={{ color: "#ff0000", marginBottom: "2rem" }}>Nos Classes</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1.5rem"
        }}>
          {classes.map(c => (
            <Link 
              key={c} 
              to={`/classe_etudiant/${encodeURIComponent(c)}`}
              style={{
                border: "2px solid #ff0000",
                borderRadius: "8px",
                padding: "1rem 2rem",
                minWidth: "180px",
                color: "#000",
                fontWeight: "bold",
                textDecoration: "none"
              }}
            >
              {c}
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Classe;
