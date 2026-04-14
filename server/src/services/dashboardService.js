import { store } from '../data/store.js';

export function getDashboardStats() {
  const completedOrders = store.orders.filter(order => order.status === 'Completed');
  const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0);
  const breakdownMap = store.orders.reduce((accumulator, order) => {
    accumulator[order.status] = (accumulator[order.status] || 0) + 1;
    return accumulator;
  }, {});

  return {
    totalProducts: store.products.length,
    totalOrders: store.orders.length,
    totalUsers: store.users.length,
    recentOrders: [...store.orders]
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
      .slice(0, 5),
    revenueSummary: {
      totalRevenue,
      completedOrders: completedOrders.length
    },
    statusBreakdown: Object.entries(breakdownMap).map(([status, count]) => ({
      status,
      count
    }))
  };
}
