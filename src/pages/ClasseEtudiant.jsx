import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const etudiantsParClasse = {
  "L2 Informatique": [
    { id: 1, nom: "Kouadio Azania" },
    { id: 2, nom: "Marie Diallo" }
  ],
  "L2 Génie Logiciel": [
    { id: 1, nom: "Paul Yao" }
  ],
  "L3 Réseaux": [
    { id: 1, nom: "Eric Kone" }
  ],
  "L3 IA": [
    { id: 1, nom: "Awa Konan" }
  ]
};

const ClasseEtudiant = () => {
  const { classe } = useParams();
  const etudiants = etudiantsParClasse[decodeURIComponent(classe)] || [];

  return (
    <div style={{ minHeight: "100vh", width: "auto", backgroundColor: "#ffffff" }}>
      <Navbar />
      <main style={{ padding: "80px 20px 20px" }}>
        <h2 style={{ color: "#ff0000", textAlign: "center", marginBottom: "2rem" }}>
          Étudiants de la classe : {decodeURIComponent(classe)}
        </h2>
        {etudiants.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0, maxWidth: "400px", margin: "0 auto" }}>
            {etudiants.map(e => (
              <li key={e.id} style={{
                border: "2px solid #ff0000",
                padding: "0.5rem 1rem",
                marginBottom: "0.5rem",
                borderRadius: "6px",
                fontWeight: "bold"
              }}>
                {e.nom}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ textAlign: "center" }}>Aucun étudiant trouvé pour cette classe.</p>
        )}
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link to="/classe_filiere" style={{
            color: "#ffffff",
            backgroundColor: "#ff0000",
            padding: "0.5rem 1rem",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "bold"
          }}>
            Retour aux classes
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ClasseEtudiant;
