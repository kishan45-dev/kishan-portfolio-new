import { useEffect, useState } from 'react';
import { ArrowDown, Download, Mail, Github, Linkedin, ChevronRight, Cpu, Cloud, Zap } from 'lucide-react';

const roles = [
  'Senior Java Full Stack Developer',
  'Microservices Architect',
  'Real-Time Systems Engineer',
  'AI Integration Specialist',
];

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '4', label: 'Enterprise Products' },
  { value: '50M+', label: 'Events Processed' },
  { value: '3', label: 'Cloud Platforms' },
];

const floatingTech = [
  { icon: '☕', label: 'Java', style: 'top-[15%] left-[8%] animation-delay-100' },
  { icon: '⚡', label: 'Spring Boot', style: 'top-[20%] right-[10%] animation-delay-300' },
  { icon: '🔄', label: 'Kafka', style: 'top-[60%] left-[5%] animation-delay-500' },
  { icon: '☁️', label: 'AWS', style: 'top-[70%] right-[8%] animation-delay-200' },
  { icon: '🤖', label: 'AI/LLMs', style: 'top-[40%] right-[5%] animation-delay-400' },
  { icon: '🐳', label: 'Kubernetes', style: 'top-[45%] left-[3%] animation-delay-600' },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIdx(i => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIdx]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
    >
      {/* Radial gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-500/8 dark:bg-primary-500/12 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-accent-500/6 dark:bg-accent-500/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-primary-600/5 dark:bg-primary-400/8 blur-3xl" />
      </div>

      {/* Floating tech badges - hidden on small screens */}
      {floatingTech.map((item, i) => (
        <div
          key={i}
          className={`absolute hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card animate-float text-xs font-medium text-gray-600 dark:text-gray-300 ${item.style}`}
        >
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}

      <div className="section-container relative z-10 text-center pt-24 pb-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 animate-fade-in bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-700/50">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse-slow" />
          Available for Senior Opportunities
          <ChevronRight size={12} />
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 animate-fade-up">
          <span className="text-gray-900 dark:text-white">Kishan</span>{' '}
          <span className="gradient-text">Thotla</span>
        </h1>

        {/* Typewriter role */}
        <div className="h-10 flex items-center justify-center mb-6 animate-fade-up animation-delay-100">
          <p className="text-lg sm:text-xl font-mono text-primary-600 dark:text-primary-400">
            {displayed}
            <span className="animate-pulse ml-0.5 border-r-2 border-primary-500">&nbsp;</span>
          </p>
        </div>

        {/* Tagline */}
        <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-4 animate-fade-up animation-delay-200 leading-relaxed">
          Building Scalable Microservices, Real-Time Systems, and AI-Powered Applications
        </p>

        {/* Intro */}
        <p className="text-sm sm:text-base text-gray-400 dark:text-gray-500 max-w-xl mx-auto mb-10 animate-fade-up animation-delay-300 leading-relaxed">
          I specialize in designing high-performance distributed systems using Java, Spring Boot, and
          cloud technologies — integrating AI (LLMs, RAG) into enterprise applications to deliver
          intelligent, data-driven solutions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14 animate-fade-up animation-delay-400">
          <button onClick={scrollToProjects} className="btn-primary shadow-lg shadow-primary-500/25 text-sm">
            View Projects
            <ChevronRight size={16} />
          </button>
          
          <button onClick={scrollToContact} className="btn-outline text-sm border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 dark:hover:border-primary-500">
            <Mail size={16} />
            Contact Me
          </button>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-14 animate-fade-up animation-delay-500">
          <a
            href="https://linkedin.com/in/kishan-thotla"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl glass-card hover:border-primary-400/50 transition-all duration-200 hover:shadow-md hover:shadow-primary-500/10 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 group"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://github.com/kishanthotla"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl glass-card hover:border-primary-400/50 transition-all duration-200 hover:shadow-md hover:shadow-primary-500/10 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <Github size={18} />
          </a>
          <a
            href="mailto:kishan.thotla@email.com"
            className="p-2.5 rounded-xl glass-card hover:border-primary-400/50 transition-all duration-200 hover:shadow-md hover:shadow-primary-500/10 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto animate-fade-up animation-delay-600">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-4 text-center group hover:border-primary-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10"
            >
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Expertise pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 animate-fade-up animation-delay-700">
          {[
            { icon: <Cpu size={12} />, label: 'Microservices' },
            { icon: <Zap size={12} />, label: 'Real-Time Systems' },
            { icon: '🤖', label: 'AI Integration' },
            { icon: <Cloud size={12} />, label: 'Cloud Native' },
          ].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-dark-600 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700"
            >
              {typeof item.icon === 'string' ? item.icon : item.icon}
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="p-2 rounded-full text-gray-400 dark:text-gray-600 hover:text-primary-500 transition-colors duration-200"
          aria-label="Scroll down"
        >
          <ArrowDown size={20} />
        </button>
      </div>
    </section>
  );
}
