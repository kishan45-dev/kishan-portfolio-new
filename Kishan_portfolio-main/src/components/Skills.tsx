import { useScrollReveal } from '../hooks/useScrollReveal';
import { Code2, Globe, Brain, Database, Radio, Cloud, Lock, BarChart2 } from 'lucide-react';

interface SkillGroup {
  label: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  borderColor: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    icon: Code2,
    color: 'text-primary-500',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
    borderColor: 'border-primary-200 dark:border-primary-700/40',
    skills: ['Java', 'Python', 'TypeScript', 'JavaScript'],
  },
  {
    label: 'Backend',
    icon: Globe,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    borderColor: 'border-emerald-200 dark:border-emerald-700/40',
    skills: ['Spring Boot', 'Spring MVC', 'Microservices', 'REST APIs', 'Hibernate', 'JPA', 'GraphQL'],
  },
  {
    label: 'Frontend',
    icon: Globe,
    color: 'text-sky-500',
    bg: 'bg-sky-50 dark:bg-sky-900/20',
    borderColor: 'border-sky-200 dark:border-sky-700/40',
    skills: ['ReactJS', 'Angular', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    label: 'AI & ML',
    icon: Brain,
    color: 'text-violet-500',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    borderColor: 'border-violet-200 dark:border-violet-700/40',
    skills: ['OpenAI APIs', 'Hugging Face', 'RAG', 'Vector Databases', 'LangChain', 'Embeddings', 'Semantic Search'],
  },
  {
    label: 'Databases',
    icon: Database,
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    borderColor: 'border-amber-200 dark:border-amber-700/40',
    skills: ['Oracle', 'PostgreSQL', 'MySQL', 'Cassandra', 'Redis'],
  },
  {
    label: 'Messaging',
    icon: Radio,
    color: 'text-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    borderColor: 'border-orange-200 dark:border-orange-700/40',
    skills: ['Apache Kafka', 'RabbitMQ', 'ActiveMQ', 'AWS SQS', 'Event Sourcing'],
  },
  {
    label: 'Cloud & DevOps',
    icon: Cloud,
    color: 'text-teal-500',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
    borderColor: 'border-teal-200 dark:border-teal-700/40',
    skills: ['AWS EC2', 'AWS EKS', 'AWS S3', 'AWS Lambda', 'Azure AKS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Ansible'],
  },
  {
    label: 'Security',
    icon: Lock,
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    borderColor: 'border-rose-200 dark:border-rose-700/40',
    skills: ['OAuth2', 'JWT', 'Azure AD', 'Spring Security', 'HTTPS/TLS'],
  },
  {
    label: 'Monitoring',
    icon: BarChart2,
    color: 'text-cyan-500',
    bg: 'bg-cyan-50 dark:bg-cyan-900/20',
    borderColor: 'border-cyan-200 dark:border-cyan-700/40',
    skills: ['ELK Stack', 'Prometheus', 'Grafana', 'Datadog', 'AWS CloudWatch'],
  },
];

export default function Skills() {
  const headingRef = useScrollReveal();
  const gridRef = useScrollReveal();

  return (
    <section id="skills" className="py-24 bg-white dark:bg-dark-900">
      <div className="section-container">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
            Technical Skills
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            Full-Stack <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto mt-4">
            A decade of technology breadth, from deep Java backend mastery to AI integration and cloud-native DevOps.
          </p>
        </div>

        <div ref={gridRef} className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <div
                key={i}
                className={`glass-card rounded-2xl p-6 border ${group.borderColor} group hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-9 h-9 rounded-xl ${group.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} className={group.color} />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">{group.label}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Proficiency bar section */}
        <div className="mt-14 glass-card rounded-2xl p-8">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-8 text-center">
            Core Proficiency
          </h3>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-5">
            {[
              { name: 'Java / Spring Boot', pct: 97 },
              { name: 'Microservices Architecture', pct: 95 },
              { name: 'Apache Kafka', pct: 90 },
              { name: 'AWS / Azure', pct: 88 },
              { name: 'ReactJS / Angular', pct: 85 },
              { name: 'AI / LLM Integration', pct: 82 },
              { name: 'Kubernetes / Docker', pct: 88 },
              { name: 'PostgreSQL / Cassandra', pct: 87 },
            ].map(item => (
              <div key={item.name}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{item.name}</span>
                  <span className="text-sm font-mono text-primary-500">{item.pct}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 dark:bg-dark-600 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-1000"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
