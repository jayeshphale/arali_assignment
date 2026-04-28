import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  timeout: 5000,
});

export const fetchCustomers = () => api.get('/customers');
export const addCustomer = (customer) => api.post('/customers', customer);
export const removeCustomer = (id) => api.delete(`/customers/${id}`);
