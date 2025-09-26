import { useParams } from "react-router-dom";

const Analysis = () => {
  const { fileId } = useParams();

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Résultats de l'analyse pour le fichier #{fileId}</h2>
      <p>✅ Aucune erreur de syntaxe détectée</p>
      <p>⚠ Recommandation : utiliser des procédures stockées pour SPX_Update</p>
      <div style={{ marginTop: "1rem" }}>
        <button>Exécuter SPX_Read</button>
        <button>Exécuter SPX_Update</button>
        <button>Exécuter SPX_Delete</button>
        <button>Exécuter SPX_Get</button>
      </div>
    </div>
  );
};

export default Analysis;
