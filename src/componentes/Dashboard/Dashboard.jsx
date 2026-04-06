import "./Dashboard.css";
import FolderList from "../Folder/FolderList";
import NoteList from "../Notes/NoteList";
import { useState } from "react";

export default function Dashboard() {
  const [selectedFolder, setSelectedFolder] = useState(null);

  return (
    <div className="dashboard">
      <FolderList setSelectedFolder={setSelectedFolder} />
      <NoteList folderId={selectedFolder} />
    </div>
  );
}