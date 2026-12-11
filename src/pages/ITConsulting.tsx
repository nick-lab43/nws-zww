import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const offerings = [
  { title: 'Technology Strategy', desc: 'Develop a comprehensive technology roadmap aligned with your business goals and budget.' },
  { title: 'Digital Transformation', desc: 'Guide your organisation through digital transformation with practical, phased approaches.' },
  { title: 'IT Assessments', desc: 'Evaluate your current technology infrastructure, processes and identify improvement opportunities.' },
  { title: 'Vendor Selection', desc: 'Independent evaluation and recommendation of technology vendors and solutions.' },
  { title: 'Process Optimisation', desc: 'Analyse and improve business processes through technology enablement.' },
  { title: 'Project Management', desc: 'Professional oversight of technology projects ensuring on-time, on-budget delivery.' },
];

const deliverables = [
  'Comprehensive technology assessment report',
  'Prioritised improvement roadmap',
  'Vendor comparison and recommendations',
  'ROI analysis for proposed solutions',
  'Implementation plan with timelines',
  'Risk assessment and mitigation strategies',
];

export default function ITConsulting() {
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
                IT Consulting
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Strategic Technology Consulting for Business Growth
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Make smarter technology decisions with expert guidance. We help you navigate complex IT landscapes, optimise investments and build technology strategies that deliver measurable business value.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Schedule a Consultation
                </Link>
                <a href="#offerings" className="btn-secondary-nws">
                  Explore Offerings
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section id="offerings" className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Expertise"
            heading="Consulting Services We Offer"
            description="Specialised consulting services to address your most pressing technology challenges."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {offerings.map((o, i) => (
              <div key={i} className="card-nws p-6">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2">{o.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{o.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Approach */}
      <section className="section-spacing">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Our Approach
              </div>
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Data-Driven Recommendations, Practical Solutions
              </h2>
              <p className="text-secondary-nws text-lg mb-6">
                Our consulting methodology combines deep technical expertise with business acumen. We don&apos;t just recommend technology — we ensure every suggestion supports your strategic objectives and delivers measurable ROI.
              </p>
              <p className="text-secondary-nws text-lg mb-8">
                Every engagement begins with a thorough discovery phase, followed by analysis, recommendation and implementation support. We work alongside your team to ensure knowledge transfer and sustainable outcomes.
              </p>
              <Link to="/contact" className="btn-primary-nws">
                Start Your Consultation
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-6">What You Receive</h3>
                <div className="space-y-4">
                  {deliverables.map((d, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#00C26E] shrink-0 mt-0.5" />
                      <span className="text-[#B5B5B5] text-sm">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Industries"
            heading="Consulting Across Industries"
            description="We bring sector-specific knowledge to every engagement."
          />
          <StaggerReveal className="grid md:grid-cols-3 lg:grid-cols-4 gap-4" staggerDelay={0.06}>
            {['Healthcare', 'Retail', 'Construction', 'Education', 'Professional Services', 'Property', 'Hospitality', 'NGOs'].map((ind, i) => (
              <div key={i} className="card-nws p-4 text-center">
                <span className="text-[#B5B5B5] text-sm font-medium">{ind}</span>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="container-nws">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[28px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-16 text-center">
              <div className="absolute inset-0 green-glow opacity-20" />
              <div className="relative z-10">
                <h2 className="heading-nws text-3xl md:text-4xl max-w-2xl mx-auto mb-6">
                  Ready to Make Better Technology Decisions?
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  Schedule a consultation with our experts and discover how strategic technology consulting can transform your business.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Book a Consultation <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
