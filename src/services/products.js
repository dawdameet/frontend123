import api from './api';

export const adminCreateProduct = async (payload) => {
  const { data } = await api.post('/products', payload);
  return data;
};

export const adminUpdateProduct = async (id, updates) => {
  const { data } = await api.put(`/products/${id}`, updates);
  return data;
};

export const adminDeleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};
