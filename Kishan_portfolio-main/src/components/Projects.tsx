import { useScrollReveal } from '../hooks/useScrollReveal';
import { ExternalLink, Github, TrendingUp, Zap, Shield, Database } from 'lucide-react';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  icon: React.ElementType;
  accentColor: string;
  accentBg: string;
  gradient: string;
  metrics?: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    title: 'Real-Time Transaction Monitoring',
    subtitle: '& AI Insights Platform',
    description:
      'Architected a high-throughput microservices platform for real-time financial transaction monitoring at American Express. Integrated OpenAI + RAG to enable natural language querying over billions of financial events — no SQL required.',
    highlights: [
      'Processed millions of financial events per day with zero data loss',
      'Natural language query layer over live financial data via LLM + RAG pipeline',
      'React dashboards with real-time chart updates via WebSocket',
      'Cassandra for write-optimized event storage at scale',
    ],
    techStack: ['Java 17', 'Spring Boot', 'Apache Kafka', 'React', 'AWS EKS', 'Cassandra', 'OpenAI', 'RAG'],
    icon: TrendingUp,
    accentColor: 'text-primary-500',
    accentBg: 'bg-primary-50 dark:bg-primary-900/20',
    gradient: 'from-primary-600 to-accent-500',
    metrics: [
      { value: '50M+', label: 'Events/Day' },
      { value: '< 50ms', label: 'P99 Latency' },
      { value: '99.99%', label: 'Uptime' },
    ],
  },
  {
    title: 'CareConnect',
    subtitle: 'Healthcare Platform',
    description:
      'Led migration of a monolithic healthcare system to cloud-native microservices at Evicore. Built clinician-facing Angular dashboards and secure APIs handling PHI with full HIPAA compliance across AWS + Azure.',
    highlights: [
      'Zero downtime migration from monolith to 12 microservices',
      'Multi-cloud deployment across AWS and Azure (AKS)',
      'OAuth2 + Azure AD for HIPAA-compliant auth',
      'Kafka-driven patient workflow event processing',
    ],
    techStack: ['Java 11', 'Spring Boot', 'Angular', 'Azure AKS', 'AWS', 'Kafka', 'PostgreSQL', 'OAuth2'],
    icon: Shield,
    accentColor: 'text-emerald-500',
    accentBg: 'bg-emerald-50 dark:bg-emerald-900/20',
    gradient: 'from-emerald-500 to-teal-500',
    metrics: [
      { value: '0', label: 'Downtime Deploys' },
      { value: '12', label: 'Microservices' },
      { value: '2', label: 'Cloud Platforms' },
    ],
  },
  {
    title: 'Auto-Pay & Recurring',
    subtitle: 'Billing System',
    description:
      'Designed and built a resilient event-driven payment automation platform at Citibank. Handles scheduled billing, real-time payment status notifications, and failure recovery with exactly-once semantics.',
    highlights: [
      'Kafka event-driven payment lifecycle with exactly-once delivery',
      'Real-time SMS/email notifications on payment events',
      'Idempotent APIs for safe retry without duplicate charges',
      'Full audit trail for regulatory compliance',
    ],
    techStack: ['Java 11', 'Spring Boot', 'Angular', 'Apache Kafka', 'AWS SQS', 'Oracle', 'Jenkins'],
    icon: Zap,
    accentColor: 'text-orange-500',
    accentBg: 'bg-orange-50 dark:bg-orange-900/20',
    gradient: 'from-orange-500 to-amber-500',
    metrics: [
      { value: '99.9%', label: 'Payment Success' },
      { value: '< 2s', label: 'Notification Time' },
      { value: '$B+', label: 'Processed' },
    ],
  },
  {
    title: 'LoanEdge',
    subtitle: 'Banking Data Platform',
    description:
      'Full-stack banking data management system at Flagstar Bank for test data lifecycle management. Implemented async messaging and REST APIs to accelerate data provisioning for QA and compliance teams.',
    highlights: [
      'REST API layer reducing data provisioning time by 60%',
      'ActiveMQ for async test data request queuing',
      'AngularJS dashboard for data browsing and generation',
      'Oracle stored procedures for complex loan data workflows',
    ],
    techStack: ['Java 8', 'Spring Boot', 'AngularJS', 'ActiveMQ', 'Oracle', 'Jenkins', 'Maven'],
    icon: Database,
    accentColor: 'text-sky-500',
    accentBg: 'bg-sky-50 dark:bg-sky-900/20',
    gradient: 'from-sky-500 to-primary-500',
    metrics: [
      { value: '60%', label: 'Faster Provisioning' },
      { value: 'Async', label: 'Messaging' },
      { value: '100%', label: 'Audit Coverage' },
    ],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useScrollReveal();
  const Icon = project.icon;
  const delay = `animation-delay-${(index % 4) * 100}`;

  return (
    <div
      ref={ref}
      className={`reveal ${delay} glass-card rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-400 hover:-translate-y-2 glow-border`}
    >
      {/* Top gradient bar */}
      <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className={`w-10 h-10 rounded-xl ${project.accentBg} flex items-center justify-center mb-3`}>
              <Icon size={20} className={project.accentColor} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{project.title}</h3>
            <p className={`text-sm font-medium ${project.accentColor}`}>{project.subtitle}</p>
          </div>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button className="p-2 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
              <Github size={15} />
            </button>
            <button className="p-2 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
              <ExternalLink size={15} />
            </button>
          </div>
        </div>

        {/* Metrics */}
        {project.metrics && (
          <div className="grid grid-cols-3 gap-3 mb-5 p-4 rounded-xl bg-gray-50 dark:bg-dark-600/50">
            {project.metrics.map(m => (
              <div key={m.label} className="text-center">
                <div className="text-sm font-bold text-gray-900 dark:text-white">{m.value}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">{project.description}</p>

        {/* Key Highlights */}
        <div className="mb-5">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
            Key Achievements
          </p>
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span className={`w-1.5 h-1.5 rounded-full ${project.accentColor} mt-1.5 flex-shrink-0`} style={{ background: 'currentColor' }} />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 dark:border-white/5">
          {project.techStack.map(tech => (
            <span key={tech} className="tag text-xs">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const headingRef = useScrollReveal();

  return (
    <section id="projects" className="py-24 bg-gray-50/60 dark:bg-dark-800/40">
      <div className="section-container">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
            Featured Projects
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            Production-Grade <span className="gradient-text">Case Studies</span>
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto mt-4">
            Enterprise systems built for reliability, scale, and measurable business impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
