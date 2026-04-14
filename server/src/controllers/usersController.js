import { getUsers } from '../services/userService.js';
import { sendSuccess } from '../utils/http.js';

export function getUsersController(req, res) {
  sendSuccess(res, getUsers(req.query));
}
