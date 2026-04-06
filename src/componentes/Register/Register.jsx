import "./Register.css";
import { useState } from "react";
import { request } from "../Services/api";

export default function Register({ setPage }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleRegister() {
    await request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ nome, email, senha })
    });

    setPage("login");
  }

  return (
    <div className="login-container">
      <h1>Registrar</h1>

      <input placeholder="Nome" onChange={e => setNome(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} />

      <button onClick={handleRegister}>Criar</button>

      <span onClick={() => setPage("login")}>Voltar</span>
    </div>
  );
}