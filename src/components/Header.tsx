import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, User, X } from 'lucide-react';
import { useHimmat } from '../context/HimmatContext';
import { BackButton } from './BackButton';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore', end: false },
  { to: '/how-it-works', label: 'How it works', end: false },
  { to: '/saved', label: 'Saved', end: false },
  { to: '/dashboard', label: 'Dashboard', end: false },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { savedIds, user, logout } = useHimmat();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  function handleLogout() {
    logout();
    setMobileOpen(false);
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 min-h-[72px]">
          {/* Left: Back arrow (non-home) + Logo */}
          <div className="flex items-center gap-1 shrink-0">
            {!isHome && <BackButton />}
            <Link
              to="/"
              className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#A16207] hover:text-[#854D0E] whitespace-nowrap shrink-0 inline-flex items-center min-h-[44px] transition-colors"
            >
              Himmat
            </Link>
          </div>

          {/* Center: Nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {PRIMARY_LINKS.map((link) => {
              const displayLabel =
                link.to === '/saved' && savedIds.length > 0
                  ? `Saved (${savedIds.length})`
                  : link.label;

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `relative inline-flex items-center min-h-[44px] text-[14px] whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#111827] font-medium'
                        : 'text-[#6B7280] font-normal hover:text-[#111827]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="tabular-nums">{displayLabel}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2 left-0 right-0 h-[2px] bg-[#0B6B4F]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Login / User + Start a campaign */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {user ? (
              <>
                <Link
                  to="/profile"
                  aria-label={`View profile for ${user.fullName}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[14px] font-medium text-[#111827] hover:text-[#0B6B4F] whitespace-nowrap shrink-0 transition-colors"
                >
                  <User size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                  <span className="max-w-[100px] truncate">{user.firstName}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F7F8FA] text-[14px] font-medium text-[#111827] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <LogOut size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>Log out</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center min-h-[44px] px-3 text-[14px] font-medium text-[#6B7280] hover:text-[#111827] whitespace-nowrap shrink-0 transition-colors"
              >
                Log in
              </Link>
            )}

            <Link
              to="/start"
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              Start a campaign
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X size={22} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-[#E5E7EB]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
            {PRIMARY_LINKS.map((link) => {
              const displayLabel =
                link.to === '/saved' && savedIds.length > 0
                  ? `Saved (${savedIds.length})`
                  : link.label;

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3 rounded-lg text-[16px] transition-colors tabular-nums ${
                      isActive
                        ? 'bg-[#F7F8FA] text-[#111827] font-medium border-l-2 border-[#0B6B4F]'
                        : 'text-[#6B7280] font-normal hover:bg-[#F7F8FA] hover:text-[#111827]'
                    }`
                  }
                >
                  {displayLabel}
                </NavLink>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#E5E7EB] flex flex-col gap-2">
              {user ? (
                <>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-[16px] font-medium text-[#111827] hover:bg-[#F7F8FA] transition-colors"
                  >
                    <User size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{user.firstName} (profile)</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-[#E5E7EB] text-[16px] font-medium text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                  >
                    <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>Log out</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-[#E5E7EB] text-[16px] font-medium text-[#111827] hover:bg-[#F7F8FA] transition-colors"
                >
                  Log in
                </Link>
              )}

              <Link
                to="/start"
                className="flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-[#111827] hover:bg-[#1F2937] text-white text-[16px] font-medium transition-colors"
              >
                Start a campaign
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
