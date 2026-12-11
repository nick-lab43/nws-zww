import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { EcosystemDiagram } from '@/components/shared/HeroVisuals';
import { ArrowRight } from 'lucide-react';

const industries = [
  {
    name: 'Healthcare',
    desc: 'Technology solutions for clinics, hospitals and healthcare providers — from patient management systems to secure infrastructure and compliance.',
    challenges: ['Patient data management', 'Regulatory compliance', 'System integration', 'Data security'],
    icon: 'heart-pulse',
  },
  {
    name: 'Retail',
    desc: 'From point-of-sale systems to inventory management and e-commerce platforms, we help retailers operate more efficiently.',
    challenges: ['Inventory tracking', 'Multi-channel sales', 'Customer analytics', 'Payment processing'],
    icon: 'shopping-cart',
  },
  {
    name: 'Construction',
    desc: 'Project management tools, site connectivity solutions and document management systems for construction companies.',
    challenges: ['Project coordination', 'Document control', 'Site connectivity', 'Resource management'],
    icon: 'hard-hat',
  },
  {
    name: 'Education',
    desc: 'Technology solutions for schools, colleges and training institutions — from learning management to administrative systems.',
    challenges: ['Student information systems', 'E-learning platforms', 'Administrative efficiency', 'IT infrastructure'],
    icon: 'graduation-cap',
  },
  {
    name: 'Professional Services',
    desc: 'Practice management, client relationship tools and productivity solutions for law firms, consultancies and agencies.',
    challenges: ['Client management', 'Time tracking', 'Document security', 'Remote collaboration'],
    icon: 'briefcase',
  },
  {
    name: 'Property',
    desc: 'Property management systems, tenant portals and facility management technology for real estate companies.',
    challenges: ['Tenant management', 'Maintenance tracking', 'Financial reporting', 'Communication'],
    icon: 'building',
  },
  {
    name: 'Hospitality',
    desc: 'Reservation systems, guest management platforms and operational tools for hotels, restaurants and tourism businesses.',
    challenges: ['Reservation management', 'Guest experience', 'Kitchen operations', 'Online bookings'],
    icon: 'utensils',
  },
  {
    name: 'NGOs',
    desc: 'Cost-effective technology solutions for non-profits — from donor management to program tracking and reporting.',
    challenges: ['Donor management', 'Program tracking', 'Reporting & compliance', 'Budget constraints'],
    icon: 'hand-heart',
  },
];

export default function Industries() {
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
                Industries We Serve
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Technology Solutions Tailored to Your Industry
              </h1>
              <p className="text-secondary-nws text-lg mb-8">
                Every industry has unique technology challenges. We bring deep sector knowledge combined with technical expertise to deliver solutions that address your specific operational requirements.
              </p>
              <Link to="/contact" className="btn-primary-nws">
                Discuss Your Industry Needs
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="hidden lg:block">
              <EcosystemDiagram className="w-full max-w-lg mx-auto" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Sectors"
            heading="Industries We Work With"
            description="Specialised technology solutions across diverse sectors."
          />
          <div className="space-y-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={i}>
                <div className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-6 md:p-8 hover:border-[#00C26E]/20 transition-colors duration-300">
                  <div className="grid lg:grid-cols-5 gap-6 items-start">
                    <div className="lg:col-span-3">
                      <h3 className="text-[#F5F5F5] font-semibold text-xl mb-3">{ind.name}</h3>
                      <p className="text-[#B5B5B5] mb-4">{ind.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {ind.challenges.map((c, j) => (
                          <span key={j} className="px-3 py-1 rounded-full bg-[#2B2B2B] text-[#7A7A7A] text-xs">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-2 flex items-center justify-end">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-[#00C26E] text-sm font-medium hover:gap-3 transition-all duration-180"
                      >
                        Discuss {ind.name} Solutions <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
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
                  Don&apos;t See Your Industry?
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  We work with organisations across all sectors. Get in touch to discuss how we can help your specific industry.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Get in Touch <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
