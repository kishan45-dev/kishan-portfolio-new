import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, Linkedin, Phone, Github, Send, CheckCircle, MapPin } from 'lucide-react';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'kishan@techmail2.com',
    href: 'mailto:kishan@techmail2.com',
    color: 'text-primary-500',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/kishan-thotla',
    href: 'https://www.linkedin.com/in/kishan-thotla-69503a221/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BrF0SnSG%2FTs6i8eUaB6KBtw%3D%3D',
    color: 'text-sky-500',
    bg: 'bg-sky-50 dark:bg-sky-900/20',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/kishanthotla',
    href: 'https://github.com/kishanthotla',
    color: 'text-gray-700 dark:text-gray-300',
    bg: 'bg-gray-100 dark:bg-gray-800',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 7743318121',
    href: 'tel:+1xxxxxxxxxx',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
];

export default function Contact() {
  const headingRef = useScrollReveal();
  const contentRef = useScrollReveal();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50/60 dark:bg-dark-800/40">
      <div className="section-container">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
            Contact
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            Let's Build Something <span className="gradient-text">Great</span>
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto mt-4">
            Open to senior engineering roles, consulting, and technical leadership opportunities.
            Reach out — I respond within 24 hours.
          </p>
        </div>

        <div ref={contentRef} className="reveal grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              {contactLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <a
                    key={i}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200 group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${link.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={16} className={link.color} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">{link.label}</p>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{link.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
              {/*
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={14} className="text-primary-500" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Location</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">New York, USA</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Open to remote & hybrid opportunities</p>
            </div>*/}

            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-primary-500/5 to-accent-500/5 border-primary-200/50 dark:border-primary-700/30">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Status</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Available for senior engineering roles and consulting engagements.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 glass-card rounded-2xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-600 border border-gray-200 dark:border-dark-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-600 border border-gray-200 dark:border-dark-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="Senior Java Engineer Opportunity"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-600 border border-gray-200 dark:border-dark-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-gray-50 dark:bg-dark-600 border border-gray-200 dark:border-dark-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full btn-primary justify-center shadow-lg shadow-primary-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
