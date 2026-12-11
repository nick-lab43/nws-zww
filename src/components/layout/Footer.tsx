import { Link } from 'react-router-dom';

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
  resources: [
    { label: 'Industries', href: '/industries' },
    { label: 'Insights', href: '/insights' },
    { label: 'FAQs', href: '/faq' },
    { label: 'About', href: '/about' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2B2B2B]">
      <div className="container-nws py-20 md:py-24">
        <div className="relative overflow-hidden rounded-[28px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-16 text-center">
          <div className="absolute inset-0 green-glow opacity-30" />
          <div className="relative z-10">
            <h2 className="heading-nws text-3xl md:text-4xl lg:text-5xl max-w-2xl mx-auto mb-6">
              Ready To Modernise Your Business Technology?
            </h2>
            <p className="text-secondary-nws max-w-xl mx-auto mb-8 text-lg">
              Start with a conversation about your organisation, your challenges and the technology that could help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary-nws">Book A Consultation</Link>
              <Link to="/services" className="btn-secondary-nws">Explore Services</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-nws pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00C26E] flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-[#F5F5F5] font-semibold text-sm">Next Web Solutions</span>
            </Link>
            <p className="text-[#7A7A7A] text-sm leading-relaxed">
              Helping organisations use technology strategically through consulting, infrastructure, software and IT services.
            </p>
          </div>

          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-[#7A7A7A] text-sm hover:text-[#00C26E] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Explore</h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-[#7A7A7A] text-sm hover:text-[#00C26E] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#F5F5F5] font-semibold text-sm mb-4">Contact</h3>
            <p className="text-[#7A7A7A] text-sm mb-3">Zimbabwe</p>
            <a href="mailto:info@nextwebsolutions.co.zw" className="text-[#B5B5B5] text-sm hover:text-[#00C26E] transition-colors">
              info@nextwebsolutions.co.zw
            </a>
            <Link to="/contact" className="block text-[#00C26E] text-sm mt-4 hover:underline">Send an enquiry <span aria-hidden="true">→</span></Link>
          </div>
        </div>

        <div className="h-px bg-[#2B2B2B] my-10" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[#7A7A7A] text-xs text-center md:text-left">
            © {new Date().getFullYear()} Next Web Solutions. All rights reserved.
          </p>
          <p className="text-[#7A7A7A] text-xs">Technology consulting and business solutions</p>
        </div>
      </div>
    </footer>
  );
}
