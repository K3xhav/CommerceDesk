export function buildPaginatedResponse(items, page = 1, limit = 5) {
  const safePage = Math.max(Number(page) || 1, 1);
  const safeLimit = Math.max(Number(limit) || 5, 1);
  const offset = (safePage - 1) * safeLimit;
  const paginatedItems = items.slice(offset, offset + safeLimit);

  return {
    items: paginatedItems,
    meta: {
      page: safePage,
      limit: safeLimit,
      totalItems: items.length,
      totalPages: Math.max(Math.ceil(items.length / safeLimit), 1)
    }
  };
}
