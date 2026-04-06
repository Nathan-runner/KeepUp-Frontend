import "./Folder.css";
import { useEffect, useState } from "react";
import { request } from "../Services/api";

export default function FolderList({ setSelectedFolder }) {
  const [folders, setFolders] = useState([]);
  const [titulo, setTitulo] = useState("");

  useEffect(() => {
    async function loadFolders() {
      try {
        const data = await request("/folders");
        setFolders(data);
      } catch (error) {
        console.error("Erro ao carregar pastas:", error);
      }
    }

    loadFolders();
  }, []);

  async function create() {
    try {
      await request("/folders", {
        method: "POST",
        body: JSON.stringify({ titulo })
      });

      // recarrega lista
      const data = await request("/folders");
      setFolders(data);

      setTitulo("");
    } catch (error) {
      console.error("Erro ao criar pasta:", error);
    }
  }

  return (
    <div className="folder">
      <h2>Pastas</h2>

      <input
        placeholder="Nova pasta"
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
      />

      <button onClick={create}>Criar</button>

      {folders.map(f => (
        <div key={f.id} onClick={() => setSelectedFolder(f.id)}>
          {f.titulo}
        </div>
      ))}
    </div>
  );
}