import { Link } from 'react-router-dom';
import SectionHeader from '@/components/shared/SectionHeader';
import { ScrollReveal, StaggerReveal } from '@/components/shared/ScrollReveal';
import { ArrowRight, Clock, Calendar } from 'lucide-react';

const featured = {
  title: 'Why Zimbabwean Businesses Need Strategic Technology Planning in 2025',
  excerpt: 'As the digital landscape evolves, businesses that take a strategic approach to technology are pulling ahead. Here&apos;s why planning matters more than ever.',
  category: 'Technology Strategy',
  date: 'Dec 15, 2024',
  readTime: '8 min read',
};

const articles = [
  {
    title: 'The Real Cost of IT Downtime for Small Businesses',
    excerpt: 'Understanding the hidden costs of technology failures and how to prevent them.',
    category: 'Managed IT',
    date: 'Nov 28, 2024',
    readTime: '5 min read',
  },
  {
    title: 'Custom Software vs Off-the-Shelf: Making the Right Choice',
    excerpt: 'When does it make sense to build custom, and when should you buy existing solutions?',
    category: 'Business Solutions',
    date: 'Nov 15, 2024',
    readTime: '6 min read',
  },
  {
    title: 'Data Analytics for SMEs: Getting Started with Power BI',
    excerpt: 'A practical guide to implementing business intelligence in your organisation.',
    category: 'Data Analytics',
    date: 'Oct 30, 2024',
    readTime: '7 min read',
  },
  {
    title: 'Cybersecurity Essentials Every Business Should Implement',
    excerpt: 'Fundamental security measures that protect your business without breaking the bank.',
    category: 'Security',
    date: 'Oct 12, 2024',
    readTime: '5 min read',
  },
  {
    title: 'Cloud Migration: A Practical Roadmap for Zimbabwean Businesses',
    excerpt: 'Step-by-step guidance for moving your operations to the cloud.',
    category: 'Cloud',
    date: 'Sep 28, 2024',
    readTime: '8 min read',
  },
  {
    title: 'Building a Website That Actually Generates Leads',
    excerpt: 'Web design principles that turn visitors into customers.',
    category: 'Web Solutions',
    date: 'Sep 10, 2024',
    readTime: '6 min read',
  },
];

const categories = [
  'Technology Strategy',
  'Managed IT',
  'Business Solutions',
  'Data Analytics',
  'Cloud Computing',
  'Cybersecurity',
  'Web Development',
  'Industry Insights',
];

export default function Insights() {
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
                Insights
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Technology Insights for Business Leaders
              </h1>
              <p className="text-secondary-nws text-lg">
                Practical articles, guides and perspectives on using technology to drive business growth.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Article */}
      <section className="pb-16">
        <div className="container-nws">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-[20px] bg-[#111111] border border-[#2B2B2B] p-8 md:p-12">
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[#00C26E]/10 text-[#00C26E] text-xs font-medium">
                  Featured
                </span>
              </div>
              <div className="max-w-2xl mt-8">
                <span className="text-[#00C26E] text-sm font-medium">{featured.category}</span>
                <h2 className="heading-nws text-2xl md:text-3xl mt-2 mb-4">{featured.title}</h2>
                <p className="text-[#B5B5B5] mb-6">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-[#7A7A7A] text-sm">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {featured.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {featured.readTime}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-16">
        <div className="container-nws">
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 rounded-full bg-[#00C26E] text-white text-sm font-medium">
              All
            </button>
            {categories.map((cat, i) => (
              <button
                key={i}
                className="px-4 py-2 rounded-full bg-[#1E1E1E] border border-[#2B2B2B] text-[#B5B5B5] text-sm hover:border-[#00C26E]/30 transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <SectionHeader
            eyebrow="Latest Articles"
            heading="Recent Insights"
            description="Explore our latest thinking on technology and business."
          />
          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {articles.map((article, i) => (
              <div key={i} className="card-nws p-6 group cursor-pointer">
                <span className="text-[#00C26E] text-xs font-medium">{article.category}</span>
                <h3 className="text-[#F5F5F5] font-semibold text-lg mt-2 mb-3 group-hover:text-[#00C26E] transition-colors">
                  {article.title}
                </h3>
                <p className="text-[#7A7A7A] text-sm mb-4">{article.excerpt}</p>
                <div className="flex items-center gap-4 text-[#7A7A7A] text-xs">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {article.readTime}</span>
                </div>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="container-nws">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="heading-nws text-3xl md:text-4xl mb-6">
                Want Technology Advice for Your Business?
              </h2>
              <p className="text-secondary-nws text-lg mb-8">
                Our consultants are ready to help you navigate your technology challenges.
              </p>
              <Link to="/contact" className="btn-primary-nws inline-flex">
                Book a Consultation <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
