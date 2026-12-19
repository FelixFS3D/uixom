import { Link } from 'react-router-dom';
import { Menu } from '@headlessui/react';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut, User } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import { LogoWordmark } from '../common/Logo';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const queryClient = useQueryClient();

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/15 bg-ink text-white">
      <div className="flex h-16 items-center justify-between px-5 sm:px-8">
        <Link to="/dashboard" className="flex items-center gap-4">
          <LogoWordmark className="h-4" />
          <span className="eyebrow border-l border-white/20 pl-4 text-white/60">Admin</span>
        </Link>

        <div className="flex items-center gap-5">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium leading-tight">{user?.name}</p>
            <p className="eyebrow text-[10px] text-white/50">
              {user?.role === 'super_admin' ? 'Super Admin' : 'Admin'}
            </p>
          </div>

          <Menu as="div" className="relative">
            <Menu.Button
              aria-label="Account menu"
              className="flex h-10 w-10 items-center justify-center border border-white/30 transition-colors hover:border-white"
            >
              <User size={18} />
            </Menu.Button>

            <Menu.Items className="absolute right-0 mt-2 w-52 border border-ink bg-white py-1 text-ink focus:outline-none">
              <Menu.Item>
                {({ active }) => (
                  <Link
                    to="/profile"
                    className={`${active ? 'bg-ink text-white' : ''} flex items-center gap-3 px-4 py-3 text-sm`}
                  >
                    <User size={16} />
                    My Profile
                  </Link>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    type="button"
                    onClick={() => { queryClient.clear(); logout(); }}
                    className={`${active ? 'bg-ink text-white' : ''} flex w-full items-center gap-3 border-t border-ink/15 px-4 py-3 text-left text-sm`}
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Menu>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
