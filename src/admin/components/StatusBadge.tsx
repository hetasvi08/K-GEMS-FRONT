import React from 'react';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
      case 'published':
      case 'completed':
      case 'converted':
        return 'bg-[#3A6351]/10 text-status-success border-status-success/20';
      case 'inactive':
      case 'draft':
      case 'closed':
      case 'rejected':
        return 'bg-bg-secondary text-text-secondary border-border-medium';
      case 'new':
        return 'bg-accent-gold/5 text-text-primary border-accent-gold/30';
      case 'contacted':
      case 'interested':
      case 'negotiating':
      case 'quotation sent':
        return 'bg-accent-gold/10 text-accent-gold-hover border-accent-gold/40';
      case 'featured':
      case 'new arrival':
        return 'bg-accent-gold text-white border-accent-gold';
      default:
        return 'bg-bg-secondary text-text-secondary border-border-medium';
    }
  };

  return (
    <span className={`inline-block px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.08em] rounded-full border ${getStatusColor(status)}`}>
      {status}
    </span>
  );
};
