import { useScrollReveal } from '../hooks/useScrollReveal';
import { Brain, Search, MessageSquare, Database, GitBranch, Cpu } from 'lucide-react';

const aiCapabilities = [
  {
    icon: MessageSquare,
    title: 'LLM Integration into Microservices',
    desc: 'Embedded OpenAI GPT-4 and open-source LLMs directly into Spring Boot microservices — not as a sidecar, but as a first-class service dependency with async processing, caching, and fallback handling.',
    tag: 'OpenAI · Spring Boot',
    color: 'text-violet-500',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
  },
  {
    icon: Search,
    title: 'RAG Pipeline Architecture',
    desc: 'Designed Retrieval-Augmented Generation pipelines over enterprise financial data: document ingestion → chunking → embedding → vector storage → LLM synthesis. Enabled accurate, grounded answers over private data.',
    tag: 'LangChain · Vector DBs',
    color: 'text-primary-500',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
  },
  {
    icon: Database,
    title: 'Semantic Search at Scale',
    desc: 'Implemented embedding-based semantic search over structured and unstructured financial documents using Pinecone/pgvector. Replaced brittle keyword search with contextual relevance matching.',
    tag: 'Embeddings · pgvector',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: Brain,
    title: 'Natural Language Query Layer',
    desc: 'Built a natural language to SQL/API translation layer that lets non-technical stakeholders query live financial systems in plain English — no dashboards, no SQL, just ask a question.',
    tag: 'NL2SQL · OpenAI',
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
  },
  {
    icon: GitBranch,
    title: 'LangChain Orchestration',
    desc: 'Used LangChain for multi-step AI reasoning chains: intent classification → tool routing → data retrieval → response synthesis. Built agent-based workflows for automated financial anomaly detection.',
    tag: 'LangChain · Agents',
    color: 'text-sky-500',
    bg: 'bg-sky-50 dark:bg-sky-900/20',
  },
  {
    icon: Cpu,
    title: 'Hugging Face Model Serving',
    desc: 'Deployed open-source Hugging Face models (sentence transformers, classification) on AWS SageMaker for cost-effective, on-premise AI processing — keeping sensitive financial data within the enterprise boundary.',
    tag: 'Hugging Face · SageMaker',
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
  },
];

const aiStack = [
  'OpenAI GPT-4',
  'LangChain',
  'Hugging Face',
  'Pinecone',
  'pgvector',
  'Sentence Transformers',
  'RAG',
  'Embeddings',
  'AWS SageMaker',
  'Spring AI',
  'Vector Search',
  'NL2SQL',
];

export default function AIWork() {
  const headingRef = useScrollReveal();
  const gridRef = useScrollReveal();
  const stackRef = useScrollReveal();

  return (
    <section id="ai-work" className="py-24 bg-white dark:bg-dark-900 relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-violet-500/4 dark:bg-violet-500/8 blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div ref={headingRef} className="reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-700/50">
            <Brain size={12} />
            AI & Innovation
          </div>
          <h2 className="section-heading text-gray-900 dark:text-white">
            AI-Powered <span className="gradient-text">Backend Engineering</span>
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            Not just connecting to an AI API — I architect AI as a{' '}
            <strong className="text-gray-900 dark:text-white">production-grade microservice</strong>: with caching,
            fallbacks, observability, and tight integration into existing Java event pipelines.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div ref={gridRef} className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {aiCapabilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 glow-border"
              >
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={18} className={item.color} />
                </div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">{item.desc}</p>
                <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-dark-600 text-gray-600 dark:text-gray-400">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* AI Tech Stack */}
        <div ref={stackRef} className="reveal glass-card rounded-2xl p-8 text-center">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-6">
            AI / ML Technology Stack
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {aiStack.map(tech => (
              <span
                key={tech}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-gray-100 dark:bg-dark-600 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-dark-500 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 dark:hover:border-primary-600 transition-all duration-200 cursor-default hover:scale-105"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
