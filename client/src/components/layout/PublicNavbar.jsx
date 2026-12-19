import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LogoWordmark } from '../common/Logo';

const links = [
  { to: '/case-studies', label: 'Case studies' },
  { to: '/about', label: 'About' },
];

const PublicNavbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const linkClass = ({ isActive }) =>
    `relative py-1 text-sm font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 ${
      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" onClick={() => setOpen(false)} aria-label="UIXOM home">
          <LogoWordmark className="h-5 w-auto" />
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-10" aria-label="Main">
          <a href="/#services" className={linkClass({ isActive: pathname === '/' && hash === '#services' })}>
            Services
          </a>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-accent !px-5 !py-2.5">
            Get in touch
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-white/10 bg-ink md:hidden"
        >
          <ul className="mx-auto max-w-7xl px-5 pb-6 pt-2 sm:px-8">
            <li className="border-b border-white/10">
              <a href="/#services" onClick={() => setOpen(false)} className={`block py-4 font-display text-3xl ${pathname === '/' && hash === '#services' ? 'italic' : ''}`}>
                Services
              </a>
            </li>
            {links.map(({ to, label }) => (
              <li key={to} className="border-b border-white/10">
                <NavLink
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block py-4 font-display text-3xl ${isActive ? 'italic' : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="pt-6">
              <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-accent w-full">
                Get in touch
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default PublicNavbar;
