import { useScrollReveal } from '../hooks/useScrollReveal';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface Job {
  company: string;
  logo: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  achievements: string[];
  tech: string[];
  isCurrent?: boolean;
}

const jobs: Job[] = [
  {
    company: 'American Express',
    logo: 'AMEX',
    role: 'Sr. Java Full Stack Developer',
    period: 'Jan 2021 – Present',
    location: 'New York, NY',
    domain: 'Fintech',
    isCurrent: true,
    achievements: [
      'Architected Real-Time Transaction Monitoring platform processing millions of financial events daily using Kafka and Cassandra',
      'Integrated OpenAI + RAG pipeline enabling natural language querying over live financial data — a first for the team',
      'Led migration of legacy batch processing to event-driven microservices, reducing processing latency by 70%',
      'Built React analytics dashboards with real-time WebSocket updates for financial operations teams',
      'Implemented auto-scaling Kubernetes deployment on AWS EKS, achieving 99.99% platform uptime',
    ],
    tech: ['Java 17', 'Spring Boot', 'Kafka', 'React', 'AWS EKS', 'Cassandra', 'OpenAI', 'Kubernetes'],
  },
  {
    company: 'Evicore Healthcare',
    logo: 'EVI',
    role: 'Java Full Stack Developer',
    period: 'Jun 2018 – Dec 2020',
    location: 'Franklin, TN',
    domain: 'Healthcare',
    achievements: [
      'Led monolith-to-microservices migration of CareConnect platform — zero downtime across the full 18-month migration',
      'Designed multi-cloud architecture spanning AWS and Azure AKS, enabling 2x deployment flexibility',
      'Implemented OAuth2 + Azure AD auth for HIPAA-compliant patient data access across all services',
      'Built Angular 10 clinician dashboard reducing average claim processing time by 35%',
      'Established CI/CD pipeline with Jenkins and blue-green deployments eliminating deployment risk',
    ],
    tech: ['Java 11', 'Spring Boot', 'Angular', 'Azure AKS', 'AWS', 'Kafka', 'PostgreSQL', 'OAuth2'],
  },
  {
    company: 'Citibank',
    logo: 'CITI',
    role: 'Java Full Stack Developer',
    period: 'Mar 2015 – May 2018',
    location: 'Irving, TX',
    domain: 'Banking',
    achievements: [
      'Designed Auto-Pay & Recurring Billing platform handling billions in monthly transaction volume',
      'Implemented Kafka event-driven payment lifecycle with exactly-once semantics — zero duplicate charges in production',
      'Built real-time payment notification system (SMS + email) with < 2 second delivery SLA',
      'Created idempotent payment APIs enabling safe retry for failed transactions across 5M+ customer accounts',
    ],
    tech: ['Java 11', 'Spring Boot', 'Angular', 'Kafka', 'AWS SQS', 'Oracle', 'Jenkins'],
  },
  {
    company: 'Flagstar Bank',
    logo: 'FLAG',
    role: 'Java Developer',
    period: 'Jul 2013 – Feb 2015',
    location: 'Troy, MI',
    domain: 'Banking',
    achievements: [
      'Built LoanEdge banking data platform accelerating QA data provisioning by 60% using async REST APIs',
      'Implemented ActiveMQ-driven request queuing for complex loan data workflows',
      'Developed AngularJS dashboard enabling non-technical users to browse and generate test datasets',
      'Designed Oracle stored procedure layer for complex loan origination data transformations',
    ],
    tech: ['Java 8', 'Spring Boot', 'AngularJS', 'ActiveMQ', 'Oracle', 'Maven'],
  },
];

function JobCard({ job, index }: { job: Job; index: number }) {
  const ref = useScrollReveal();
  const isLeft = index % 2 === 0;
  const delayClass = index === 0 ? '' : index === 1 ? 'animation-delay-200' : index === 2 ? 'animation-delay-400' : 'animation-delay-600';

  return (
    <div
      ref={ref}
      className={`reveal ${delayClass} relative flex gap-6 md:gap-0 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Timeline dot */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-primary-500 bg-white dark:bg-dark-900 shadow-md shadow-primary-500/30 z-10 top-7" />

      {/* Content card */}
      <div className={`ml-12 md:ml-0 w-full ${isLeft ? 'md:pr-10 md:w-1/2' : 'md:pl-10 md:w-1/2 md:ml-auto'}`}>
        <div className="glass-card rounded-2xl p-7 group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 glow-border">
          {/* Header */}
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 shadow-lg">
              <span className="text-white text-xs font-bold">{job.logo}</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">{job.company}</h3>
                {job.isCurrent && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400">
                    Current
                  </span>
                )}
                <span className="tag text-xs">{job.domain}</span>
              </div>
              <p className="text-sm font-semibold text-primary-600 dark:text-primary-400">{job.role}</p>
              <div className="flex flex-wrap gap-3 mt-1">
                <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <Calendar size={11} />{job.period}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <MapPin size={11} />{job.location}
                </span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <ul className="space-y-2.5 mb-5">
            {job.achievements.map((a, j) => (
              <li key={j} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                <CheckCircle2 size={14} className="text-primary-500 flex-shrink-0 mt-0.5" />
                {a}
              </li>
            ))}
          </ul>

          {/* Tech */}
          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 dark:border-white/5">
            {job.tech.map(t => (
              <span key={t} className="tag text-xs">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const headingRef = useScrollReveal();

  return (
    <section id="experience" className="py-24 bg-gray-50/60 dark:bg-dark-800/40">
      <div className="section-container">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
            Work Experience
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            10+ Years at <span className="gradient-text">Top Enterprises</span>
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto mt-4">
            A track record of delivering high-impact engineering across fintech, healthcare, and banking.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-transparent" />

          <div className="space-y-10">
            {jobs.map((job, i) => (
              <JobCard key={i} job={job} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
