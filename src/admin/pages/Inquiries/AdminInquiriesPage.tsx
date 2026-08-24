import React, { useState, useEffect } from 'react';
import { DataTable } from '../../components/DataTable';
import { StatusBadge } from '../../components/StatusBadge';
import { InquiryDetailsModal } from './InquiryDetailsModal';
import { Download, Eye } from 'lucide-react';
import adminApi from '../../services/adminApi';

export const AdminInquiriesPage: React.FC = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const limit = 10;

  const [selectedInquiry, setSelectedInquiry] = useState<any>(null);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await adminApi.get('/inquiries', {
        params: {
          search: search || undefined,
          status: statusFilter !== 'All' ? statusFilter : undefined,
          page,
          limit,
        }
      });
      setInquiries(response.data.data);
      setTotalPages(response.data.pagination.pages);
      setTotalRecords(response.data.pagination.total);
    } catch (err: any) {
      setError('Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchInquiries();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search, statusFilter, page]);

  const handleExportCSV = async () => {
    try {
      const response = await adminApi.get('/inquiries/export/csv', {
        params: { status: statusFilter !== 'All' ? statusFilter : undefined }
      });
      const dataToExport = response.data.data;
      
      if (dataToExport.length === 0) {
        alert('No data to export for current filters.');
        return;
      }

      const headers = ['Date', 'Customer Name', 'Phone', 'Email', 'Product Name', 'Reference ID', 'Status', 'Message'];
      const csvRows = [];
      csvRows.push(headers.join(','));

      for (const row of dataToExport) {
        const values = [
          new Date(row.createdAt).toLocaleDateString(),
          `"${(row.customerName || '').replace(/"/g, '""')}"`,
          `"${(row.phone || '').replace(/"/g, '""')}"`,
          `"${(row.email || '').replace(/"/g, '""')}"`,
          `"${(row.product?.name || '').replace(/"/g, '""')}"`,
          `"${(row.product?.referenceId || '').replace(/"/g, '""')}"`,
          row.requestStatus,
          `"${(row.message || '').replace(/"/g, '""')}"`
        ];
        csvRows.push(values.join(','));
      }

      const csvContent = "data:text/csv;charset=utf-8," + csvRows.join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `inquiries_export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('Failed to export CSV');
    }
  };

  const columns = [
    {
      key: 'customerName',
      label: 'Customer',
      render: (row: any) => (
        <div>
          <div className="font-medium text-gray-900">{row.customerName}</div>
          <div className="text-xs text-gray-500">{row.phone}</div>
        </div>
      )
    },
    {
      key: 'product',
      label: 'Product',
      render: (row: any) => (
        <div>
          <div className="text-sm text-gray-900 truncate max-w-[200px]">{row.product?.name || 'Deleted Product'}</div>
          <div className="text-xs text-gray-500">{row.product?.referenceId}</div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: any) => <StatusBadge status={row.requestStatus} />
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row: any) => new Date(row.createdAt).toLocaleDateString()
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row: any) => (
        <button
          onClick={() => setSelectedInquiry(row)}
          className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-sm font-medium text-accent-gold hover:text-accent-gold-hover hover:bg-bg-secondary transition-colors"
        >
          <Eye className="h-4 w-4" /> View
        </button>
      )
    }
  ];

  const filters = (
    <select
      value={statusFilter}
      onChange={(e) => {
        setStatusFilter(e.target.value);
        setPage(1);
      }}
      className="block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-text-primary ring-1 ring-inset ring-border-medium focus:ring-2 focus:ring-accent-gold sm:text-sm sm:leading-6 bg-white"
    >
      <option value="All">All Statuses</option>
      <option value="New">New</option>
      <option value="Contacted">Contacted</option>
      <option value="Interested">Interested</option>
      <option value="Converted">Converted</option>
      <option value="Closed">Closed</option>
    </select>
  );

  const actions = (
    <button
      onClick={handleExportCSV}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-bg-card px-4 py-2 text-[0.8rem] font-semibold tracking-[0.05em] uppercase text-text-primary shadow-sm ring-1 ring-inset ring-border-medium hover:bg-bg-secondary transition-colors"
    >
      <Download className="h-4 w-4 text-text-muted" />
      Export CSV
    </button>
  );

  return (
    <>
      <DataTable
        title="Inquiries"
        description="Manage customer inquiries and purchase requests."
        columns={columns}
        data={inquiries}
        isLoading={loading}
        onSearch={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder="Search name, phone, email..."
        filters={filters}
        actions={actions}
        pagination={{
          page,
          pages: totalPages,
          total: totalRecords,
          onPageChange: setPage
        }}
      />

      <InquiryDetailsModal
        isOpen={!!selectedInquiry}
        inquiry={selectedInquiry}
        onClose={() => setSelectedInquiry(null)}
        onStatusChange={() => {
          fetchInquiries();
          setSelectedInquiry(null);
        }}
      />
    </>
  );
};
