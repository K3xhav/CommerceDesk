import api from '../../../services/api';

export async function getProducts(params) {
  const { data } = await api.get('/products', { params });
  return data.data;
}

export async function getProductById(id) {
  const { data } = await api.get(`/products/${id}`);
  return data.data;
}

export async function createProduct(payload) {
  const { data } = await api.post('/products', payload);
  return data.data;
}

export async function updateProduct(id, payload) {
  const { data } = await api.put(`/products/${id}`, payload);
  return data.data;
}

export async function deleteProduct(id) {
  await api.delete(`/products/${id}`);
}
