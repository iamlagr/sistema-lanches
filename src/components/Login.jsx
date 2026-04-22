import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const resposta = await fetch("http://localhost:3001/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          senha
        })
      });

      const data = await resposta.json();

      if (!resposta.ok) {
        setErro(data.error);
        return;
      }

      onLogin(data);
    } catch {
      setErro("Erro ao conectar com o servidor");
    }
  }

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleLogin}>
        <h1 style={styles.title}>Lanches & Cia</h1>

        <input
          style={styles.input}
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {erro && <p style={styles.error}>{erro}</p>}

        <button style={styles.button} type="submit">
          Entrar
        </button>
      </form>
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
    display: "flex",
    flexDirection: "column",
    width: "320px",
    gap: "15px"
  },

  title: {
    color: "#f59e0b",
    textAlign: "center"
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #333",
    background: "#1c1e24",
    color: "#fff"
  },

  button: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#f59e0b",
    fontWeight: "bold",
    cursor: "pointer"
  },

  error: {
    color: "#ef4444",
    textAlign: "center"
  }
};