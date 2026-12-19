import useAuthStore from '../../store/authStore';
import { getRoleLabel } from '../../utils/formatters';

const ProfilePage = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  const rows = [
    { label: 'Name', value: user.name },
    { label: 'Email', value: user.email },
    {
      label: 'Role',
      value: `${getRoleLabel(user.role)} · ${user.role === 'super_admin' ? 'Full access' : 'Admin access'}`,
    },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl sm:text-5xl">My profile</h1>
        <p className="mt-2 text-ink/60">Your account information</p>
      </header>

      <dl className="max-w-2xl">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 border-t border-ink/15 py-5 last:border-b sm:grid-cols-[8rem_1fr] sm:gap-6"
          >
            <dt className="eyebrow pt-1 text-ink/50">{row.label}</dt>
            <dd className="text-lg">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default ProfilePage;
