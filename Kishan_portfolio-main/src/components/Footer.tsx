import { Code2, Mail, Linkedin, Github, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-gray-200/60 dark:border-white/10">
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
              <Code2 size={16} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 dark:text-white">Kishan Thotla</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Senior Java Full Stack Developer</p>
            </div>
          </div>

          {/* Center: tagline */}
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center max-w-xs">
            Building scalable microservices, real-time systems & AI-powered enterprise applications.
          </p>

          {/* Right: social + scroll top */}
          <div className="flex items-center gap-3">
            <a href="mailto:kishan@techmail2.com" className="p-2 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
              <Mail size={16} />
            </a>
            <a href="https://linkedin.com/in/kishan-thotla" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
              <Linkedin size={16} />
            </a>
            <a href="https://github.com/kishanthotla" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
              <Github size={16} />
            </a>
            <button
              onClick={scrollTop}
              className="ml-2 p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-all duration-200 hover:-translate-y-0.5"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600">
            &copy; {new Date().getFullYear()} Kishan Thotla. Built with React + TypeScript + Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
