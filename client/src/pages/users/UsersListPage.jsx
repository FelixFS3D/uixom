import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createUser, getUsers, updateUser } from '../../api/usersApi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import useAuthStore from '../../store/authStore';
import { getRoleLabel } from '../../utils/formatters';

const roles = ['client', 'admin', 'super_admin'];
const errorText = (error) => error?.response?.data?.errors?.[0]?.message || error?.response?.data?.message || 'Something went wrong. Please try again.';

const UserRow = ({ user, currentUserId }) => {
  const queryClient = useQueryClient();
  const [role, setRole] = useState(user.role);
  const self = user._id === currentUserId;
  const mutation = useMutation({
    mutationFn: (data) => updateUser(user._id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['activeAdmins'] });
    },
  });

  return (
    <li className="space-y-4 border-t border-ink/15 p-5 first:border-t-0">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><p className="font-medium">{user.name}{self && ' (you)'}</p><p className="text-sm text-ink/60">{user.email}</p></div>
        <span className="eyebrow text-ink/60">{user.isActive ? 'Active' : 'Inactive'}</span>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-40 flex-1">
          <label htmlFor={`role-${user._id}`} className="field-label">Role</label>
          <select id={`role-${user._id}`} className="field" value={role} onChange={(event) => setRole(event.target.value)} disabled={self || mutation.isPending}>
            {roles.map((value) => <option value={value} key={value}>{getRoleLabel(value)}</option>)}
          </select>
        </div>
        <button type="button" className="btn btn-line !px-4 !py-3" disabled={self || mutation.isPending || role === user.role} onClick={() => mutation.mutate({ role })}>Save role</button>
        <button type="button" className="btn btn-line !px-4 !py-3" disabled={self || mutation.isPending} onClick={() => {
          if (user.isActive && !window.confirm(`Deactivate ${user.name}?`)) return;
          mutation.mutate({ isActive: !user.isActive });
        }}>{user.isActive ? 'Deactivate' : 'Activate'}</button>
      </div>
      {mutation.isError && <p role="alert" className="text-sm text-red-700">{errorText(mutation.error)}</p>}
      {mutation.isSuccess && <p role="status" className="text-sm">User updated.</p>}
    </li>
  );
};

const UsersListPage = () => {
  const currentUserId = useAuthStore((state) => state.user?.id);
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'client' });
  const users = useQuery({ queryKey: ['users', page], queryFn: () => getUsers({ page, limit: 20 }) });
  const create = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      setForm({ name: '', email: '', password: '', role: 'client' });
      setPage(1);
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['activeAdmins'] });
    },
  });

  return (
    <div className="mx-auto max-w-7xl space-y-10">
      <header><p className="eyebrow mb-4 text-ink/50">UIXOM · Admin</p><h1 className="text-4xl sm:text-5xl">User management</h1><p className="mt-2 text-ink/60">Manage account access and roles.</p></header>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr]">
        <section className="border border-ink/15 bg-white p-6">
          <h2 className="text-3xl">Create a user</h2>
          <p className="mt-2 text-sm text-ink/60">Only administrators can sign in to this panel.</p>
          <form className="mt-6 space-y-5" onSubmit={(event) => { event.preventDefault(); create.mutate(form); }}>
            <div><label className="field-label" htmlFor="user-name">Name</label><input id="user-name" className="field" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} minLength={2} maxLength={100} required /></div>
            <div><label className="field-label" htmlFor="user-email">Email</label><input id="user-email" type="email" className="field" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></div>
            <div><label className="field-label" htmlFor="user-password">Initial password (at least 12 characters)</label><input id="user-password" type="password" autoComplete="new-password" className="field" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} minLength={12} maxLength={72} required /></div>
            <div><label className="field-label" htmlFor="user-role">Role</label><select id="user-role" className="field" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>{roles.map((role) => <option key={role} value={role}>{getRoleLabel(role)}</option>)}</select></div>
            {create.isError && <p role="alert" className="text-sm text-red-700">{errorText(create.error)}</p>}
            {create.isSuccess && <p role="status" className="text-sm">User created.</p>}
            <button type="submit" className="btn btn-accent w-full" disabled={create.isPending}>{create.isPending ? 'Creating…' : 'Create user'}</button>
          </form>
        </section>
        <section>
          <h2 className="mb-5 text-3xl">Accounts</h2>
          {users.isLoading && <LoadingSpinner />}
          {users.isError && <p role="alert">Could not load users. <button className="link-underline" onClick={() => users.refetch()}>Try again</button></p>}
          {users.data && (
            <>
              {users.data.users.length ? <ul className="border border-ink/15 bg-white">{users.data.users.map((user) => <UserRow key={user._id} user={user} currentUserId={currentUserId} />)}</ul> : <p className="text-ink/60">No users found.</p>}
              {users.data.pagination.pages > 1 && <div className="mt-5 flex items-center gap-4"><button className="btn btn-line !px-4 !py-2" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {users.data.pagination.pages}</span><button className="btn btn-line !px-4 !py-2" disabled={page >= users.data.pagination.pages} onClick={() => setPage(page + 1)}>Next</button></div>}
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default UsersListPage;
