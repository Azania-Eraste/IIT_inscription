// src/pages/Home.jsx
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div style={{ minHeight: "100vh", width: "auto", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        backgroundColor: "#ff0000",
        color: "#ffffff",
        padding: "auto 25px",
      }}>
        <h1 style={{ fontSize: "clamp(3rem, 7vw, 4rem)", marginBottom: "1rem" }}>
          Bienvenue à l'Institut Ivoirien de Technologie
        </h1>
        <p style={{ maxWidth: "700px", lineHeight: "1.6", fontSize: "clamp(1.5rem, 2vw, 1.7rem)" }}>
          L'IIT forme des professionnels compétents et innovants dans les domaines du numérique et du génie logiciel. 
          Rejoignez-nous pour développer vos compétences et participer à des projets passionnants.
        </p>
      </main>
    </div>
  );
};

export default Home;
