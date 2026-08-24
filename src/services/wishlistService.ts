import api from './api';

export const wishlistService = {
  getWishlist: async () => {
    const response = await api.get('/wishlist');
    return response.data;
  },

  addToWishlist: async (productId: string) => {
    const response = await api.post('/wishlist/add', { productId });
    return response.data;
  },

  removeFromWishlist: async (productId: string) => {
    const response = await api.delete(`/wishlist/remove/${productId}`);
    return response.data;
  },

  moveToCart: async (productId: string, selectedVariant?: string) => {
    const response = await api.post(`/wishlist/move-to-cart/${productId}`, { selectedVariant });
    return response.data;
  },

  syncWishlist: async (guestProductIds: string[]) => {
    const response = await api.post('/wishlist/sync', { guestProductIds });
    return response.data;
  }
};
