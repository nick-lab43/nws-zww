import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Github, Twitter } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'IT Consulting', href: '/services/it-consulting' },
    { label: 'Managed IT', href: '/services/managed-it' },
    { label: 'Business Solutions', href: '/services/business-solutions' },
    { label: 'Web Solutions', href: '/services/web-solutions' },
    { label: 'Office Infrastructure', href: '/services/office-infrastructure' },
    { label: 'Data & Analytics', href: '/services/data-analytics' },
    { label: 'Startup Services', href: '/services/startup-services' },
  ],
  industries: [
    { label: 'Healthcare', href: '/industries' },
    { label: 'Retail', href: '/industries' },
    { label: 'Construction', href: '/industries' },
    { label: 'Education', href: '/industries' },
    { label: 'Professional Services', href: '/industries' },
    { label: 'Property Management', href: '/industries' },
    { label: 'Hospitality', href: '/industries' },
    { label: 'NGOs', href: '/industries' },
    { label: 'Churches', href: '/industries' },
  ],
  resources: [
    { label: 'Insights', href: '/insights' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Contact', href: '/contact' },
    { label: 'About', href: '/about' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2B2B2B]">
      {/* CTA Section */}
      <div className="container-nws py-24 md:py-32">
        <div className="relative overflow-hidden rounded-[28px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-16 text-center">
          <div className="absolute inset-0 green-glow opacity-30" />
          <div className="relative z-10">
            <h2 className="heading-nws text-3xl md:text-4xl lg:text-5xl max-w-2xl mx-auto mb-6">
              Ready To Modernise Your Business Technology?
            </h2>
            <p className="text-secondary-nws max-w-xl mx-auto mb-8 text-lg">
              Every successful technology partnership begins with a conversation. Let's discuss how we can help your organisation grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary-nws">
                Book A Consultation
              </Link>
              <Link to="/services" className="btn-secondary-nws">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-nws pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Company Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00C26E] flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-[#F5F5F5] font-semibold text-sm">Next Web Solutions</span>
            </Link>
            <p className="text-[#7A7A7A] text-sm leading-relaxed mb-6">
              Helping organisations use technology strategically through consulting, infrastructure, software and long-term IT partnerships.
            </p>
            <div className="flex gap-3">
              <SocialLink href="#" icon={<Linkedin size={16} />} label="LinkedIn" />
              <SocialLink href="#" icon={<Facebook size={16} />} label="Facebook" />
              <SocialLink href="#" icon={<Github size={16} />} label="GitHub" />
              <SocialLink href="#" icon={<Twitter size={16} />} label="X" />
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[#7A7A7A] text-sm hover:text-[#00C26E] transition-colors duration-180"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Column */}
          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Industries</h3>
            <ul className="space-y-2.5">
              {footerLinks.industries.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[#7A7A7A] text-sm hover:text-[#00C26E] transition-colors duration-180"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Resources</h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[#7A7A7A] text-sm hover:text-[#00C26E] transition-colors duration-180"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="text-[#7A7A7A] text-sm">info@nextwebsolutions.co.zw</li>
              <li className="text-[#7A7A7A] text-sm">+263 77 XXX XXXX</li>
              <li className="text-[#7A7A7A] text-sm">WhatsApp Business</li>
              <li className="text-[#7A7A7A] text-sm">Zimbabwe</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#2B2B2B] my-10" />

        {/* Legal Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[#7A7A7A] text-xs text-center md:text-left">
            © {new Date().getFullYear()} Next Web Solutions. All rights reserved.
          </div>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-[#7A7A7A] text-xs hover:text-[#B5B5B5] transition-colors duration-180"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 rounded-lg bg-[#1E1E1E] border border-[#2B2B2B] flex items-center justify-center text-[#7A7A7A] hover:text-[#00C26E] hover:border-[#00C26E]/30 transition-all duration-180"
    >
      {icon}
    </a>
  );
}
