import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const services = [
  { title: '24/7 System Monitoring', desc: 'Continuous monitoring of your critical systems to detect and resolve issues before they impact your business.' },
  { title: 'Proactive Maintenance', desc: 'Regular maintenance schedules to keep your systems running optimally and prevent unexpected failures.' },
  { title: 'Help Desk Support', desc: 'Responsive technical support for your team, available when they need assistance.' },
  { title: 'Security Management', desc: 'Comprehensive security monitoring, patch management and threat protection.' },
  { title: 'Backup & Disaster Recovery', desc: 'Automated backup solutions and recovery procedures to protect your critical data.' },
  { title: 'Network Management', desc: 'Management of your network infrastructure to ensure reliable connectivity and performance.' },
];

const tiers = [
  {
    name: 'Essential',
    desc: 'For small businesses with basic IT needs',
    features: ['Remote monitoring', 'Monthly maintenance', 'Email support', 'Security patches', 'Monthly reporting'],
  },
  {
    name: 'Professional',
    desc: 'For growing businesses requiring comprehensive support',
    features: ['Everything in Essential', 'Priority help desk', 'Proactive maintenance', 'Backup management', 'Quarterly reviews', 'Vendor management'],
  },
  {
    name: 'Enterprise',
    desc: 'For organisations with complex IT environments',
    features: ['Everything in Professional', '24/7 support', 'Dedicated account manager', 'Strategic planning', 'Custom SLAs', 'On-site support'],
  },
];

export default function ManagedIT() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,194,110,0.06)_0%,transparent_50%)]" />
        <div className="container-nws relative z-10">
          <div className="max-w-3xl">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Managed IT Services
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Proactive IT Management for Peace of Mind
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Focus on your business while we manage your technology. Our managed IT services provide comprehensive support, monitoring and maintenance to keep your systems secure, reliable and performing at their best.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Get a Quote
                </Link>
                <a href="#tiers" className="btn-secondary-nws">
                  View Service Tiers
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="What We Manage"
            heading="Comprehensive IT Management"
            description="End-to-end management of your technology infrastructure and systems."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {services.map((s, i) => (
              <div key={i} className="card-nws p-6">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{s.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Service Plans"
            heading="Flexible Service Tiers"
            description="Choose the level of support that matches your business needs and budget."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className={`rounded-[20px] border p-8 h-full ${
                  i === 1 ? 'bg-[#1E1E1E] border-[#00C26E]/30' : 'bg-[#1E1E1E] border-[#2B2B2B]'
                }`}>
                  <h3 className="text-[#F5F5F5] font-semibold text-xl mb-2">{tier.name}</h3>
                  <p className="text-[#7A7A7A] text-sm mb-6">{tier.desc}</p>
                  <div className="space-y-3">
                    {tier.features.map((f, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-[#00C26E] shrink-0 mt-0.5" />
                        <span className="text-[#B5B5B5] text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className={`mt-8 w-full inline-flex items-center justify-center h-12 rounded-full font-medium transition-all duration-180 ${
                      i === 1
                        ? 'bg-[#00C26E] text-white hover:bg-[#00D67A]'
                        : 'border border-[#2B2B2B] text-[#B5B5B5] hover:border-[#00C26E]/30'
                    }`}
                  >
                    Enquire Now
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#111111]">
        <div className="container-nws">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Stop Worrying About Your IT
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Let our team of experts manage your technology so you can focus on what you do best — running your business.
              </p>
              <Link to="/contact" className="btn-primary-nws inline-flex">
                Get Started Today <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
