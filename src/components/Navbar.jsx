import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';

const navItems = [
  { label: 'Home', target: 'home', type: 'scroll' },
  { label: 'About', target: 'about', type: 'scroll' },
  { label: 'Projects', target: 'projects', type: 'scroll' },
  { label: 'Contact', to: '/contact', type: 'link' },
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNav = (item) => {
    if (item.type === 'scroll') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => scrollToSection(item.target), 80);
      } else {
        scrollToSection(item.target);
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 bg-[var(--panel)]/95 backdrop-blur ring-1 ring-[var(--border)]">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4">
        <div className="text-base font-semibold text-[var(--text)]">Dongwook</div>
        <div className="flex items-center gap-2 text-sm font-medium text-[var(--muted)]">
          {navItems.map((item) =>
            item.type === 'link' ? (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 transition-colors hover:text-[var(--text)] hover:bg-[var(--card)] ${
                    isActive ? 'text-[var(--text)] bg-[var(--card)]' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item)}
                className="rounded-md px-3 py-2 transition-colors hover:text-[var(--text)] hover:bg-[var(--card)]"
              >
                {item.label}
              </button>
            )
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-md px-3 py-2 text-sm font-medium text-[var(--muted)] ring-1 ring-[var(--border)] transition hover:text-[var(--text)] hover:bg-[var(--card)]"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
