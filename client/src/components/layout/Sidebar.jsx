import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, User } from 'lucide-react';
import useAuthStore from '../../store/authStore';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'super_admin'] },
  { name: 'Requests', path: '/requests', icon: FileText, roles: ['admin', 'super_admin'] },
  { name: 'Users', path: '/users', icon: Users, roles: ['super_admin'] },
  { name: 'My Profile', path: '/profile', icon: User, roles: ['admin', 'super_admin'] },
];

const Sidebar = () => {
  const location = useLocation();
  const { user } = useAuthStore();

  const items = menuItems.filter((item) => item.roles.includes(user?.role));
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <>
      <aside className="fixed left-0 top-16 hidden h-[calc(100vh-4rem)] w-60 border-r border-ink/15 bg-white md:block">
        <nav className="py-6">
          {items.map(({ name, path, icon }) => {
            const Icon = icon;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-8 py-3 text-sm font-medium transition-colors ${
                  isActive(path) ? 'border-l-4 border-accent bg-ink pl-7 text-white' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
                }`}
              >
                <Icon size={16} />
                {name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <nav className="fixed left-0 right-0 top-16 z-40 flex overflow-x-auto border-b border-ink/15 bg-white md:hidden">
        {items.map(({ name, path }) => (
          <Link
            key={path}
            to={path}
            className={`whitespace-nowrap px-5 py-3 text-sm font-medium ${
              isActive(path) ? 'border-b-2 border-accent bg-ink text-white' : 'text-ink/70'
            }`}
          >
            {name}
          </Link>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
