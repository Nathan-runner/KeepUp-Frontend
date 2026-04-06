import "./Login.css";
import { useState } from "react";
import { request } from "../Services/api.js";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    const data = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, senha })
    });

    localStorage.setItem("token", data.token);
    setPage("dashboard");
  }

  return (
    <div className="login-container">
      <h1>Login</h1>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} />

      <button onClick={handleLogin}>Entrar</button>

      <span onClick={() => setPage("register")}>Criar conta</span>
    </div>
  );
}