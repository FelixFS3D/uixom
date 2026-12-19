import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { addNote, getRequestById, updateRequest } from '../../api/requestsApi';
import { getActiveAdmins } from '../../api/usersApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import { formatDate } from '../../utils/formatters';

const Row = ({ label, children }) => (
  <div className="grid gap-1 border-t border-ink/15 py-4 last:border-b sm:grid-cols-[8rem_1fr] sm:gap-6">
    <dt className="eyebrow pt-1 text-ink/50">{label}</dt>
    <dd>{children}</dd>
  </div>
);

const Block = ({ title, children }) => (
  <section>
    <h2 className="eyebrow mb-3">{title}</h2>
    {children}
  </section>
);

const RequestDetailPage = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [note, setNote] = useState('');

  const { data: request, isLoading, error } = useQuery({
    queryKey: ['request', id],
    queryFn: () => getRequestById(id),
  });
  const admins = useQuery({ queryKey: ['activeAdmins'], queryFn: getActiveAdmins });
  const refreshRequests = () => {
    queryClient.invalidateQueries({ queryKey: ['request', id] });
    queryClient.invalidateQueries({ queryKey: ['requests'] });
    queryClient.invalidateQueries({ queryKey: ['requestStats'] });
  };
  const update = useMutation({ mutationFn: (data) => updateRequest(id, data), onSuccess: refreshRequests });
  const createNote = useMutation({
    mutationFn: (text) => addNote(id, text),
    onSuccess: () => { setNote(''); refreshRequests(); },
  });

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
        Error loading request
      </p>
    );
  }

  return (
    <div className="space-y-10">
      <header>
        <Link to="/requests" className="link-underline mb-6 inline-flex items-center gap-2 text-sm">
          <ArrowLeft size={16} /> All requests
        </Link>
        <h1 className="text-4xl sm:text-5xl">Request details</h1>
        <p className="mt-2 text-sm text-ink/50">ID: {request._id}</p>
      </header>

      <div className="grid gap-12 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <Block title="Customer">
            <dl>
              <Row label="Name">{request.name}</Row>
              <Row label="Email">{request.email}</Row>
              {request.phone && <Row label="Phone">{request.phone}</Row>}
            </dl>
          </Block>

          <Block title="Description">
            <p className="whitespace-pre-wrap leading-relaxed text-ink/80">{request.description}</p>
          </Block>

          <Block title="Internal notes">
            {request.notes && request.notes.length > 0 ? (
              <ul className="space-y-4">
                {request.notes.map((note) => (
                  <li key={note._id} className="border-l-2 border-ink pl-4">
                    <p>{note.text}</p>
                    <p className="mt-2 text-sm text-ink/50">
                      By {note.author?.name || 'User'} – {formatDate(note.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm text-ink/60">No internal notes yet.</p>}
            <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); createNote.mutate(note.trim()); }}>
              <label htmlFor="note" className="field-label">Add a note</label>
              <textarea id="note" value={note} onChange={(event) => setNote(event.target.value)} className="field" rows={3} minLength={3} maxLength={1000} required />
              {createNote.isError && <p role="alert" className="text-sm text-red-700">{createNote.error.response?.data?.message || 'Could not add note.'}</p>}
              <button type="submit" className="btn btn-line" disabled={createNote.isPending || note.trim().length < 3}>{createNote.isPending ? 'Saving…' : 'Add note'}</button>
            </form>
          </Block>
        </div>

        <aside className="space-y-8 border-t border-ink/15 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <form key={`${request.status}-${request.priority}-${request.assignedTo?._id || ''}`} className="space-y-6" onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const assignedTo = form.get('assignedTo');
            const changes = { status: form.get('status'), priority: form.get('priority') };
            if (assignedTo !== (request.assignedTo?._id || '')) changes.assignedTo = assignedTo || null;
            update.mutate(changes);
          }}>
            <div>
              <label htmlFor="status" className="field-label">Update status</label>
              <select id="status" name="status" className="field" defaultValue={request.status}>
                <option value="new">New</option><option value="in_progress">In progress</option><option value="done">Completed</option><option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label htmlFor="priority" className="field-label">Update priority</label>
              <select id="priority" name="priority" className="field" defaultValue={request.priority}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option>
              </select>
            </div>
            <div>
              <label htmlFor="assignedTo" className="field-label">Assign to</label>
              {admins.isLoading && <p className="text-sm text-ink/60">Loading administrators…</p>}
              {admins.isError && <p role="alert" className="text-sm text-red-700">Could not load administrators. <button type="button" className="link-underline" onClick={() => admins.refetch()}>Try again</button></p>}
              {admins.data && (
                <select id="assignedTo" name="assignedTo" className="field" defaultValue={request.assignedTo?._id || ''}>
                  <option value="">Unassigned</option>
                  {request.assignedTo && !admins.data.some((admin) => admin._id === request.assignedTo._id) && (
                    <option value={request.assignedTo._id}>{request.assignedTo.name} (inactive)</option>
                  )}
                  {admins.data.map((admin) => <option key={admin._id} value={admin._id}>{admin.name} ({admin.email})</option>)}
                </select>
              )}
            </div>
            {update.isError && <p role="alert" className="text-sm text-red-700">{update.error.response?.data?.message || 'Could not update request.'}</p>}
            {update.isSuccess && <p role="status" className="text-sm">Request updated.</p>}
            <button type="submit" className="btn btn-accent w-full" disabled={update.isPending || !admins.data}>{update.isPending ? 'Saving…' : 'Save changes'}</button>
          </form>
          <Block title="Status">
            <StatusBadge status={request.status} />
          </Block>
          <Block title="Priority">
            <PriorityBadge priority={request.priority} />
          </Block>
          <Block title="Dates">
            <p className="text-sm text-ink/55">Created</p>
            <p className="mb-3">{formatDate(request.createdAt)}</p>
            <p className="text-sm text-ink/55">Updated</p>
            <p>{formatDate(request.updatedAt)}</p>
          </Block>
          {request.assignedTo && (
            <Block title="Assigned to">
              <p className="font-medium">{request.assignedTo.name}</p>
              <p className="text-sm text-ink/55">{request.assignedTo.email}</p>
            </Block>
          )}
        </aside>
      </div>
    </div>
  );
};

export default RequestDetailPage;
