import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { NetworkDiagram } from '@/components/shared/HeroVisuals';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const challenges = [
  { icon: 'clipboard', title: 'Inefficient manual processes', desc: 'Employees waste hours on repetitive tasks that could be automated.' },
  { icon: 'wifi', title: 'Poor connectivity', desc: 'Unreliable networks disrupt productivity and communication.' },
  { icon: 'monitor', title: 'Outdated systems', desc: 'Legacy technology slows operations and creates security risks.' },
  { icon: 'shield', title: 'Weak cybersecurity', desc: 'Insufficient protection leaves businesses vulnerable to threats.' },
  { icon: 'headset', title: 'Lack of reliable IT support', desc: 'No dedicated help when technology problems arise.' },
  { icon: 'unlink', title: 'Disconnected business tools', desc: 'Systems that don\'t talk to each other create data silos.' },
];

const services = [
  { title: 'IT Consulting', desc: 'Strategic technology planning and independent advice for smarter business decisions.', icon: 'compass', href: '/services/it-consulting' },
  { title: 'Managed IT Services', desc: 'Proactive monitoring, maintenance and support that keeps your technology running smoothly.', icon: 'shield', href: '/services/managed-it' },
  { title: 'Business Solutions', desc: 'Custom software and systems designed around your unique operational requirements.', icon: 'workflow', href: '/services/business-solutions' },
  { title: 'Web Solutions', desc: 'Professional websites and digital platforms that establish credibility and generate enquiries.', icon: 'globe', href: '/services/web-solutions' },
  { title: 'Office Infrastructure', desc: 'Reliable networking, hardware deployment and technology environments for modern offices.', icon: 'network', href: '/services/office-infrastructure' },
  { title: 'Data & Analytics', desc: 'Business intelligence dashboards and reporting that turns data into actionable insights.', icon: 'barChart', href: '/services/data-analytics' },
];

const industries = [
  { name: 'Healthcare', desc: 'Patient management, scheduling, secure infrastructure and compliance-focused technology.' },
  { name: 'Retail', desc: 'Inventory systems, point-of-sale integration, customer analytics and e-commerce.' },
  { name: 'Construction', desc: 'Project management, asset tracking, site connectivity and cloud documentation.' },
  { name: 'Hospitality', desc: 'Booking systems, guest Wi-Fi, operational dashboards and payment processing.' },
  { name: 'Professional Services', desc: 'CRM systems, document management, time tracking and client portals.' },
  { name: 'Education', desc: 'Learning management, collaboration tools, network infrastructure and admin systems.' },
  { name: 'Churches', desc: 'Member management, event systems, streaming infrastructure and communication tools.' },
  { name: 'NGOs', desc: 'Donor management, project tracking, reporting systems and cost-effective technology.' },
];

const processSteps = [
  { num: '01', title: 'Consultation', desc: 'We begin by understanding your business, challenges and goals.' },
  { num: '02', title: 'Business Assessment', desc: 'A thorough evaluation of your current technology and operations.' },
  { num: '03', title: 'Strategy', desc: 'Developing a clear, practical technology roadmap aligned with your objectives.' },
  { num: '04', title: 'Solution Design', desc: 'Designing systems and infrastructure that fit your specific requirements.' },
  { num: '05', title: 'Implementation', desc: 'Professional deployment with minimal disruption to your operations.' },
  { num: '06', title: 'Training', desc: 'Ensuring your team is confident and proficient with new technology.' },
  { num: '07', title: 'Ongoing Support', desc: 'Continuous monitoring, maintenance and strategic guidance.' },
];

const expertise = [
  { title: 'Business Systems', desc: 'ERP, CRM and operational software that streamlines workflows.' },
  { title: 'Cloud Services', desc: 'Microsoft 365, cloud migration and scalable cloud infrastructure.' },
  { title: 'Networking', desc: 'Professional-grade network design, Wi-Fi and connectivity solutions.' },
  { title: 'Cybersecurity', desc: 'Security assessments, endpoint protection and compliance readiness.' },
  { title: 'Data Analytics', desc: 'Power BI dashboards, KPI tracking and business intelligence.' },
  { title: 'Automation', desc: 'Workflow automation that reduces manual work and improves accuracy.' },
];

const whyUs = [
  { title: 'Business-first consulting', desc: 'We understand your business before recommending technology.' },
  { title: 'Long-term partnerships', desc: 'We grow with you, providing continuous support and strategic guidance.' },
  { title: 'Professional implementation', desc: 'Every project follows a structured, documented methodology.' },
  { title: 'Modern technology', desc: 'We recommend proven, practical solutions that deliver real value.' },
  { title: 'Reliable support', desc: 'Responsive helpdesk and proactive monitoring for peace of mind.' },
  { title: 'Practical solutions', desc: 'No unnecessary complexity. Only technology that improves your operations.' },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,194,110,0.08)_0%,transparent_50%)]" />
        <div className="container-nws relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Technology Consulting • Managed IT • Business Solutions
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl lg:text-6xl mb-6 leading-[1.1]">
                Helping Zimbabwean Businesses Grow Through Intelligent Technology
              </h1>
              <p className="text-secondary-nws text-lg md:text-xl mb-8 max-w-xl">
                Next Web Solutions partners with businesses to plan, implement and support technology that improves operations, increases efficiency and enables sustainable growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Book a Consultation
                </Link>
                <Link to="/services" className="btn-secondary-nws">
                  Explore Our Services
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2 hidden lg:block">
              <NetworkDiagram className="w-full max-w-md mx-auto" />
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#00C26E] animate-pulse" />
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                About Next Web Solutions
              </div>
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Technology That Solves Business Problems
              </h2>
              <p className="text-secondary-nws text-lg mb-6">
                Technology is valuable only when it improves business outcomes. We don&apos;t sell technology for its own sake — we identify the right solutions that make your operations more efficient, your teams more productive and your business more competitive.
              </p>
              <p className="text-secondary-nws text-lg">
                Our approach begins with understanding how your business operates. Only then do we recommend practical technology solutions that deliver measurable results.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                <div className="space-y-6">
                  {[
                    { label: 'Business Understanding', status: 'complete' },
                    { label: 'Technology Assessment', status: 'complete' },
                    { label: 'Solution Design', status: 'active' },
                    { label: 'Implementation', status: 'pending' },
                    { label: 'Ongoing Support', status: 'pending' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        item.status === 'complete' ? 'bg-[#00C26E]/20 text-[#00C26E]' :
                        item.status === 'active' ? 'bg-[#00C26E] text-white' :
                        'bg-[#2B2B2B] text-[#7A7A7A]'
                      }`}>
                        {item.status === 'complete' ? <CheckCircle2 size={16} /> : <span className="text-xs font-medium">{i + 1}</span>}
                      </div>
                      <span className={`text-sm font-medium ${
                        item.status === 'pending' ? 'text-[#7A7A7A]' : 'text-[#F5F5F5]'
                      }`}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Business Challenges */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Common Challenges"
            heading="Technology Challenges Businesses Face"
            description="We help organisations overcome the technology obstacles that hold them back."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {challenges.map((c, i) => (
              <div key={i} className="card-nws group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center mb-4 group-hover:bg-[#00C26E]/20 transition-colors">
                  <ChallengeIcon type={c.icon} />
                </div>
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2">{c.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{c.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Services"
            heading="Technology Solutions Built Around Your Business"
            description="Comprehensive technology services designed to improve how your organisation operates."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {services.map((s, i) => (
              <Link key={i} to={s.href} className="card-nws group cursor-pointer block">
                <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center mb-4 group-hover:bg-[#00C26E]/20 transition-colors">
                  <ServiceIcon type={s.icon} />
                </div>
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2 group-hover:text-[#00C26E] transition-colors">
                  {s.title}
                </h3>
                <p className="text-[#7A7A7A] text-sm mb-4">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-[#00C26E] text-sm font-medium group-hover:gap-2 transition-all">
                  Learn More <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Industries */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Industries We Serve"
            heading="Supporting Businesses Across Zimbabwe"
            description="We bring technology expertise to organisations across a wide range of industries."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-4 gap-4" staggerDelay={0.06}>
            {industries.map((ind, i) => (
              <div key={i} className="card-nws p-6 group cursor-default">
                <h3 className="text-[#F5F5F5] font-semibold mb-2 group-hover:text-[#00C26E] transition-colors">
                  {ind.name}
                </h3>
                <p className="text-[#7A7A7A] text-sm">{ind.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Consulting Process */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Process"
            heading="Our Consulting Process"
            description="A structured approach that ensures every technology decision supports your business goals."
          />
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-[#2B2B2B] hidden md:block" />
              <div className="space-y-8">
                {processSteps.map((step, i) => (
                  <ScrollReveal key={i} delay={i * 0.08}>
                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-full bg-[#00C26E] flex items-center justify-center shrink-0 z-10">
                        <span className="text-white font-semibold text-sm">{step.num}</span>
                      </div>
                      <div className="pt-1">
                        <h3 className="text-[#F5F5F5] font-semibold text-lg mb-1">{step.title}</h3>
                        <p className="text-[#7A7A7A] text-sm">{step.desc}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Expertise */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Expertise"
            heading="Technology We Work With"
            description="We bring deep expertise across the technology stack that modern businesses rely on."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {expertise.map((exp, i) => (
              <div key={i} className="card-nws p-6">
                <h3 className="text-[#F5F5F5] font-semibold mb-2">{exp.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{exp.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Why Next Web Solutions */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Why Choose Us"
            heading="Why Businesses Choose Next Web Solutions"
            description="We differentiate ourselves through a business-first approach and long-term commitment to your success."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {whyUs.map((w, i) => (
              <div key={i} className="card-nws p-6">
                <h3 className="text-[#F5F5F5] font-semibold mb-2">{w.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{w.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 md:py-32">
        <div className="container-nws">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[28px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-16 text-center">
              <div className="absolute inset-0 green-glow opacity-20" />
              <div className="relative z-10">
                <h2 className="heading-nws text-3xl md:text-4xl max-w-2xl mx-auto mb-6">
                  Let&apos;s Build Technology Around Your Business
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  Every successful technology project begins with understanding your business. Schedule a consultation and take the first step toward better technology.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Book a Consultation
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

/* Icon Components */
function ChallengeIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactElement> = {
    clipboard: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect width="8" height="4" x="8" y="2" rx="1" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></svg>
    ),
    wifi: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M12 20h.01" /><path d="M2 8.82a15 15 0 0 1 20 0" /><path d="M5 12.859a10 10 0 0 1 14 0" /><path d="M8.5 16.429a5 5 0 0 1 7 0" /></svg>
    ),
    monitor: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" /></svg>
    ),
    shield: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>
    ),
    headset: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5zm0 0a9 9 0 1 1 18 0" /><path d="M21 11v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" /></svg>
    ),
    unlink: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="m18.84 12.25 1.52-1.52V8.91a4 4 0 0 0-1.17-2.83l-1.83-1.83a4 4 0 0 0-2.83-1.17h-.71" /><path d="m4.17 15.1 1.52-1.52" /><line x1="11.7" x2="14.6" y1="6.96" y2="4.05" /><line x1="3.25" x2="5.16" y1="14.49" y2="12.58" /><path d="m15.36 17.62 2.47-2.47" /><path d="M18.5 21.48a4 4 0 0 0 1.17-2.83v-1.52" /><path d="M3.25 14.49a4 4 0 0 0 1.17 2.83l1.83 1.83a4 4 0 0 0 2.83 1.17h2.47" /><path d="M2.51 21.48a4 4 0 0 1-1.17-2.83v-2.47" /></svg>
    ),
  };
  return icons[type] || null;
}

function ServiceIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactElement> = {
    compass: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" /></svg>
    ),
    workflow: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" /></svg>
    ),
    globe: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
    ),
    network: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" /><path d="M12 12V8" /></svg>
    ),
    barChart: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00C26E" strokeWidth="1.75"><path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" /></svg>
    ),
  };
  return icons[type] || icons.compass;
}
