import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { factorsData } from '../../data/factors';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/factors', label: 'Factors', hasDropdown: true },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const solidNav = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        solidNav
          ? 'border-b border-white/10 bg-[#0B1424]/95 shadow-lg shadow-black/20 backdrop-blur-md'
          : 'border-b border-white/10 bg-[#0B1424]/25 backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 focus-visible:outline-offset-4"
          aria-label="Go to homepage"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              const isFactorsActive = pathname.startsWith('/factors');
              return (
                <div
                  key={link.to}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <NavLink
                      to={link.to}
                      className={`nav-link-underline text-sm font-medium transition ${
                        isFactorsActive
                          ? 'active text-[#F97316]'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((v) => !v)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      aria-label="Toggle factors menu"
                      className="rounded p-0.5 text-white/80 transition hover:text-[#F97316]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180 text-[#F97316]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4"
                      >
                        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B1424] p-2 shadow-2xl shadow-black/50">
                          <Link
                            to="/factors"
                            className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#F97316] transition hover:bg-white/5"
                          >
                            <span>All Factors Overview</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          <div className="my-1 h-px bg-white/10" />
                          {factorsData.map((factor) => {
                            const active =
                              pathname === `/factors/${factor.slug}` ||
                              pathname.startsWith(`/factors/${factor.slug}/`);
                            return (
                              <Link
                                key={factor.id}
                                to={`/factors/${factor.slug}`}
                                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 transition ${
                                  active
                                    ? 'bg-[#F97316]/15 text-[#F97316]'
                                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                                }`}
                              >
                                <span className="font-heading text-xs font-bold text-[#F97316]">
                                  {factor.number}
                                </span>
                                <span className="text-sm font-medium">{factor.title}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link-underline text-sm font-medium transition ${
                    isActive ? 'active text-[#F97316]' : 'text-white/90 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center lg:flex">
          <Link
            to="/contact#enquiry-form"
            className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition hover:border-[#F97316] hover:text-[#F97316] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0B1424] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="max-h-[calc(100vh-5rem)] overflow-y-auto px-5 py-6"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  if (link.hasDropdown) {
                    const isFactorsActive = pathname.startsWith('/factors');
                    return (
                      <div key={link.to} className="border-b border-white/10 pb-1">
                        <div className="flex items-center justify-between">
                          <NavLink
                            to={link.to}
                            className={`flex-1 py-3 text-base font-medium ${
                              isFactorsActive ? 'text-[#F97316]' : 'text-white'
                            }`}
                          >
                            {link.label}
                          </NavLink>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            aria-expanded={mobileServicesOpen}
                            aria-label="Expand factor categories"
                            className="flex h-10 w-10 items-center justify-center rounded-md text-white/80 hover:bg-white/5 hover:text-[#F97316]"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform ${
                                mobileServicesOpen ? 'rotate-180 text-[#F97316]' : ''
                              }`}
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden pl-3"
                            >
                              <div className="flex flex-col gap-1 pb-3">
                                <Link
                                  to="/factors"
                                  className="flex items-center justify-between rounded-md py-2 text-xs font-semibold uppercase tracking-widest text-[#F97316]"
                                >
                                  <span>All Factors Overview</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                                {factorsData.map((factor) => (
                                  <Link
                                    key={factor.id}
                                    to={`/factors/${factor.slug}`}
                                    className="flex items-center gap-2.5 rounded-md py-2 text-sm text-[#94A3B8] hover:text-white"
                                  >
                                    <span className="font-heading text-xs font-bold text-[#F97316]">
                                      {factor.number}
                                    </span>
                                    <span>{factor.title}</span>
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `border-b border-white/10 py-3 text-base font-medium ${
                          isActive ? 'text-[#F97316]' : 'text-white'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  );
                })}
              </div>

              <div className="mt-6">
                <Link
                  to="/contact#enquiry-form"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#F97316] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
                >
                  <span>Get a Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
