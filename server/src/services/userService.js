import { store } from '../data/store.js';
import { buildPaginatedResponse } from '../utils/pagination.js';

export function getUsers(query = {}) {
  const { search = '', page = 1, limit = 5 } = query;
  const searchTerm = search.trim().toLowerCase();

  const filteredUsers = store.users.filter(user => {
    if (!searchTerm) return true;

    return (
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
  });

  return buildPaginatedResponse(filteredUsers, page, limit);
}
