import api from './api';

export interface ReviewData {
  product: string;
  rating: number;
  title: string;
  message: string;
  images?: { url: string; publicId: string }[];
  isRecommended?: boolean;
}

export const reviewService = {
  // Public - get product reviews
  getProductReviews: async (productId: string, rating?: number, sort?: string) => {
    let url = `/reviews/product/${productId}?`;
    if (rating) url += `rating=${rating}&`;
    if (sort) url += `sort=${sort}`;
    const response = await api.get(url);
    return response.data;
  },

  // Private - submit review
  submitReview: async (reviewData: ReviewData) => {
    const response = await api.post('/reviews', reviewData);
    return response.data;
  },

  // Admin - get all
  getAllReviews: async () => {
    const response = await api.get('/reviews/admin');
    return response.data;
  },

  // Admin - update status
  updateReviewStatus: async (id: string, isApproved?: boolean, isFeatured?: boolean) => {
    const response = await api.put(`/reviews/admin/${id}`, { isApproved, isFeatured });
    return response.data;
  },

  // Admin - delete
  deleteReview: async (id: string) => {
    const response = await api.delete(`/reviews/admin/${id}`);
    return response.data;
  }
};
