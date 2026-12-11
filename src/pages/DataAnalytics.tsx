import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { ArrowRight } from 'lucide-react';

const services = [
  { title: 'Power BI Dashboards', desc: 'Interactive, visually compelling dashboards that make your data easy to understand and act upon.' },
  { title: 'Data Integration', desc: 'Connect data from multiple sources into a unified view for comprehensive analysis.' },
  { title: 'KPI Tracking', desc: 'Define and monitor the metrics that matter most to your business success.' },
  { title: 'Predictive Analytics', desc: 'Use historical data and machine learning to forecast trends and outcomes.' },
  { title: 'Reporting Automation', desc: 'Automate routine reporting to save time and ensure consistency.' },
  { title: 'Data Strategy', desc: 'Develop a comprehensive approach to collecting, managing and leveraging your data assets.' },
];

const process = [
  { step: '01', title: 'Data Assessment', desc: 'Evaluate your current data sources, quality and infrastructure.' },
  { step: '02', title: 'Strategy', desc: 'Define KPIs, reporting requirements and analytics objectives.' },
  { step: '03', title: 'Integration', desc: 'Connect and consolidate data from all relevant sources.' },
  { step: '04', title: 'Dashboard Design', desc: 'Create intuitive visualisations tailored to different stakeholder needs.' },
  { step: '05', title: 'Deployment', desc: 'Launch dashboards with training and documentation.' },
  { step: '06', title: 'Optimisation', desc: 'Refine and enhance based on user feedback and evolving needs.' },
];

export default function DataAnalytics() {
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
                Data & Analytics
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Turn Your Data Into Business Intelligence
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Data is one of your most valuable assets — but only if you can extract insights from it. We help organisations build powerful analytics capabilities with dashboards, reporting and data strategies that drive better decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary-nws">
                  Explore Analytics Solutions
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
            eyebrow="Capabilities"
            heading="Analytics Services We Provide"
            description="End-to-end data and analytics solutions for organisations of all sizes."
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

      {/* Process */}
      <section className="section-spacing">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Our Process"
            heading="How We Deliver Analytics Solutions"
            description="A structured approach to building your analytics capabilities."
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
                  Ready to Unlock the Power of Your Data?
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  Let&apos;s discuss how business intelligence and analytics can transform your decision-making and drive growth.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Start Your Analytics Journey <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
