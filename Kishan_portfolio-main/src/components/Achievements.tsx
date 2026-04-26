import { useScrollReveal } from '../hooks/useScrollReveal';
import { Award, Zap, Brain, Server, TrendingUp, Globe } from 'lucide-react';

const achievements = [
  {
    icon: Brain,
    title: 'Natural Language over Financial Systems',
    desc: 'First engineer at Amex to deploy a production LLM + RAG pipeline over live financial data — enabling plain English queries over billions of records without SQL knowledge.',
    stat: '50M+ records',
    statLabel: 'Queryable via NL',
    color: 'text-violet-500',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    gradient: 'from-violet-500 to-primary-500',
  },
  {
    icon: Zap,
    title: 'Zero Data Loss at High Throughput',
    desc: 'Designed Kafka event-driven architectures at Amex and Citibank processing millions of financial events daily — achieving exactly-once semantics with zero data loss in production.',
    stat: '99.99%',
    statLabel: 'Data Integrity',
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: Server,
    title: 'Monolith to Microservices at Scale',
    desc: 'Led CareConnect migration from monolith to 12 production microservices over 18 months — achieving zero downtime deployments throughout the entire transition.',
    stat: '18 months',
    statLabel: 'Zero Downtime',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: TrendingUp,
    title: 'AI Embedded in Core Backend',
    desc: 'Integrated AI not as a standalone service, but as a production microservice with caching, fallbacks, circuit breakers, and Prometheus metrics — enterprise-grade AI.',
    stat: '< 200ms',
    statLabel: 'AI Response P95',
    color: 'text-primary-500',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
    gradient: 'from-primary-500 to-accent-500',
  },
  {
    icon: Globe,
    title: 'Multi-Cloud Architecture',
    desc: 'Designed and deployed healthcare workloads across AWS and Azure simultaneously, enabling regulatory compliance flexibility and geo-redundancy for PHI data.',
    stat: '2 clouds',
    statLabel: 'Simultaneous',
    color: 'text-sky-500',
    bg: 'bg-sky-50 dark:bg-sky-900/20',
    gradient: 'from-sky-500 to-primary-500',
  },
  {
    icon: Award,
    title: 'Regulatory Compliance at Speed',
    desc: 'Built HIPAA-compliant and PCI-DSS-aware systems at healthcare and fintech organizations — delivering security without sacrificing developer velocity or deployment frequency.',
    stat: '100%',
    statLabel: 'Audit Compliance',
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    gradient: 'from-rose-500 to-pink-500',
  },
];

export default function Achievements() {
  const headingRef = useScrollReveal();
  const gridRef = useScrollReveal();

  return (
    <section id="achievements" className="py-24 bg-white dark:bg-dark-900">
      <div className="section-container">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <Award size={12} className="text-primary-500" />
            Impact & Achievements
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            Engineering <span className="gradient-text">Milestones</span>
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto mt-4">
            Measurable outcomes delivered across high-stakes enterprise environments.
          </p>
        </div>

        <div ref={gridRef} className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glow-border"
              >
                <div className={`h-1 bg-gradient-to-r ${item.gradient}`} />
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={18} className={item.color} />
                    </div>
                    <div>
                      <div className={`text-xl font-bold ${item.color}`}>{item.stat}</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">{item.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2 leading-snug">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
