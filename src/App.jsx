import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Filiere from "./pages/Filiere";
import Classe from "./pages/Classe";
import Inscription from "./pages/Inscription";
import ClasseFiliere from "./pages/ClasseFiliere";
import ClasseEtudiant from "./pages/ClasseEtudiant";
import Dashboard from "./pages/DashBoard";


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/filiere" element={<Filiere />} />
        <Route path="/classe" element={<Classe />} />
        <Route path="/classe_filiere" element={<ClasseFiliere />} />
        <Route path="/classe_etudiant/:classe" element={<ClasseEtudiant />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
