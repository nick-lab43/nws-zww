import { useState } from 'react';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [statusMessage, setStatusMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${formData.name}`);
    const body = encodeURIComponent([
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company || 'Not provided'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `Service: ${formData.service || 'Not specified'}`,
      '',
      'Message:',
      formData.message || 'No message provided',
    ].join('\\n'));

    // No receiving API is configured. Open the visitor's email client instead
    // of displaying a false successful-submission confirmation.
    window.location.href = `mailto:info@nextwebsolutions.co.zw?subject=${subject}&body=${body}`;
    setStatusMessage('Your email application should open with this enquiry prepared. If it does not, email info@nextwebsolutions.co.zw directly.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
                Contact Us
              </div>
              <h1 className="heading-nws text-4xl md:text-5xl mb-6">
                Let&apos;s Discuss Your Technology Needs
              </h1>
              <p className="text-secondary-nws text-lg">
                Whether you have a specific project in mind or just want to explore possibilities, we&apos;d love to hear from you.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-spacing bg-[#111111]">
        <div className="container-nws">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-[#F5F5F5] font-semibold text-2xl mb-8">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center shrink-0">
                      <Mail size={20} className="text-[#00C26E]" />
                    </div>
                    <div>
                      <h3 className="text-[#F5F5F5] font-medium mb-1">Email</h3>
                      <p className="text-[#B5B5B5] text-sm">info@nextwebsolutions.co.zw</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-[#00C26E]" />
                    </div>
                    <div>
                      <h3 className="text-[#F5F5F5] font-medium mb-1">Phone</h3>
                      <p className="text-[#B5B5B5] text-sm">+263 77 XXX XXXX</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center shrink-0">
                      <MapPin size={20} className="text-[#00C26E]" />
                    </div>
                    <div>
                      <h3 className="text-[#F5F5F5] font-medium mb-1">Location</h3>
                      <p className="text-[#B5B5B5] text-sm">Harare, Zimbabwe</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00C26E]/10 flex items-center justify-center shrink-0">
                      <Clock size={20} className="text-[#00C26E]" />
                    </div>
                    <div>
                      <h3 className="text-[#F5F5F5] font-medium mb-1">Business Hours</h3>
                      <p className="text-[#B5B5B5] text-sm">Mon - Fri: 8:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={0.15}>
                <form onSubmit={handleSubmit} className="bg-[#1E1E1E] rounded-[20px] border border-[#2B2B2B] p-8">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="contact-name" className="text-[#B5B5B5] text-sm font-medium mb-2 block">Full Name *</label>
                        <input
                        id="contact-name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-[#2B2B2B] text-[#F5F5F5] placeholder-[#7A7A7A] focus:border-[#00C26E] focus:outline-none transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="text-[#B5B5B5] text-sm font-medium mb-2 block">Email *</label>
                        <input
                        id="contact-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-[#2B2B2B] text-[#F5F5F5] placeholder-[#7A7A7A] focus:border-[#00C26E] focus:outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="contact-company" className="text-[#B5B5B5] text-sm font-medium mb-2 block">Company</label>
                        <input
                        id="contact-company"
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-[#2B2B2B] text-[#F5F5F5] placeholder-[#7A7A7A] focus:border-[#00C26E] focus:outline-none transition-colors"
                          placeholder="Your company"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="text-[#B5B5B5] text-sm font-medium mb-2 block">Phone</label>
                        <input
                        id="contact-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-[#2B2B2B] text-[#F5F5F5] placeholder-[#7A7A7A] focus:border-[#00C26E] focus:outline-none transition-colors"
                          placeholder="+263..."
                        />
                      </div>
                    </div>
                    <div className="mb-6">
                      <label htmlFor="contact-service" className="text-[#B5B5B5] text-sm font-medium mb-2 block">Service Interest</label>
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full h-14 px-4 rounded-xl bg-[#111111] border border-[#2B2B2B] text-[#F5F5F5] focus:border-[#00C26E] focus:outline-none transition-colors appearance-none"
                      >
                        <option value="">Select a service</option>
                        <option value="consulting">IT Consulting</option>
                        <option value="managed-it">Managed IT Services</option>
                        <option value="business-solutions">Business Solutions</option>
                        <option value="web-solutions">Web Solutions</option>
                        <option value="infrastructure">Office Infrastructure</option>
                        <option value="analytics">Data & Analytics</option>
                        <option value="startup">Startup Services</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="mb-6">
                      <label htmlFor="contact-message" className="text-[#B5B5B5] text-sm font-medium mb-2 block">Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#2B2B2B] text-[#F5F5F5] placeholder-[#7A7A7A] focus:border-[#00C26E] focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project or needs..."
                      />
                    </div>
                    <button type="submit" className="btn-primary-nws w-full md:w-auto">
                      <Send size={16} className="mr-2" /> Open Email to Send
                    </button>
                    <p role="status" aria-live="polite" className="text-[#B5B5B5] text-sm mt-4">
                      {statusMessage}
                    </p>
                  </form>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
