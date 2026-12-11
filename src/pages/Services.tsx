import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { EcosystemDiagram } from '@/components/shared/HeroVisuals';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'IT Consulting',
    desc: 'Strategic technology guidance to help you make informed decisions, optimise your IT investments and align technology with business objectives.',
    features: ['Technology Strategy', 'Digital Transformation', 'IT Assessments', 'Vendor Selection'],
    href: '/services/it-consulting',
    icon: 'compass',
  },
  {
    title: 'Managed IT Services',
    desc: 'Comprehensive IT management that keeps your systems running smoothly, secure and up-to-date while you focus on your core business.',
    features: ['24/7 Monitoring', 'Proactive Maintenance', 'Help Desk Support', 'Security Management'],
    href: '/services/managed-it',
    icon: 'shield',
  },
  {
    title: 'Business Solutions',
    desc: 'Custom software and business applications designed to streamline your operations, automate workflows and improve productivity.',
    features: ['Custom Development', 'Workflow Automation', 'System Integration', 'Business Analysis'],
    href: '/services/business-solutions',
    icon: 'workflow',
  },
  {
    title: 'Web Solutions',
    desc: 'Professional web development services that establish your digital presence, engage customers and drive business growth online.',
    features: ['Corporate Websites', 'E-commerce', 'Web Applications', 'SEO & Analytics'],
    href: '/services/web-solutions',
    icon: 'globe',
  },
  {
    title: 'Office Infrastructure',
    desc: 'Design and implementation of reliable, secure network infrastructure that supports your team and business operations.',
    features: ['Network Design', 'Server Setup', 'Cloud Migration', 'Hardware Procurement'],
    href: '/services/office-infrastructure',
    icon: 'network',
  },
  {
    title: 'Data & Analytics',
    desc: 'Transform your data into actionable insights with business intelligence dashboards, reporting and analytics solutions.',
    features: ['Power BI Dashboards', 'Data Integration', 'KPI Tracking', 'Predictive Analytics'],
    href: '/services/data-analytics',
    icon: 'barChart',
  },
  {
    title: 'Startup Services',
    desc: 'Technology guidance and implementation for startups and growing businesses building their technology foundation.',
    features: ['Tech Stack Selection', 'MVP Development', 'Scalable Architecture', 'Growth Planning'],
    href: '/services/startup-services',
    icon: 'rocket',
  },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'Understanding your business needs and current technology landscape.' },
  { step: '02', title: 'Analysis', desc: 'Evaluating options and identifying the best solutions for your requirements.' },
  { step: '03', title: 'Design', desc: 'Creating detailed plans and architectures for implementation.' },
  { step: '04', title: 'Implementation', desc: 'Deploying solutions with minimal disruption to your operations.' },
  { step: '05', title: 'Optimisation', desc: 'Continuous improvement and refinement based on performance data.' },
];

export default function Services() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,194,110,0.06)_0%,transparent_50%)]" />
        <div className="container-nws relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Our Services
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Technology Services That Drive Business Results
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                From strategic consulting to hands-on implementation and ongoing support, we provide comprehensive technology services tailored to your business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Discuss Your Needs
                </Link>
                <a href="#services-list" className="btn-secondary-nws">
                  View All Services
                </a>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="hidden lg:block">
              <EcosystemDiagram className="w-full max-w-lg mx-auto" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section id="services-list" className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="What We Offer"
            heading="Our Service Portfolio"
            description="Comprehensive technology services designed to address every aspect of your IT needs."
          />
          <div className="space-y-8">
            {services.map((service, i) => (
              <ScrollReveal key={i}>
                <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-6 md:p-8 hover:border-[#00C26E]/30 transition-colors duration-300">
                  <div className="grid lg:grid-cols-5 gap-8 items-start">
                    <div className="lg:col-span-3">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center">
                          <ServiceIcon type={service.icon} />
                        </div>
                        <h3 className="text-[#F5F5F5] font-semibold text-xl">{service.title}</h3>
                      </div>
                      <p className="text-[#B5B5B5] mb-6">{service.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((f, j) => (
                          <span key={j} className="px-3 py-1 rounded-full bg-[#2B2B2B] text-[#B5B5B5] text-xs">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex items-center justify-end">
                      <Link to={service.href} className="btn-secondary-nws w-full lg:w-auto">
                        Learn More <ArrowRight size={16} className="ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Process"
            heading="How We Deliver"
            description="A proven methodology that ensures consistent, high-quality outcomes for every engagement."
          />
          <div className="grid md:grid-cols-5 gap-6">
            {process.map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full bg-[#00C26E] flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">{p.step}</span>
                  </div>
                  <h3 className="text-[#F5F5F5] font-semibold mb-2">{p.title}</h3>
                  <p className="text-[#7A7A7A] text-sm">{p.desc}</p>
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
                Not Sure Which Service You Need?
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Let&apos;s have a conversation about your business challenges and we&apos;ll recommend the right approach.
              </p>
              <Link to="/contact" className="btn-primary-nws inline-flex">
                Book a Free Consultation
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

function ServiceIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactElement> = {
    compass: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" /></svg>,
    shield: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>,
    workflow: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" /></svg>,
    globe: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>,
    network: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" /><path d="M12 12V8" /></svg>,
    barChart: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" /></svg>,
    rocket: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg>,
  };
  return icons[type] || icons.compass;
}
