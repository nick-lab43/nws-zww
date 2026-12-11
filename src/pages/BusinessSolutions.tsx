import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { ArrowRight } from 'lucide-react';

const solutions = [
  { title: 'Custom Business Applications', desc: 'Tailored software built specifically for your operational workflows and requirements.' },
  { title: 'Workflow Automation', desc: 'Automate repetitive tasks and streamline processes to improve efficiency and reduce errors.' },
  { title: 'System Integration', desc: 'Connect disparate systems to enable seamless data flow and eliminate information silos.' },
  { title: 'Business Process Analysis', desc: 'Thorough analysis of your processes to identify optimisation opportunities.' },
  { title: 'Legacy Modernisation', desc: 'Upgrade outdated systems to modern, scalable platforms without disrupting operations.' },
  { title: 'API Development', desc: 'Build robust APIs to enable integrations and extend system capabilities.' },
];

const process = [
  { step: '01', title: 'Requirements Gathering', desc: 'Deep dive into your business processes, challenges and objectives.' },
  { step: '02', title: 'Solution Design', desc: 'Architecture and UX design tailored to your specific needs.' },
  { step: '03', title: 'Development', desc: 'Agile development with regular demos and feedback cycles.' },
  { step: '04', title: 'Testing & QA', desc: 'Rigorous testing to ensure reliability, security and performance.' },
  { step: '05', title: 'Deployment', desc: 'Smooth rollout with training and documentation provided.' },
  { step: '06', title: 'Support & Evolution', desc: 'Ongoing maintenance and iterative improvements based on usage.' },
];

export default function BusinessSolutions() {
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
                Business Solutions
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Custom Software Solutions for Your Business
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Off-the-shelf software doesn&apos;t always fit. We design and build custom business applications that align perfectly with your workflows, integrate with your existing systems and scale as you grow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Discuss Your Project
                </Link>
                <a href="#solutions" className="btn-secondary-nws">
                  Explore Solutions
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Capabilities"
            heading="Business Solutions We Deliver"
            description="From concept to deployment, we build software that transforms how you work."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {solutions.map((s, i) => (
              <div key={i} className="card-nws p-6">
                <h3 className="text-[#F5F5F5] font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-[#7A7A7A] text-sm">{s.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Process */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Process"
            heading="How We Build Solutions"
            description="A proven development methodology that ensures quality and alignment with your goals."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-[#00C26E] flex items-center justify-center shrink-0">
                    <span className="text-white font-semibold text-sm">{p.step}</span>
                  </div>
                  <div>
                    <h3 className="text-[#F5F5F5] font-semibold mb-1">{p.title}</h3>
                    <p className="text-[#7A7A7A] text-sm">{p.desc}</p>
                  </div>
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
            <div className="relative overflow-hidden rounded-[28px] bg-[#1E1E1E] border border-[#2B2B2B] p-8 md:p-16 text-center">
              <div className="absolute inset-0 green-glow opacity-20" />
              <div className="relative z-10">
                <h2 className="heading-nws text-3xl md:text-4xl max-w-2xl mx-auto mb-6">
                  Have a Business Challenge to Solve?
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  Let&apos;s discuss how a custom software solution can transform your operations and give you a competitive edge.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Start a Project <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
