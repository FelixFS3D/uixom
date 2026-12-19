import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getRequests } from '../../api/requestsApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import { formatDateShort } from '../../utils/formatters';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const selectClass = 'field bg-white';

const RequestsListPage = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    page: 1,
    limit: 20,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ['requests', filters],
    queryFn: () => getRequests(filters),
  });

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <p role="alert" className="border border-ink px-6 py-4">
        Error loading requests
      </p>
    );
  }

  const { requests = [], pagination = {} } = data || {};
  const th = 'eyebrow px-4 py-3 text-left text-ink/60';

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl sm:text-5xl">Requests</h1>
        <p className="mt-2 text-ink/60">Manage all customer requests</p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <input
          aria-label="Search requests"
          placeholder="Search…"
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="field"
        />
        <select
          aria-label="Filter by status"
          className={selectClass}
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          aria-label="Filter by priority"
          className={selectClass}
          value={filters.priority}
          onChange={(e) => handleFilterChange('priority', e.target.value)}
        >
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>

      <div className="border border-ink/15">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-ink">
              <tr>
                <th className={th}>Customer</th>
                <th className={th}>Email</th>
                <th className={th}>Status</th>
                <th className={th}>Priority</th>
                <th className={th}>Date</th>
                <th className={th}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-4 py-12 text-center text-ink/50">
                    No requests found
                  </td>
                </tr>
              ) : (
                requests.map((request) => (
                  <tr key={request._id} className="transition-colors hover:bg-ink/[0.03]">
                    <td className="whitespace-nowrap px-4 py-4">
                      <div className="text-sm font-medium">{request.name}</div>
                      <div className="text-sm text-ink/55">{request.phone}</div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-ink/75">{request.email}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <StatusBadge status={request.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <PriorityBadge priority={request.priority} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-ink/55">
                      {formatDateShort(request.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm font-medium">
                      <Link to={`/requests/${request._id}`} className="link-underline">
                        View details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pagination.pages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 px-4 py-4">
            <p className="text-sm text-ink/60">
              Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
              {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}{' '}
              results
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous page"
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="border border-ink/30 p-2 transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-sm">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                type="button"
                aria-label="Next page"
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.pages}
                className="border border-ink/30 p-2 transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestsListPage;
