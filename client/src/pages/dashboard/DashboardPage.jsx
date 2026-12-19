import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { getRequestStats, getRequests } from '../../api/requestsApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import { formatDateShort } from '../../utils/formatters';

const DashboardPage = () => {
  const stats = useQuery({ queryKey: ['requestStats'], queryFn: getRequestStats });
  const recent = useQuery({
    queryKey: ['requests', { page: 1, limit: 5 }],
    queryFn: () => getRequests({ page: 1, limit: 5 }),
  });

  const cards = stats.data && [
    { title: 'Total requests', value: stats.data.totals.requests },
    { title: 'New', value: stats.data.status.new },
    { title: 'In progress', value: stats.data.status.in_progress },
    { title: 'Completed', value: stats.data.status.done },
    { title: 'Cancelled', value: stats.data.status.cancelled },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-4 text-ink/50">UIXOM · Admin</p>
          <h1 className="text-4xl sm:text-5xl">Your work, <em>at a glance.</em></h1>
          <p className="mt-3 text-ink/60">A live overview of your project enquiries.</p>
        </div>
        <Link to="/requests" className="btn btn-accent">Manage requests <ArrowRight size={16} /></Link>
      </header>

      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="eyebrow mb-4">Requests overview</h2>
        {stats.isLoading && <LoadingSpinner />}
        {stats.isError && <p role="alert" className="border border-ink p-4">Could not load statistics. <button className="link-underline" onClick={() => stats.refetch()}>Try again</button></p>}
        {cards && (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card, index) => (
              <div key={card.title} className={`p-6 ${index === 0 ? 'bg-ink text-white' : 'border border-ink/15 bg-white'}`}>
                <p className={`eyebrow ${index === 0 ? 'text-white/60' : 'text-ink/50'}`}>{card.title}</p>
                <p className="mt-4 font-display text-5xl">{card.value}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="recent-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 id="recent-heading" className="text-3xl">Recent enquiries</h2>
          <Link className="link-accent" to="/requests">View all requests</Link>
        </div>
        {recent.isLoading && <LoadingSpinner />}
        {recent.isError && <p role="alert" className="border border-ink p-4">Could not load recent enquiries. <button className="link-underline" onClick={() => recent.refetch()}>Try again</button></p>}
        {recent.data && (
          <div className="border border-ink/15 bg-white">
            {recent.data.requests.length === 0 ? (
              <p className="p-8 text-ink/60">No enquiries received yet.</p>
            ) : (
              <ul className="divide-y divide-ink/10">
                {recent.data.requests.map((request) => (
                  <li key={request._id}>
                    <Link to={`/requests/${request._id}`} className="flex flex-wrap items-center justify-between gap-4 p-5 transition-colors hover:bg-ink/[0.03]">
                      <span><span className="block font-medium">{request.name}</span><span className="text-sm text-ink/60">{request.email}</span></span>
                      <span className="flex flex-wrap items-center gap-3">
                        <StatusBadge status={request.status} />
                        <PriorityBadge priority={request.priority} />
                        <span className="text-sm text-ink/60">{formatDateShort(request.createdAt)}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {stats.data && (
        <section>
          <h2 className="eyebrow mb-4">By priority</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {Object.entries({ Low: stats.data.priority.low, Medium: stats.data.priority.medium, High: stats.data.priority.high, Urgent: stats.data.priority.urgent }).map(([label, value]) => (
              <div key={label} className="border border-ink/15 bg-white p-5"><p className="eyebrow text-ink/50">{label}</p><p className="mt-3 font-display text-4xl">{value}</p></div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default DashboardPage;
