const API_URL = "http://localhost:3000/products";

async function obtenerProductos(page = 1) {
  const res = await fetch(`${API_URL}?page=${page}&limit=4`);
  return await res.json();
}