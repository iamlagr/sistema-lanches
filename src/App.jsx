import { useState } from "react";
import Login from "./components/Login";

export default function App() {
  const [usuario, setUsuario] = useState(null);

  const handleLogout = () => {
    setUsuario(null);
  };

  if (!usuario) {
    return <Login onLogin={setUsuario} />;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Lanches & Cia</h1>

        <p>
          Bem-vindo, <strong>{usuario.nome}</strong>
        </p>

        <p>
          Cargo: <strong>{usuario.cargo}</strong>
        </p>

        <button style={styles.button} onClick={handleLogout}>
          Sair
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111317"
  },

  card: {
    background: "#252830",
    padding: "30px",
    borderRadius: "12px",
    color: "#fff",
    textAlign: "center",
    width: "350px"
  },

  title: {
    color: "#f59e0b"
  },

  button: {
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    background: "#f59e0b",
    cursor: "pointer",
    fontWeight: "bold"
  }
};