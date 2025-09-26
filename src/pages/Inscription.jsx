// src/pages/Inscription.jsx
import { useState } from "react";
import Navbar from "../components/Navbar";

const Inscription = () => {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    filiere: "",
    classe: ""
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert(`Inscription simulée réussie pour ${formData.nom} ${formData.prenom}`);
    setFormData({ nom: "", prenom: "", email: "", filiere: "", classe: "" });
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", width: "auto" }}>
      <Navbar />
      <main style={{
        height: "calc(100vh - 80px)",
        display: "flex",
        flexDirection: "column",
        width: "auto",
        justifyContent: "center",
        alignItems: "center",
        padding: "auto 20px",
      }}>
        <form onSubmit={handleSubmit} style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
          maxWidth: "500px",
          padding: "2rem",
          border: "2px solid #ff0000",
          borderRadius: "10px",
          margin: "auto"
        }}>
          <h2 style={{ color: "#ff0000", textAlign: "center" }}>Formulaire d'Inscription</h2>

          <input type="text" name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} required style={{ padding: "0.5rem" }}/>
          <input type="text" name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} required style={{ padding: "0.5rem" }}/>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={{ padding: "0.5rem" }}/>
          <select name="filiere" value={formData.filiere} onChange={handleChange} required style={{ padding: "0.5rem" }}>
            <option value="">Sélectionnez une filière</option>
            <option value="Informatique">Informatique</option>
            <option value="Génie Logiciel">Génie Logiciel</option>
            <option value="Réseaux et Télécoms">Réseaux et Télécoms</option>
            <option value="IA">Intelligence Artificielle</option>
          </select>
          <select name="classe" value={formData.classe} onChange={handleChange} required style={{ padding: "0.5rem" }}>
            <option value="">Sélectionnez une classe</option>
            <option value="L2 Informatique">L2 Informatique</option>
            <option value="L2 Génie Logiciel">L2 Génie Logiciel</option>
            <option value="L3 Réseaux">L3 Réseaux</option>
            <option value="L3 IA">L3 IA</option>
          </select>

          <button type="submit" style={{
            padding: "0.75rem",
            backgroundColor: "#ff0000",
            color: "#ffffff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold"
          }}>
            S'inscrire
          </button>
        </form>
      </main>
    </div>
  );
};

export default Inscription;
