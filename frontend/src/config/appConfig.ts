import { API_BASE_URL } from '../constants/apiEndpoints';

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || API_BASE_URL,
};
