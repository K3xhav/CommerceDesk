import { store } from '../data/store.js';
import { buildPaginatedResponse } from '../utils/pagination.js';

export function getOrders(query = {}) {
  const { search = '', status = '', sort = 'desc', page = 1, limit = 5 } = query;
  const searchTerm = search.trim().toLowerCase();

  const filteredOrders = store.orders
    .filter(order => {
      const matchesSearch = searchTerm
        ? order.customerName.toLowerCase().includes(searchTerm)
        : true;
      const matchesStatus = status ? order.status === status : true;
      return matchesSearch && matchesStatus;
    })
    .sort((left, right) => {
      const difference =
        new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime();
      return sort === 'asc' ? difference : -difference;
    });

  return buildPaginatedResponse(filteredOrders, page, limit);
}

export function findOrderById(id) {
  return store.orders.find(order => order.id === id) || null;
}

export function updateOrderStatus(id, status) {
  const order = findOrderById(id);

  if (!order) {
    return null;
  }

  order.status = status;
  return order;
}
