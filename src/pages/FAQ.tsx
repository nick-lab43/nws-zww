import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { ChevronDown, ArrowRight } from 'lucide-react';

const faqs = [
  {
    category: 'General',
    questions: [
      { q: 'What services does Next Web Solutions offer?', a: 'We offer comprehensive technology services including IT consulting, managed IT services, custom business solutions, web development, office infrastructure design, and data analytics services.' },
      { q: 'Where are you located?', a: 'We work with organisations in Zimbabwe. Contact us to discuss your location and requirements.' },
      { q: 'Do you work with small businesses?', a: 'Absolutely. We work with businesses of all sizes, from startups to established enterprises, and tailor our solutions to match your scale and budget.' },
    ],
  },
  {
    category: 'IT Consulting',
    questions: [
      { q: 'What does your IT consulting process involve?', a: 'Our consulting process begins with understanding your business objectives, followed by a thorough assessment of your current technology, recommendations for improvement, and a roadmap for implementation.' },
      { q: 'How long does a typical consulting engagement last?', a: 'The duration varies based on scope. A technology assessment typically takes 2-3 weeks, while a full digital transformation roadmap may take 4-6 weeks.' },
    ],
  },
  {
    category: 'Managed IT',
    questions: [
      { q: 'What is included in your managed IT services?', a: 'Managed IT support can cover monitoring, maintenance, user support, security and backup coordination. The exact scope is agreed before an engagement begins.' },
      { q: 'How quickly do you respond to issues?', a: 'Response arrangements depend on the agreed support scope and service level. We confirm these details during the proposal stage.' },
      { q: 'Can you support our existing infrastructure?', a: 'Yes, we can work with your existing technology stack and gradually recommend improvements where beneficial.' },
    ],
  },
  {
    category: 'Business Solutions',
    questions: [
      { q: 'Do you build custom software?', a: 'Yes, we specialise in developing custom business applications tailored to your specific workflows and requirements.' },
      { q: 'What technologies do you use?', a: 'We use modern, proven technologies including React, Node.js, Python, .NET, and cloud platforms like AWS and Azure, selecting the best stack for each project.' },
      { q: 'How long does custom development take?', a: 'Timeline depends on complexity. A simple application might take 4-8 weeks, while enterprise solutions can take 3-6 months or more.' },
    ],
  },
  {
    category: 'Web Solutions',
    questions: [
      { q: 'Do you offer website maintenance?', a: 'Yes, we provide ongoing maintenance packages that include security updates, content updates, performance monitoring and technical support.' },
      { q: 'Can you redesign our existing website?', a: 'Absolutely. We can modernise your existing website with improved design, performance, and functionality.' },
    ],
  },
  {
    category: 'Pricing',
    questions: [
      { q: 'How do you price your services?', a: 'Pricing depends on the scope and complexity of the engagement. We offer project-based pricing for defined deliverables and retainer models for ongoing services.' },
      { q: 'Do you offer free consultations?', a: 'Contact us with an outline of your requirements. We will confirm the appropriate next step and any consultation arrangements.' },
    ],
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,194,110,0.06)_0%,transparent_50%)]" />
        <div className="container-nws relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <div className="eyebrow-nws justify-center">
                <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
                FAQ
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-secondary-nws text-lg">
                Find answers to common questions about our services and how we work.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws max-w-4xl">
          <div className="space-y-12">
            {faqs.map((section, si) => (
              <div key={si}>
                <h2 className="text-[#F5F5F5] font-semibold text-xl mb-6">{section.category}</h2>
                <div className="space-y-3">
                  {section.questions.map((faq, fi) => {
                    const key = `${si}-${fi}`;
                    const isOpen = openIndex === key;
                    return (
                      <div
                        key={fi}
                        className="bg-[#1E1E1E] rounded-xl border border-[#2B2B2B] overflow-hidden"
                      >
                        <button
                          id={`faq-trigger-${key}`}
                          onClick={() => toggle(key)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${key}`}
                          className="w-full flex items-center justify-between p-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00C26E] focus-visible:outline-offset-[-3px]"
                        >
                          <span className="text-[#F5F5F5] font-medium pr-4">{faq.q}</span>
                          <ChevronDown
                            size={18}
                            className={`text-[#7A7A7A] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <div
                          id={`faq-panel-${key}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${key}`}
                          hidden={!isOpen}
                          className={`overflow-hidden transition-all duration-250 ${
                            isOpen ? 'max-h-96' : 'max-h-0'
                          }`}
                        >
                          <div className="px-5 pb-5">
                            <p className="text-[#B5B5B5] text-sm leading-relaxed">{faq.a}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-24 md:py-32">
        <div className="container-nws">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[28px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-16 text-center">
              <div className="absolute inset-0 green-glow opacity-20" />
              <div className="relative z-10">
                <h2 className="heading-nws text-3xl md:text-4xl max-w-2xl mx-auto mb-6">
                  Still Have Questions?
                </h2>
                <p className="text-secondary-nws max-w-xl mx-auto mb-8">
                  Our team is happy to answer any questions you have. Get in touch and we&apos;ll get back to you promptly.
                </p>
                <Link to="/contact" className="btn-primary-nws inline-flex">
                  Contact Us <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
