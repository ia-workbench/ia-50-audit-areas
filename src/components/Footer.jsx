import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from './ui/Container';
import Button from './ui/Button';

const footerLinks = {
  Product: [
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Integrations', href: '/#features' },
    { label: 'Changelog', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Contact', href: '/demo-request' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Status', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-navy-300">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
            >
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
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
              <span className="text-lg font-bold text-white">GrantFlow</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Modern grant management for nonprofits, foundations, government agencies,
              and universities.
            </p>

            <form onSubmit={handleNewsletter} className="mt-6">
              <label htmlFor="newsletter-email" className="sr-only">
                Email for newsletter
              </label>
              <div className="flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 rounded-lg border border-navy-700 bg-navy-900 px-3 py-2 text-sm text-white placeholder:text-navy-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
                <Button type="submit" variant="primary" size="sm">
                  Subscribe
                </Button>
              </div>
              {subscribed && (
                <p className="mt-2 text-sm text-accent-400" role="status">
                  Thanks for subscribing!
                </p>
              )}
            </form>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 sm:flex-row">
          <p className="text-sm">&copy; {year} GrantFlow, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
                aria-label={social}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
