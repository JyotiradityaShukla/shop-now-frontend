import api from './axios';

export const getProducts    = (params) => api.get('/products', { params });
export const getProductById = (id)     => api.get(`/products/${id}`);
export const getCategories  = ()       => api.get('/products/categories');
export const createProduct  = (data)   => api.post('/products', data);
export const getMyProducts  = ()       => api.get('/my/products');
