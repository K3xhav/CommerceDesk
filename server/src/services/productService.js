import { store } from '../data/store.js';
import { buildPaginatedResponse } from '../utils/pagination.js';

export function getProducts(query = {}) {
  const { search = '', category = '', page = 1, limit = 5 } = query;
  const searchTerm = search.trim().toLowerCase();

  const filteredProducts = store.products.filter(product => {
    const matchesSearch = searchTerm
      ? product.name.toLowerCase().includes(searchTerm)
      : true;
    const matchesCategory = category ? product.category === category : true;
    return matchesSearch && matchesCategory;
  });

  return buildPaginatedResponse(filteredProducts, page, limit);
}

export function findProductById(id) {
  return store.products.find(product => product.id === id) || null;
}

export function createProduct(payload) {
  const product = {
    id: `prd_${Date.now()}`,
    name: payload.name.trim(),
    description: payload.description.trim(),
    category: payload.category.trim(),
    price: Number(payload.price),
    stock: Number(payload.stock),
    createdAt: new Date().toISOString()
  };

  store.products.unshift(product);
  return product;
}

export function updateProduct(id, payload) {
  const product = findProductById(id);

  if (!product) {
    return null;
  }

  Object.assign(product, {
    name: payload.name.trim(),
    description: payload.description.trim(),
    category: payload.category.trim(),
    price: Number(payload.price),
    stock: Number(payload.stock)
  });

  return product;
}

export function deleteProduct(id) {
  const productIndex = store.products.findIndex(product => product.id === id);

  if (productIndex === -1) {
    return false;
  }

  store.products.splice(productIndex, 1);
  return true;
}
