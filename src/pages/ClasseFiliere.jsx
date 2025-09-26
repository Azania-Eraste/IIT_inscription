// src/pages/ClasseFiliere.jsx
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const filieres = [
  {
    id: 1,
    nom: "Informatique",
    classes: ["L2 Informatique", "L3 Informatique"]
  },
  {
    id: 2,
    nom: "Génie Logiciel",
    classes: ["L2 Génie Logiciel", "L3 Génie Logiciel"]
  },
  {
    id: 3,
    nom: "Réseaux et Télécoms",
    classes: ["L2 Réseaux", "L3 Réseaux"]
  },
  {
    id: 4,
    nom: "Intelligence Artificielle",
    classes: ["L2 IA", "L3 IA"]
  }
];

const ClasseFiliere = () => {
  return (
    <div style={{ minHeight: "100vh", width: "auto", backgroundColor: "#ffffff" }}>
      <Navbar />
      <main style={{ padding: "80px 20px 20px" }}>
        <h2 style={{ color: "#ff0000", marginBottom: "2rem", textAlign: "center" }}>Classes par Filière</h2>
        {filieres.map(f => (
          <div key={f.id} style={{ marginBottom: "2rem" }}>
            <h3 style={{ color: "#000", marginBottom: "0.5rem" }}>{f.nom}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              {f.classes.map(c => (
                <Link 
                  key={c} 
                  to={`/classe_etudiant/${encodeURIComponent(c)}`}
                  style={{
                    border: "2px solid #ff0000",
                    padding: "0.5rem 1rem",
                    borderRadius: "6px",
                    textDecoration: "none",
                    color: "#000",
                    fontWeight: "bold"
                  }}
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default ClasseFiliere;
