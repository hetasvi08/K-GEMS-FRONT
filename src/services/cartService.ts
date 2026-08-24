import api from './api';

export const cartService = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  addToCart: async (productId: string, quantity: number, selectedVariant?: string) => {
    const response = await api.post('/cart/add', { productId, quantity, selectedVariant });
    return response.data;
  },

  updateCartItem: async (productId: string, quantity: number, selectedVariant?: string) => {
    const response = await api.put(`/cart/update/${productId}`, { quantity, selectedVariant });
    return response.data;
  },

  removeFromCart: async (productId: string, selectedVariant?: string) => {
    const response = await api.delete(`/cart/remove/${productId}`, { params: { selectedVariant } });
    return response.data;
  },

  clearCart: async () => {
    const response = await api.delete('/cart/clear');
    return response.data;
  },

  syncCart: async (guestCartItems: any[]) => {
    const response = await api.post('/cart/sync', { guestCartItems });
    return response.data;
  }
};
