import axios from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL?.replace(/\/$/, '');

if (!BASE_URL) {
  console.warn('⚠️ VITE_BASE_URL is not defined');
}

export default BASE_URL;
export const fetchCustomers = () => axios.get(`${BASE_URL}/customers`);
export const addCustomer = (customer) => axios.post(`${BASE_URL}/customers`, customer);
export const removeCustomer = (id) => axios.delete(`${BASE_URL}/customers/${id}`);
