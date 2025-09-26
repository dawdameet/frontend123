import api from './api';

export const createOrder = async (cartItems) => {
  // Transform cart items to backend payload
  const items = cartItems.map((item) => ({
    productId: item.id,
    quantity: item.quantity,
  }));
  const { data } = await api.post('/orders', { items });
  return data;
};

export const getMyOrders = async () => {
  const { data } = await api.get('/orders');
  return data;
};

export const adminGetAllOrders = async () => {
  const { data } = await api.get('/orders/all');
  return data;
};

export const adminUpdateOrderStatus = async (orderId, status) => {
  const { data } = await api.put(`/orders/${orderId}/status`, { status });
  return data;
};
