import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const services = [
  { title: 'Network Design & Setup', desc: 'Design and implement reliable, high-performance networks tailored to your office layout and usage patterns.' },
  { title: 'Server Infrastructure', desc: 'On-premise or hybrid server solutions that provide the compute power your business needs.' },
  { title: 'Cloud Migration', desc: 'Seamless migration of your infrastructure to the cloud with minimal disruption.' },
  { title: 'Wi-Fi Deployment', desc: 'Enterprise-grade wireless networks with comprehensive coverage and security.' },
  { title: 'Hardware Procurement', desc: 'Expert guidance on selecting and procuring the right hardware at the best value.' },
  { title: 'Infrastructure Audits', desc: 'Thorough assessments of your current infrastructure with optimisation recommendations.' },
];

const benefits = [
  'Improved network reliability',
  'Enhanced security posture',
  'Better performance and speed',
  'Reduced downtime',
  'Scalable architecture',
  'Professional documentation',
  'Ongoing support available',
  'Future-proof design',
];

export default function OfficeInfrastructure() {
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
                Office Infrastructure
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Reliable Infrastructure for Modern Workplaces
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Your office infrastructure is the backbone of your operations. We design, implement and maintain robust, secure and scalable technology infrastructure that keeps your team productive and your data protected.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Plan Your Infrastructure
                </Link>
                <a href="#services" className="btn-secondary-nws">
                  Our Services
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="What We Deliver"
            heading="Infrastructure Services"
            description="Complete infrastructure solutions from design to deployment and ongoing management."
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

      {/* Benefits */}
      <section className="section-spacing">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Why Invest
              </div>
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Infrastructure That Supports Your Growth
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Well-designed infrastructure reduces downtime, improves security and creates a foundation for growth. We design with the future in mind, ensuring your technology can scale as your business expands.
              </p>
              <Link to="/contact" className="btn-primary-nws">
                Get an Assessment
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-6">Benefits of Proper Infrastructure</h3>
                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-[#00C26E] shrink-0 mt-0.5" />
                      <span className="text-[#B5B5B5] text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#111111]">
        <div className="container-nws">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Is Your Infrastructure Holding You Back?
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Let&apos;s assess your current setup and design an infrastructure that supports your business goals.
              </p>
              <Link to="/contact" className="btn-primary-nws inline-flex">
                Book an Infrastructure Review <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
