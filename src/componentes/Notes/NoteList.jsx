import "./Note.css";
import { useEffect, useState } from "react";
import { request } from "../Services/api";

export default function NoteList({ folderId }) {
  const [notes, setNotes] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [conteudo, setConteudo] = useState("");

  useEffect(() => {
    async function loadNotes() {
      if (!folderId) return;

      try {
        const data = await request(`/notes/${folderId}`);
        setNotes(data);
      } catch (error) {
        console.error("Erro ao carregar notas:", error);
      }
    }

    loadNotes();
  }, [folderId]);

  async function create() {
    if (!folderId) return;

    try {
      await request("/notes", {
        method: "POST",
        body: JSON.stringify({
          titulo,
          conteudo,
          FolderId: folderId
        })
      });

      const data = await request(`/notes/${folderId}`);
      setNotes(data);

      setTitulo("");
      setConteudo("");
    } catch (error) {
      console.error("Erro ao criar nota:", error);
    }
  }

  return (
    <div className="notes">
      <h2>Notas</h2>

      <input
        placeholder="Título"
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
      />

      <input
        placeholder="Conteúdo"
        value={conteudo}
        onChange={e => setConteudo(e.target.value)}
      />

      <button onClick={create}>Criar</button>

      {notes.map(n => (
        <div key={n.id}>
          <strong>{n.titulo}</strong>
          <p>{n.conteudo}</p>
        </div>
      ))}
    </div>
  );
}