import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import Container from './ui/Container';
import Button from './ui/Button';
import { useAuth } from '../hooks/useAuth';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();

  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const resolveHref = (href) => (isHome ? href : `/${href}`);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 shadow-sm backdrop-blur-md'
          : 'bg-white'
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between" aria-label="Main navigation">
          <Link
            to="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-lg"
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#4f46e5" />
              <path
                d="M8 22V10h4.5c2.2 0 3.5 1.1 3.5 2.8 0 1.2-.6 2.1-1.7 2.5 1.4.4 2.2 1.5 2.2 3 0 2.1-1.5 3.7-4.3 3.7H8zm2.5-9.5v3h1.8c.9 0 1.4-.4 1.4-1.1 0-.7-.5-1.1-1.4-1.1h-1.8zm0 4.5v3.5h2.1c1.1 0 1.7-.5 1.7-1.4 0-.9-.6-1.4-1.7-1.4h-2.1z"
                fill="#fff"
              />
              <path
                d="M17.5 22l3.2-12h2.6l3.2 12h-2.6l-.6-2.4h-3.2L19.1 22h-1.6zm3.4-4.6h2.1l-1-4.1-1.1 4.1z"
                fill="#34d399"
              />
            </svg>
            <span className="text-xl font-bold text-navy-900">GrantFlow</span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={resolveHref(link.href)}
                className="text-sm font-medium text-navy-600 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            {isAuthenticated && user && (
              <div className="flex items-center gap-3 border-r border-navy-100 pr-4 mr-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
                  {user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-navy-900 leading-tight">{user.name}</span>
                  <span className="text-[9px] font-bold text-navy-500 uppercase tracking-wider mt-0.5">
                    {user.role}
                  </span>
                </div>
              </div>
            )}
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">
                  <Button variant="primary" size="sm">
                    Go to Workspace
                  </Button>
                </Link>
                <Button variant="secondary" size="sm" onClick={logout} className="flex items-center gap-1.5 ml-2 border border-navy-200">
                  <LogOut className="h-4 w-4 text-navy-600" />
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/demo-request">
                  <Button variant="primary" size="sm">
                    Start Free Trial
                  </Button>
                </Link>
              </>
            )}
          </div>


          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-navy-700 hover:bg-navy-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </Container>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-16 z-40 bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <Container className="flex flex-col gap-1 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={resolveHref(link.href)}
                className="rounded-lg px-4 py-3 text-base font-medium text-navy-700 hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-3 border-t border-navy-100 pt-6">
              {isAuthenticated && user && (
                <div className="flex items-center gap-3 border-b border-navy-100 pb-4 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                    {user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-navy-900 leading-none">{user.name}</span>
                    <span className="text-xs text-navy-500 mt-1">{user.email}</span>
                    <span className="mt-1.5 self-start inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-700/10 uppercase tracking-wider">
                      {user.role}
                    </span>
                  </div>
                </div>
              )}
              {!isAuthenticated ? (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="secondary" fullWidth>
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/demo-request" onClick={() => setIsOpen(false)}>
                    <Button variant="primary" fullWidth>
                      Start Free Trial
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                    <Button variant="primary" fullWidth>
                      Go to Workspace
                    </Button>
                  </Link>
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 mt-2 border border-navy-200"
                  >
                    <LogOut className="h-4 w-4 text-navy-600" />
                    Log Out
                  </Button>
                </>
              )}
            </div>

          </Container>
        </div>
      )}
    </header>
  );
}
