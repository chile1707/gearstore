import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:8080/api'
});

export async function fetchProducts() {
  const res = await API.get('/products');
  return res.data;
}
export async function createProduct(p) {
  const res = await API.post('/products', p);
  return res.data;
}
export async function updateProduct(id, p) {
  const res = await API.put(`/products/${id}`, p);
  return res.data;
}
export async function deleteProduct(id) {
  await API.delete(`/products/${id}`);
}

export async function fetchUsers() {
  const res = await API.get('/users');
  return res.data;
}
export async function createUser(u) {
  const res = await API.post('/users', u);
  return res.data;
}
