import { USERS } from '../utils/constants';

export const loginUser = (username, password) =>
  USERS.find((u) => u.username === username && u.password === password) || null;
