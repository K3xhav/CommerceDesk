import { getDashboardStats } from '../services/dashboardService.js';
import { sendSuccess } from '../utils/http.js';

export function getDashboardStatsController(req, res) {
  sendSuccess(res, getDashboardStats());
}
