import { useScrollReveal } from '../hooks/useScrollReveal';
import { Server, Brain, Cloud, TrendingUp, Shield, Layers } from 'lucide-react';

const highlights = [
  {
    icon: Server,
    title: 'Backend Architecture',
    desc: 'Expert in Java, Spring Boot, and microservices design patterns for high-throughput systems.',
    color: 'text-primary-500',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
  },
  {
    icon: Brain,
    title: 'AI Integration',
    desc: 'Embedding LLMs, RAG pipelines, and vector search directly into enterprise Java backends.',
    color: 'text-accent-500',
    bg: 'bg-sky-50 dark:bg-sky-900/20',
  },
  {
    icon: Cloud,
    title: 'Cloud Native',
    desc: 'Multi-cloud expertise across AWS and Azure with Kubernetes and container orchestration.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: TrendingUp,
    title: 'Real-Time Systems',
    desc: 'Designing event-driven architectures with Kafka for zero-loss, high-volume data processing.',
    color: 'text-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
  },
  {
    icon: Shield,
    title: 'Security-First',
    desc: 'OAuth2, JWT, and Azure AD implementations in fintech and healthcare regulated environments.',
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
  },
  {
    icon: Layers,
    title: 'Full Stack',
    desc: 'Bridging backend microservices with React and Angular frontends for cohesive products.',
    color: 'text-violet-500',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
  },
];

const domains = ['Fintech', 'Healthcare', 'Banking', 'Insurance'];

export default function About() {
  const headingRef = useScrollReveal();
  const contentRef = useScrollReveal();
  const cardsRef = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-gray-50/60 dark:bg-dark-800/40">
      <div className="section-container">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
            About Me
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            Engineering at <span className="gradient-text">Scale</span>
          </h2>
        </div>

        <div ref={contentRef} className="reveal grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: Text */}
          <div className="space-y-6">
            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              With over <strong className="text-gray-900 dark:text-white">10 years of enterprise engineering experience</strong>,
              I've built and scaled distributed systems that process millions of events daily — from real-time
              financial transaction monitoring at American Express to cloud-native healthcare platforms at Evicore.
            </p>
            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              My core expertise sits at the intersection of <strong className="text-gray-900 dark:text-white">Java microservices</strong>,
              <strong className="text-gray-900 dark:text-white"> event-driven architecture</strong>, and
              <strong className="text-gray-900 dark:text-white"> AI-powered backends</strong>.
              I don't just integrate AI as a separate service — I embed it directly into production
              microservices pipelines for intelligent, real-time decisions.
            </p>
            <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
              I thrive in regulated environments (fintech, healthcare) where correctness, security, and
              availability are non-negotiable. Every system I build is designed for
              <strong className="text-gray-900 dark:text-white"> resilience</strong>,
              <strong className="text-gray-900 dark:text-white"> performance</strong>, and
              <strong className="text-gray-900 dark:text-white"> zero data loss</strong>.
            </p>

            {/* Domain chips */}
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">
                Industry Domains
              </p>
              <div className="flex flex-wrap gap-2">
                {domains.map(d => (
                  <span key={d} className="tag">{d}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quick stats card */}
          <div className="glass-card rounded-2xl p-8 space-y-5">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-6">
              At a Glance
            </h3>
            {[
              { label: 'Primary Language', value: 'Java (SE 17, 21)' },
              { label: 'Architecture Style', value: 'Microservices / Event-Driven' },
              { label: 'Messaging Platform', value: 'Apache Kafka' },
              { label: 'Cloud Expertise', value: 'AWS + Azure' },
              { label: 'AI Capabilities', value: 'LLMs, RAG, Embeddings' },
              { label: 'Industries', value: 'Fintech · Healthcare · Banking' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2.5 border-b border-gray-100 dark:border-white/5 last:border-0">
                <span className="text-sm text-gray-500 dark:text-gray-400">{item.label}</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Capability cards */}
        <div ref={cardsRef} className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 group hover:shadow-lg hover:border-primary-300/50 dark:hover:border-primary-700/50 transition-all duration-300 hover:-translate-y-1 glow-border"
              >
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={20} className={item.color} />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
