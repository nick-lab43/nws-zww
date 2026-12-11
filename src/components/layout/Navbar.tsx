import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'IT Consulting', href: '/services/it-consulting', icon: 'Compass' },
      { label: 'Managed IT', href: '/services/managed-it', icon: 'Shield' },
      { label: 'Business Solutions', href: '/services/business-solutions', icon: 'Workflow' },
      { label: 'Web Solutions', href: '/services/web-solutions', icon: 'Globe' },
      { label: 'Office Infrastructure', href: '/services/office-infrastructure', icon: 'Network' },
      { label: 'Data & Analytics', href: '/services/data-analytics', icon: 'BarChart3' },
      { label: 'Startup Services', href: '/services/startup-services', icon: 'Rocket' },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'nav-glass' : 'bg-transparent'
        }`}
        style={{ height: scrolled ? '72px' : '88px' }}
      >
        <div className="container-nws h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 transition-transform duration-180 hover:scale-[1.03]"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00C26E] flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#F5F5F5] font-semibold text-base leading-tight tracking-tight">
                Next Web Solutions
              </span>
              <span className="text-[#7A7A7A] text-[10px] leading-tight tracking-wide uppercase">
                Technology Consulting
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                ref={link.children ? servicesRef : undefined}
              >
                {link.children ? (
                  <button
                    onClick={() => setServicesOpen(!servicesOpen)}
                    aria-expanded={servicesOpen}
                    aria-controls="desktop-services-menu"
                    className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-180 ${
                      isActive(link.href)
                        ? 'text-[#00C26E]'
                        : 'text-[#B5B5B5] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    className={`text-sm font-medium transition-colors duration-180 relative ${
                      isActive(link.href)
                        ? 'text-[#00C26E]'
                        : 'text-[#B5B5B5] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00C26E] rounded-full" />
                    )}
                  </Link>
                )}

                {/* Mega Menu */}
                {link.children && servicesOpen && (
                  <div id="desktop-services-menu" className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[640px] glass-card rounded-[22px] p-6 shadow-2xl z-50">
                    <div className="grid grid-cols-2 gap-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#00C26E]/10 flex items-center justify-center shrink-0 group-hover:bg-[#00C26E]/20 transition-colors">
                            <ServiceIcon name={child.icon} size={18} />
                          </div>
                          <div>
                            <span className="text-[#F5F5F5] font-medium text-sm block group-hover:text-[#00C26E] transition-colors">
                              {child.label}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden lg:inline-flex btn-primary-nws h-10 px-6 text-sm"
            >
              Book a Consultation
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#F5F5F5]"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-350 ${
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-sm bg-[#0A0A0A] p-6 pt-24 transition-transform duration-350 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.children ? (
                  <div>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="flex items-center justify-between w-full py-3 text-[#F5F5F5] font-medium text-lg"
                    >
                      {link.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {servicesOpen && (
                      <div id="mobile-services-menu" className="pl-4 pb-2 flex flex-col gap-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="py-2 text-[#B5B5B5] hover:text-[#00C26E] transition-colors text-sm"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={link.href}
                    className="py-3 text-[#F5F5F5] font-medium text-lg block"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <Link to="/contact" className="btn-primary-nws mt-6 w-full">
              Book a Consultation
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}

function ServiceIcon({ name, size = 20 }: { name: string; size?: number }) {
  const icons: Record<string, React.ReactElement> = {
    Compass: <CompassIcon size={size} />,
    Shield: <ShieldIcon size={size} />,
    Workflow: <WorkflowIcon size={size} />,
    Globe: <GlobeIcon size={size} />,
    Network: <NetworkIcon size={size} />,
    BarChart3: <BarChartIcon size={size} />,
    Rocket: <RocketIcon size={size} />,
  };
  return icons[name] || <GlobeIcon size={size} />;
}

function CompassIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
    </svg>
  );
}
function ShieldIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </svg>
  );
}
function WorkflowIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" />
    </svg>
  );
}
function GlobeIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />
    </svg>
  );
}
function NetworkIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" /><path d="M12 12V8" />
    </svg>
  );
}
function BarChartIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
    </svg>
  );
}
function RocketIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="text-[#00C26E]">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
