import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PurchaseRequest } from '../types';
import { Loader, Edit, Trash2, CheckCircle, XCircle, Star } from 'lucide-react';
import { reviewService } from '../services/reviewService';
import { testimonialService, TestimonialData } from '../services/testimonialService';

type Tab = 'requests' | 'reviews' | 'testimonials';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('requests');
  
  const [requests, setRequests] = useState<PurchaseRequest[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialData[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const token = localStorage.getItem('token') || '';

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'requests') {
        const { data } = await axios.get('http://localhost:5000/api/purchase-request', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRequests(data.data);
      } else if (activeTab === 'reviews') {
        const data = await reviewService.getAllReviews();
        setReviews(data.data);
      } else if (activeTab === 'testimonials') {
        const data = await testimonialService.getAllTestimonials();
        setTestimonials(data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || `Failed to load ${activeTab}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await axios.put(`http://localhost:5000/api/purchase-request/${id}/status`, { requestStatus: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const deleteRequest = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this request?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/purchase-request/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (err) {
      alert('Failed to delete request');
    }
  };

  // Review Actions
  const toggleReviewStatus = async (id: string, currentStatus: boolean) => {
    try {
      await reviewService.updateReviewStatus(id, !currentStatus);
      fetchData();
    } catch (err) {
      alert('Failed to update review status');
    }
  };

  const deleteReviewHandler = async (id: string) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await reviewService.deleteReview(id);
      fetchData();
    } catch (err) {
      alert('Failed to delete review');
    }
  };

  // Testimonial Actions
  const toggleTestimonialStatus = async (id: string, currentStatus: boolean, field: 'isApproved' | 'isFeatured') => {
    try {
      await testimonialService.updateTestimonial(id, { [field]: !currentStatus });
      fetchData();
    } catch (err) {
      alert(`Failed to update testimonial ${field}`);
    }
  };

  const deleteTestimonialHandler = async (id: string) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await testimonialService.deleteTestimonial(id);
      fetchData();
    } catch (err) {
      alert('Failed to delete testimonial');
    }
  };

  if (loading) return <div className="pt-32 pb-24 text-center"><Loader className="animate-spin inline" size={32} /></div>;
  if (error) return <div className="pt-32 pb-24 text-center text-red-500">{error}</div>;

  return (
    <div className="pt-[var(--color-nav-height)] md:pt-[100px] pb-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="font-heading text-3xl">Admin Dashboard</h1>
        
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'requests' ? 'bg-white shadow text-text-primary' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Purchase Requests
          </button>
          <button 
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'reviews' ? 'bg-white shadow text-text-primary' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Product Reviews
          </button>
          <button 
            onClick={() => setActiveTab('testimonials')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'testimonials' ? 'bg-white shadow text-text-primary' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Testimonials
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        {activeTab === 'requests' && (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="p-4 font-semibold text-sm text-gray-600">Date</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Customer</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Product</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Budget</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Status</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">No requests found.</td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4 text-sm">{new Date(req.createdAt || '').toLocaleDateString()}</td>
                  <td className="p-4">
                    <div className="font-medium text-sm">{req.customerName}</div>
                    <div className="text-xs text-gray-500">{req.email}</div>
                    <div className="text-xs text-gray-500">{req.phone}</div>
                  </td>
                  <td className="p-4 text-sm">
                    {typeof req.product === 'object' ? req.product.name : req.product}
                    <div className="text-xs text-gray-500">Qty: {req.quantity}</div>
                  </td>
                  <td className="p-4 text-sm">{req.budget || 'N/A'}</td>
                  <td className="p-4">
                    <select
                      value={req.requestStatus}
                      onChange={(e) => updateStatus(req._id!, e.target.value)}
                      className="text-sm p-1.5 border border-gray-300 rounded bg-white"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Quotation Sent">Quotation Sent</option>
                      <option value="Negotiating">Negotiating</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button onClick={() => deleteRequest(req._id!)} className="text-red-500 p-2 hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        )}

        {activeTab === 'reviews' && (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="p-4 font-semibold text-sm text-gray-600">Date</th>
              <th className="p-4 font-semibold text-sm text-gray-600">User</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Product</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Rating</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Review</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Status</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-500">No reviews found.</td>
              </tr>
            ) : (
              reviews.map((rev) => (
                <tr key={rev._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4 text-sm whitespace-nowrap">{new Date(rev.createdAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <div className="font-medium text-sm">{rev.user?.firstName} {rev.user?.lastName}</div>
                    <div className="text-xs text-gray-500">{rev.user?.email}</div>
                  </td>
                  <td className="p-4 text-sm">{rev.product?.name || 'Unknown Product'}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-accent-gold">
                      {rev.rating} <Star size={14} fill="currentColor" />
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-sm mb-1">{rev.title}</div>
                    <div className="text-sm text-gray-500 truncate max-w-[200px]">{rev.message}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${rev.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {rev.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => toggleReviewStatus(rev._id, rev.isApproved)} 
                        className={`p-1.5 rounded ${rev.isApproved ? 'text-yellow-600 hover:bg-yellow-50' : 'text-green-600 hover:bg-green-50'}`}
                        title={rev.isApproved ? 'Unapprove' : 'Approve'}
                      >
                        {rev.isApproved ? <XCircle size={18} /> : <CheckCircle size={18} />}
                      </button>
                      <button onClick={() => deleteReviewHandler(rev._id)} className="text-red-500 p-1.5 hover:bg-red-50 rounded">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        )}

        {activeTab === 'testimonials' && (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="p-4 font-semibold text-sm text-gray-600">Customer</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Location</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Rating</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Testimonial</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Status</th>
              <th className="p-4 font-semibold text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">No testimonials found.</td>
              </tr>
            ) : (
              testimonials.map((test: any) => (
                <tr key={test._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {test.customerImage ? (
                        <img src={test.customerImage} alt={test.customerName} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-medium text-xs">
                          {test.customerName.charAt(0)}
                        </div>
                      )}
                      <div className="font-medium text-sm">{test.customerName}</div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {[test.city, test.country].filter(Boolean).join(', ')}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-accent-gold">
                      {test.rating} <Star size={14} fill="currentColor" />
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-500 truncate max-w-[250px]">{test.testimonial}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1">
                      <span className={`px-2 py-0.5 rounded-full text-[0.7rem] font-medium w-max ${test.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {test.isApproved ? 'Approved' : 'Pending'}
                      </span>
                      {test.isFeatured && (
                        <span className="px-2 py-0.5 rounded-full text-[0.7rem] font-medium w-max bg-blue-100 text-blue-700">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => toggleTestimonialStatus(test._id, test.isApproved, 'isApproved')} 
                        className={`p-1.5 rounded ${test.isApproved ? 'text-yellow-600 hover:bg-yellow-50' : 'text-green-600 hover:bg-green-50'}`}
                        title={test.isApproved ? 'Unapprove' : 'Approve'}
                      >
                        {test.isApproved ? <XCircle size={18} /> : <CheckCircle size={18} />}
                      </button>
                      <button 
                        onClick={() => toggleTestimonialStatus(test._id, test.isFeatured, 'isFeatured')} 
                        className={`p-1.5 rounded ${test.isFeatured ? 'text-gray-400 hover:bg-gray-100' : 'text-blue-600 hover:bg-blue-50'}`}
                        title={test.isFeatured ? 'Unfeature' : 'Feature'}
                      >
                        <Star size={18} fill={test.isFeatured ? "currentColor" : "none"} />
                      </button>
                      <button onClick={() => deleteTestimonialHandler(test._id)} className="text-red-500 p-1.5 hover:bg-red-50 rounded">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        )}

      </div>
    </div>
  );
};
