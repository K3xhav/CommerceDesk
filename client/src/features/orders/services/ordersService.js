import api from '../../../services/api';

export async function getOrders(params) {
  const { data } = await api.get('/orders', { params });
  return data.data;
}

export async function getOrderById(id) {
  const { data } = await api.get(`/orders/${id}`);
  return data.data;
}

export async function updateOrderStatus(id, status) {
  const { data } = await api.patch(`/orders/${id}/status`, { status });
  return data.data;
}
