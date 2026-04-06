const API = "http://localhost:3000"; // ou deploy depois

export async function request(path, options = {}) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
      ...options.headers
    }
  });

  return res.json();
}