import React, { useEffect, useState } from 'react';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { Package, MessageSquare, Star, Sparkles, Plus, Tags, Eye, Loader2 } from 'lucide-react';
import adminApi from '../services/adminApi';

interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  featuredProducts: number;
  newProducts: number;
  totalInquiries: number;
  newInquiries: number;
  recentInquiries: any[];
}

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await adminApi.get('/dashboard');
        setStats(response.data.data);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    // Create popstate event to trigger router
    const navEvent = new PopStateEvent('popstate');
    window.dispatchEvent(navEvent);
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent-gold" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md bg-red-50 p-4 border border-red-100">
        <h3 className="text-sm font-medium text-red-800">Error: {error}</h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-heading font-semibold text-text-primary">Dashboard Overview</h1>
        
        {/* Quick Actions */}
        <div className="flex gap-3">
          <button 
            onClick={() => navigateTo('/admin/products/new')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-gold px-4 py-2 text-[0.8rem] font-semibold tracking-[0.05em] uppercase text-white shadow-sm hover:bg-accent-gold-hover transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
          <button 
            onClick={() => navigateTo('/admin/inquiries')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-bg-card px-4 py-2 text-[0.8rem] font-semibold tracking-[0.05em] uppercase text-text-primary shadow-sm ring-1 ring-inset ring-border-medium hover:bg-bg-secondary transition-colors"
          >
            <MessageSquare className="h-4 w-4 text-text-muted" />
            View Inquiries
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard 
          title="Total Products" 
          value={stats?.totalProducts || 0} 
          icon={Package} 
        />
        <StatCard 
          title="Active Products" 
          value={stats?.activeProducts || 0} 
          icon={Package} 
        />
        <StatCard 
          title="Total Inquiries" 
          value={stats?.totalInquiries || 0} 
          icon={MessageSquare} 
        />
        <StatCard 
          title="New Inquiries" 
          value={stats?.newInquiries || 0} 
          icon={MessageSquare} 
          trend={stats?.newInquiries ? 'Action Required' : ''}
          trendUp={false}
        />
        <StatCard 
          title="Featured Products" 
          value={stats?.featuredProducts || 0} 
          icon={Star} 
        />
        <StatCard 
          title="New Arrivals" 
          value={stats?.newProducts || 0} 
          icon={Sparkles} 
        />
      </div>

      {/* Recent Inquiries */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-heading font-semibold text-text-primary">Recent Inquiries</h2>
          <button 
            onClick={() => navigateTo('/admin/inquiries')}
            className="text-sm font-medium text-accent-gold hover:text-accent-gold-hover transition-colors"
          >
            View all<span aria-hidden="true"> &rarr;</span>
          </button>
        </div>
        
        <div className="bg-bg-card shadow-sm border border-border-light rounded-2xl overflow-hidden flex flex-col">
          <ul role="list" className="divide-y divide-border-light">
            {stats?.recentInquiries?.length === 0 ? (
              <li className="px-6 py-12 text-center text-sm text-gray-500">
                No recent inquiries found.
              </li>
            ) : (
              stats?.recentInquiries?.map((inquiry) => (
                <li key={inquiry._id} className="relative flex justify-between gap-x-6 px-4 py-5 hover:bg-bg-secondary transition-colors sm:px-6">
                  <div className="flex min-w-0 gap-x-4">
                    {inquiry.product?.images?.[0]?.url || inquiry.product?.thumbnail?.url ? (
                      <img 
                        className="h-14 w-14 flex-none rounded-lg bg-bg-secondary object-cover" 
                        src={inquiry.product?.images?.[0]?.url || inquiry.product?.thumbnail?.url} 
                        alt="" 
                      />
                    ) : (
                      <div className="h-14 w-14 flex-none rounded-lg bg-bg-secondary flex items-center justify-center">
                        <Package className="h-6 w-6 text-text-muted" />
                      </div>
                    )}
                    <div className="min-w-0 flex-auto self-center">
                      <p className="text-sm font-semibold leading-6 text-text-primary">
                        <a href={`/admin/inquiries`} onClick={(e) => { e.preventDefault(); navigateTo('/admin/inquiries'); }}>
                          <span className="absolute inset-x-0 -top-px bottom-0" />
                          {inquiry.customerName}
                        </a>
                      </p>
                      <p className="mt-1 flex text-xs leading-5 text-text-secondary">
                        Requested: <span className="font-medium ml-1">{inquiry.product?.name || 'Unknown Product'}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-x-4">
                    <div className="hidden sm:flex sm:flex-col sm:items-end">
                      <p className="text-sm leading-6 text-text-secondary">{new Date(inquiry.createdAt).toLocaleDateString()}</p>
                      <div className="mt-1 flex items-center gap-x-1.5">
                        <StatusBadge status={inquiry.requestStatus} />
                      </div>
                    </div>
                    <Eye className="h-5 w-5 flex-none text-text-muted hover:text-accent-gold transition-colors" aria-hidden="true" />
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};
