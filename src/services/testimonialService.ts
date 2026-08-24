import api from './api';

export interface TestimonialData {
  customerName: string;
  customerImage?: string;
  city?: string;
  country?: string;
  rating: number;
  testimonial: string;
  isFeatured?: boolean;
  isApproved?: boolean;
}

export const testimonialService = {
  // Public - get approved testimonials
  getTestimonials: async () => {
    const response = await api.get('/testimonials');
    return response.data;
  },

  // Admin - get all
  getAllTestimonials: async () => {
    const response = await api.get('/testimonials/admin');
    return response.data;
  },

  // Admin - create
  createTestimonial: async (data: TestimonialData) => {
    const response = await api.post('/testimonials', data);
    return response.data;
  },

  // Admin - update
  updateTestimonial: async (id: string, data: Partial<TestimonialData>) => {
    const response = await api.put(`/testimonials/${id}`, data);
    return response.data;
  },

  // Admin - delete
  deleteTestimonial: async (id: string) => {
    const response = await api.delete(`/testimonials/${id}`);
    return response.data;
  }
};
