// src/pages/Filiere.jsx
import Navbar from "../components/Navbar";

const filieres = [
  { id: 1, nom: "Informatique" },
  { id: 2, nom: "Génie Logiciel" },
  { id: 3, nom: "Réseaux et Télécoms" },
  { id: 4, nom: "Intelligence Artificielle" },
];

const Filiere = () => {
  return (
    <div style={{ minHeight: "100vh", width: "auto", backgroundColor: "#ffffff" }}>
      <Navbar />
      <main style={{
        padding: "80px 20px 20px", 
        textAlign: "center"
      }}>
        <h2 style={{ color: "#ff0000", marginBottom: "2rem" }}>Nos Filières</h2>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "1.5rem"
        }}>
          {filieres.map(f => (
            <div key={f.id} style={{
              border: "2px solid #ff0000",
              borderRadius: "8px",
              padding: "1rem 2rem",
              minWidth: "180px",
              color: "#000",
              fontWeight: "bold"
            }}>
              {f.nom}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Filiere;
