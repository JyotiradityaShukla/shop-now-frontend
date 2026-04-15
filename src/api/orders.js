import api from './axios';

export const placeOrder   = (data) => api.post('/orders', data);
export const getOrderById = (id)   => api.get(`/orders/${id}`);
