import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const services = [
  { title: 'MVP Development', desc: 'Build a minimum viable product quickly to validate your idea and attract early adopters.' },
  { title: 'Tech Stack Selection', desc: 'Choose the right technologies that balance speed, cost and scalability for your startup.' },
  { title: 'Cloud Infrastructure Setup', desc: 'Design and deploy scalable cloud infrastructure on AWS, Azure or Google Cloud.' },
  { title: 'Product Strategy', desc: 'Define your product roadmap, feature priorities and go-to-market technology plan.' },
  { title: 'Architecture Design', desc: 'Build scalable, cost-effective system architectures that grow with your user base.' },
  { title: 'Growth Engineering', desc: 'Implement analytics, optimisation tools and infrastructure to support rapid growth.' },
];

const benefits = [
  'Faster time to market',
  'Lower development costs',
  'Scalable architecture from day one',
  'Access to enterprise-grade tools',
  'Mentorship and strategic guidance',
  'Ongoing technical partnership',
];

const stages = [
  { title: 'Ideation', desc: 'Validate your concept and define core features.' },
  { title: 'MVP', desc: 'Build quickly, launch fast, learn from real users.' },
  { title: 'Product-Market Fit', desc: 'Iterate based on feedback, refine and optimise.' },
  { title: 'Scale', desc: 'Engineer for growth with robust infrastructure.' },
];

export default function StartupServices() {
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
                Startup Services
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Technology Partnership for Startups
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Launching a startup is hard enough without technology worries. We provide end-to-end technical support — from validating your idea to building your MVP and scaling your product — at startup-friendly terms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Let&apos;s Build Together
                </Link>
                <a href="#stages" className="btn-secondary-nws">
                  See How We Help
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
            eyebrow="What We Offer"
            heading="Services for Startups"
            description="Technical expertise and strategic guidance tailored for early-stage companies."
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

      {/* Stages */}
      <section id="stages" className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Growth Journey"
            heading="We Support Every Stage"
            description="From concept to scale, we&apos;re with you at every step of your startup journey."
          />
          <div className="grid md:grid-cols-4 gap-6">
            {stages.map((stage, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#00C26E] flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{i + 1}</span>
                  </div>
                  <h3 className="text-[#F5F5F5] font-semibold mb-2">{stage.title}</h3>
                  <p className="text-[#7A7A7A] text-sm">{stage.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="eyebrow-nws">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                Why Us
              </div>
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                A Technical Partner That Understands Startups
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                We&apos;ve worked with startups at every stage. We know the constraints, the urgency and the need to balance speed with quality. Our startup-friendly approach gives you enterprise-level expertise without enterprise-level overhead.
              </p>
              <Link to="/contact" className="btn-primary-nws">
                Get in Touch
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-6">What You Get</h3>
                <div className="space-y-4">
                  {benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#00C26E] shrink-0 mt-0.5" />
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
      <section className="py-24 md:py-32">
        <div className="container-nws">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[28px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-16 text-center">
              <div className="absolute inset-0 green-glow opacity-20" />
              <div className="relative z-10">
                <h2 className="heading-nws text-3xl md:text-4xl max-w-2xl mx-auto mb-6">
                  Building Something Great? Let&apos;s Talk.
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  Share your vision with us and let&apos;s explore how we can help bring it to life — on time and on budget.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Book a Free Consultation <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
