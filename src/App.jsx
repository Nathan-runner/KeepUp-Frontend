import './App.css'
import { useState } from "react";
import Login from "./componentes/Login/Login";
import Register from "./componentes/Register/Register";
import Dashboard from "./componentes/Dashboard/Dashboard";

function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "dashboard" && <Dashboard />}
    </>
  );
}

export default App
