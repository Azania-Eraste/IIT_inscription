import { Link } from "react-router-dom";

const files = [
  { id: 1, name: "Inscription.sql" },
  { id: 2, name: "Classe.sql" },
  { id: 3, name: "Etudiant.sql" },
];

const FileList = () => (
  <div>
    {files.map(file => (
      <div key={file.id} style={{ margin: "1rem 0", padding: "1rem", border: "1px solid #ccc" }}>
        <h3>{file.name}</h3>
        <Link to={`/file/${file.id}`}>
          <button>Voir détails</button>
        </Link>
      </div>
    ))}
  </div>
);

export default FileList;
