import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { ArchitectureDiagram } from '@/components/shared/HeroVisuals';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const values = [
  { title: 'Integrity', desc: 'We always recommend what genuinely benefits your business, even when it means less revenue for us.' },
  { title: 'Professionalism', desc: 'Every interaction is conducted with the highest standards of professionalism and respect.' },
  { title: 'Reliability', desc: 'We do what we say we will do. Our clients trust us to deliver on our commitments.' },
  { title: 'Innovation', desc: 'We stay ahead of technology trends to bring you solutions that create competitive advantage.' },
  { title: 'Partnership', desc: 'We view every client relationship as a long-term partnership invested in mutual success.' },
  { title: 'Excellence', desc: 'We maintain the highest quality standards in every aspect of our work.' },
];

const approach = [
  { num: '01', title: 'Listen', desc: 'We begin by understanding your business, challenges and goals before proposing any solution.' },
  { num: '02', title: 'Analyse', desc: 'We conduct a thorough assessment of your current technology landscape and operational requirements.' },
  { num: '03', title: 'Recommend', desc: 'We present clear, practical recommendations with detailed business cases and implementation roadmaps.' },
  { num: '04', title: 'Implement', desc: 'We deploy solutions with minimal disruption, following industry best practices and quality standards.' },
  { num: '05', title: 'Support', desc: 'We provide ongoing support, monitoring and optimisation to ensure continued value delivery.' },
];

const expertise = [
  'Business Systems & ERP',
  'Cloud Services & Migration',
  'Network Infrastructure',
  'Cybersecurity',
  'Data Analytics & BI',
  'Automation & AI',
  'Microsoft 365 Ecosystem',
  'Web Platforms',
];

export default function About() {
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
                About Next Web Solutions
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Your Long-Term Technology Partner
              </h1>
              <p className="text-secondary-nws text-lg mb-6">
                Next Web Solutions is a Zimbabwe-based technology consulting firm dedicated to helping businesses leverage technology for growth, efficiency and competitive advantage.
              </p>
              <p className="text-secondary-nws text-lg mb-8">
                We believe that technology should serve business objectives — not the other way around. Our approach is rooted in understanding your operations first, then designing solutions that fit your unique requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Work With Us
                </Link>
                <Link to="/services" className="btn-secondary-nws">
                  Explore Services
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="hidden lg:block">
              <ArchitectureDiagram className="w-full max-w-lg mx-auto" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <h2 className="heading-nws text-3xl md:text-4xl mb-4">Who We Are</h2>
                  <p className="text-secondary-nws text-lg">
                    Founded with a vision to transform how Zimbabwean businesses approach technology, Next Web Solutions has grown into a trusted technology partner for organisations across multiple industries.
                  </p>
                </div>
                <div>
                  <h3 className="text-[#F5F5F5] font-semibold text-lg mb-3">Our Mission</h3>
                  <p className="text-[#B5B5B5]">
                    To empower Zimbabwean businesses with technology solutions that drive efficiency, enable growth and create lasting competitive advantage.
                  </p>
                </div>
                <div>
                  <h3 className="text-[#F5F5F5] font-semibold text-lg mb-3">Our Vision</h3>
                  <p className="text-[#B5B5B5]">
                    To be the leading technology consulting firm in Zimbabwe, recognised for our expertise, integrity and commitment to client success.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-6">Why Businesses Trust Us</h3>
                <div className="space-y-4">
                  {[
                    'Deep local market understanding',
                    'Proven track record across industries',
                    'Certified technical expertise',
                    'Responsive, personalised service',
                    'Long-term partnership approach',
                    'Continuous innovation and learning',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#00C26E] shrink-0 mt-0.5" />
                      <span className="text-[#B5B5B5] text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Values"
            heading="What We Stand For"
            description="Our values guide every decision we make and every relationship we build."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {values.map((v, i) => (
              <div key={i} className="card-nws p-6">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{v.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Approach */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Approach"
            heading="How We Work"
            description="Our methodology ensures that every technology decision aligns with your business objectives."
          />
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {approach.map((step, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <div className="flex gap-6 items-start bg-[#1E1E1E] rounded-2xl border border-[#2B2B2B] p-6">
                    <div className="w-12 h-12 rounded-full bg-[#00C26E] flex items-center justify-center shrink-0">
                      <span className="text-white font-semibold text-sm">{step.num}</span>
                    </div>
                    <div>
                      <h3 className="text-[#F5F5F5] font-semibold text-lg mb-1">{step.title}</h3>
                      <p className="text-[#7A7A7A] text-sm">{step.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-spacing">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Our Expertise
              </div>
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Deep Expertise Across the Technology Stack
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Our team brings together expertise across all major technology domains relevant to modern businesses. We maintain current certifications and continuously invest in professional development to ensure our clients receive the best possible guidance.
              </p>
              <Link to="/services" className="btn-primary-nws">
                View Our Services
              </Link>
            </ScrollReveal>
            <StaggerReveal className="grid grid-cols-2 gap-4" staggerDelay={0.06}>
              {expertise.map((exp, i) => (
                <div key={i} className="card-nws p-4 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00C26E] shrink-0" />
                  <span className="text-[#B5B5B5] text-sm font-medium">{exp}</span>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-[#111111]">
        <div className="container-nws">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Let&apos;s Build Something Great Together
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Ready to transform your technology? Get in touch to discuss how we can help your business achieve its goals.
              </p>
              <Link to="/contact" className="btn-primary-nws inline-flex">
                Start a Conversation
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
