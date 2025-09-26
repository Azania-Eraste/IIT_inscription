import { useState } from "react";
import Navbar from "../components/Navbar";

// Modèles (classes JS)
class Etudiant {
  constructor({
    etuMatricule,
    etuNom,
    etuPrenom,
    etuClasseActuel,
    anAcadem,
    etuMoyAnGen
  }) {
    this.etuMatricule = etuMatricule || "";
    this.etuNom = etuNom || "";
    this.etuPrenom = etuPrenom || "";
    this.etuClasseActuel = etuClasseActuel || "";
    this.anAcadem = anAcadem || "";
    this.etuMoyAnGen = etuMoyAnGen || 0;
  }
}

class Filiere {
  constructor({ filiCode, filiDesignation, filiDescription }) {
    this.filiCode = filiCode || "";
    this.filiDesignation = filiDesignation || "";
    this.filiDescription = filiDescription || "";
  }
}

class ClasseNiveau {
  constructor({
    classeCode,
    classeDesignation,
    filiCode,
    classeSallePrinci,
    classeNomDelegue,
    modifUser,
    modifDate
  }) {
    this.classeCode = classeCode || "";
    this.classeDesignation = classeDesignation || "";
    this.filiCode = filiCode || "";
    this.classeSallePrinci = classeSallePrinci || "";
    this.classeNomDelegue = classeNomDelegue || "";
    this.modifUser = modifUser || "";
    this.modifDate = modifDate || null;
  }
}

// Données initiales
const initialData = {
  etudiants: [
    new Etudiant({
      etuMatricule: "ETU001",
      etuNom: "Kouadio",
      etuPrenom: "Azania",
      etuClasseActuel: "L2INF",
      anAcadem: "2024-2025",
      etuMoyAnGen: 14.5
    })
  ],
  filieres: [
    new Filiere({ filiCode: "INF", filiDesignation: "Informatique", filiDescription: "..." })
  ],
  classes: [
    new ClasseNiveau({
      classeCode: "L2INF",
      classeDesignation: "L2 Informatique",
      filiCode: "INF",
      classeSallePrinci: "A101",
      classeNomDelegue: "Marie Diallo",
      modifUser: "Admin",
      modifDate: new Date()
    })
  ]
};

// Tables pour le dashboard
const tables = [
  { name: "Étudiants", key: "etudiants", fields: ["etuMatricule", "etuNom", "etuPrenom", "etuClasseActuel", "anAcadem", "etuMoyAnGen"] },
  { name: "Filières", key: "filieres", fields: ["filiCode", "filiDesignation", "filiDescription"] },
  { name: "Classes", key: "classes", fields: ["classeCode", "classeDesignation", "filiCode", "classeSallePrinci", "classeNomDelegue"] }
];

const Dashboard = () => {
  const [activeTable, setActiveTable] = useState(null);
  const [activeAction, setActiveAction] = useState(null);
  const [data, setData] = useState(initialData);
  const [formInputs, setFormInputs] = useState({});

  const handleInputChange = (e, field) => {
    setFormInputs({ ...formInputs, [field]: e.target.value });
  };

  const handleAdd = () => {
    if (!activeTable) return;
    const tableObj = tables.find(t => t.name === activeTable);
    const key = tableObj.key;

    let newItem;
    if (key === "etudiants") {
      newItem = new Etudiant(formInputs);
    } else if (key === "filieres") {
      newItem = new Filiere(formInputs);
    } else if (key === "classes") {
      newItem = new ClasseNiveau(formInputs);
    }

    setData({ ...data, [key]: [...data[key], newItem] });
    setFormInputs({});
    alert(`${activeTable} ajouté avec succès !`);
  };

  const renderContent = () => {
    if (!activeTable || !activeAction) return <p>Sélectionnez une table et une action.</p>;
    const tableObj = tables.find(t => t.name === activeTable);
    const key = tableObj.key;

    if (activeAction === "Afficher") {
      const items = data[key];
      if (!items || items.length === 0) return <p>Aucune donnée disponible</p>;

      return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#ff0000", color: "#fff" }}>
              {tableObj.fields.map(field => (
                <th key={field} style={{ border: "1px solid #000", padding: "0.5rem" }}>{field}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: "1px solid #000" }}>
                {tableObj.fields.map(field => (
                  <td key={field} style={{ padding: "0.5rem" }}>{item[field]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }

    // Formulaire Ajouter
    return (
      <div style={{ maxWidth: "400px" }}>
        {tableObj.fields.map(field => (
          <div key={field} style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.3rem" }}>{field}</label>
            <input
              type={field === "etuMoyAnGen" ? "number" : "text"}
              value={formInputs[field] || ""}
              onChange={e => handleInputChange(e, field)}
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </div>
        ))}
        <button
          onClick={handleAdd}
          style={{
            backgroundColor: "#ff0000",
            color: "#fff",
            border: "none",
            padding: "0.5rem 1rem",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Ajouter
        </button>
      </div>
    );
  };

  return (
    <div style={{ display: "block", minHeight: "100vh", width: "100%" }}>
      <Navbar />
      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <aside style={{
          width: "220px",
          height: "100vh",
          backgroundColor: "#000",
          color: "#fff",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem"
        }}>
          <h3 style={{ color: "#ff0000" }}>Tables</h3>
          {tables.map(t => (
            <div key={t.name}>
              <button
                onClick={() => setActiveTable(t.name)}
                style={{
                  width: "100%",
                  background: activeTable === t.name ? "#ff0000" : "#222",
                  color: "#fff",
                  padding: "0.5rem",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  textAlign: "left"
                }}
              >
                {t.name}
              </button>
              {activeTable === t.name && (
                <div style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {["Afficher", "Ajouter"].map(a => (
                    <button
                      key={a}
                      onClick={() => setActiveAction(a)}
                      style={{
                        background: activeAction === a ? "#ff0000" : "#444",
                        color: "#fff",
                        border: "none",
                        padding: "0.3rem 0.5rem",
                        cursor: "pointer",
                        textAlign: "left"
                      }}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </aside>

        {/* Main Content */}
        <main style={{
          flex: 1,
          padding: "2rem",
          backgroundColor: "#fff",
          color: "#000",
          overflowY: "auto"
        }}>
          <h2 style={{ color: "#ff0000", marginBottom: "1rem" }}>
            {activeTable ? `${activeAction || ""} ${activeTable}` : "Dashboard"}
          </h2>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
