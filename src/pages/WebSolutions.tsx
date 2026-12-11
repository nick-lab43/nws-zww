import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const services = [
  { title: 'Corporate Websites', desc: 'Professional websites that establish credibility and effectively communicate your brand message.' },
  { title: 'Web Applications', desc: 'Custom web apps that streamline operations and provide powerful functionality to your users.' },
  { title: 'E-commerce', desc: 'Online stores that drive sales with seamless user experiences and secure payment processing.' },
  { title: 'Landing Pages', desc: 'High-converting landing pages designed for specific campaigns and lead generation.' },
  { title: 'Web Portals', desc: 'Secure portals for customers, employees or partners to access information and services.' },
  { title: 'Website Maintenance', desc: 'Ongoing updates, security patches and performance optimisation for your web presence.' },
];

const features = [
  'Responsive design for all devices',
  'SEO-friendly architecture',
  'Fast loading speeds',
  'Secure hosting setup',
  'Content management systems',
  'Analytics integration',
  'Accessibility compliance',
  'Ongoing support & maintenance',
];

export default function WebSolutions() {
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
                Web Solutions
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Web Solutions That Drive Business Results
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Your website is often the first impression customers have of your business. We create fast, secure and user-friendly web solutions that establish credibility, engage visitors and drive conversions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Start Your Project
                </Link>
                <a href="#services" className="btn-secondary-nws">
                  Explore Services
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
            eyebrow="What We Build"
            heading="Web Development Services"
            description="Full-service web development from strategy to launch and beyond."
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

      {/* Features */}
      <section className="section-spacing">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Quality Standards
              </div>
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Built to Perform, Designed to Convert
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Every website we build follows modern best practices for performance, security and user experience. We don&apos;t just create beautiful designs — we engineer digital experiences that deliver measurable business results.
              </p>
              <Link to="/contact" className="btn-primary-nws">
                Discuss Your Website
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-6">Every Website Includes</h3>
                <div className="grid grid-cols-2 gap-4">
                  {features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-[#00C26E] shrink-0 mt-0.5" />
                      <span className="text-[#B5B5B5] text-sm">{f}</span>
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
                Ready for a Website That Works Harder?
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Let&apos;s create a web presence that establishes credibility, engages your audience and drives business growth.
              </p>
              <Link to="/contact" className="btn-primary-nws inline-flex">
                Start Your Web Project <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
