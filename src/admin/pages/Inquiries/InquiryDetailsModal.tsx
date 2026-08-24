import React from 'react';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { Phone, Mail, MessageCircle, User, Package, Calendar } from 'lucide-react';
import adminApi from '../../services/adminApi';

interface InquiryDetailsModalProps {
  inquiry: any;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: () => void;
}

export const InquiryDetailsModal: React.FC<InquiryDetailsModalProps> = ({ inquiry, isOpen, onClose, onStatusChange }) => {
  if (!inquiry) return null;

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    try {
      await adminApi.put(`/inquiries/${inquiry._id}/status`, { status: e.target.value });
      onStatusChange(); // Refresh list
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleWhatsApp = () => {
    const phone = inquiry.phone.replace(/\D/g, '');
    const message = encodeURIComponent(`Hello ${inquiry.customerName}, regarding your inquiry for ${inquiry.product?.name}, we would like to assist you.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Inquiry Details" maxWidth="2xl">
      <div className="space-y-8">
        
        {/* Top Header Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-bg-secondary p-4 rounded-xl border border-border-light">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-secondary">Status:</span>
            <select
              value={inquiry.requestStatus}
              onChange={handleStatusChange}
              className="block w-40 rounded-md border-0 py-1.5 pl-3 pr-10 text-text-primary ring-1 ring-inset ring-border-medium focus:ring-2 focus:ring-accent-gold sm:text-sm sm:leading-6 font-medium bg-white"
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Interested">Interested</option>
              <option value="Converted">Converted</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-[0.8rem] font-semibold tracking-[0.05em] uppercase text-white shadow-sm hover:bg-green-500 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </button>
            <a
              href={`tel:${inquiry.phone}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-[0.8rem] font-semibold tracking-[0.05em] uppercase text-white shadow-sm hover:bg-blue-500 transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
            {inquiry.email && (
              <a
                href={`mailto:${inquiry.email}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gray-600 px-3 py-2 text-[0.8rem] font-semibold tracking-[0.05em] uppercase text-white shadow-sm hover:bg-gray-500 transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Customer Information */}
          <div>
            <h4 className="flex items-center gap-2 text-xl font-heading font-semibold text-text-primary border-b border-border-light pb-2 mb-4">
              <User className="h-5 w-5 text-text-muted" />
              Customer Information
            </h4>
            <dl className="space-y-3 text-sm">
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-text-secondary">Name</dt>
                <dd className="col-span-2 font-medium text-text-primary">{inquiry.customerName}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-text-secondary">Phone</dt>
                <dd className="col-span-2 font-medium text-text-primary">{inquiry.phone}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-text-secondary">Email</dt>
                <dd className="col-span-2 font-medium text-text-primary">{inquiry.email || 'N/A'}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-text-secondary">Country</dt>
                <dd className="col-span-2 font-medium text-text-primary">{inquiry.country || 'N/A'}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-text-secondary">Date</dt>
                <dd className="col-span-2 font-medium text-text-primary flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-text-muted" />
                  {new Date(inquiry.createdAt).toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>

          {/* Product Information */}
          <div>
            <h4 className="flex items-center gap-2 text-xl font-heading font-semibold text-text-primary border-b border-border-light pb-2 mb-4">
              <Package className="h-5 w-5 text-text-muted" />
              Product Details
            </h4>
            {inquiry.product ? (
              <div className="flex gap-4">
                <div className="h-20 w-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                  {inquiry.product.images?.[0]?.url || inquiry.product.thumbnail?.url ? (
                    <img src={inquiry.product.images?.[0]?.url || inquiry.product.thumbnail?.url} className="h-full w-full object-cover" alt="" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center">
                      <Package className="h-6 w-6 text-gray-400" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{inquiry.product.name}</div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">Product information unavailable or product was deleted.</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <h4 className="text-xl font-heading font-semibold text-text-primary border-b border-border-light pb-2 mb-4">Inquiry Message</h4>
          <div className="bg-bg-secondary rounded-xl p-4 text-sm text-text-primary whitespace-pre-wrap">
            {inquiry.message || <span className="italic text-text-muted">No message provided</span>}
          </div>
        </div>
      </div>
    </Modal>
  );
};
