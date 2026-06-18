import { PageId } from '../types';
import { ShieldAlert, Workflow, Cpu } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface SolutionsProps {
  onNavigate: (page: PageId) => void;
}

export default function Solutions({ onNavigate }: SolutionsProps) {
  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Banner Title */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent text-[11px] font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
              ARCHITECTURE MATRIX
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400 tracking-tight">
              Enterprise Topologies & Frameworks
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Standard APIs and basic prompts are insufficient for scalable enterprises. We build highly regulated multi-model system complexes with custom retry and error persistence pipelines.
            </p>
          </div>
        </ScrollReveal>

        {/* Topologies Matrix */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: 'Autonomous Dual-Agent Cognition (ADAC)',
              desc: 'Utilizes a main director node responsible for tool routing, paired with a semantic QA validator node. The QA node evaluates outputs against structured JSON schemas, triggering auto-re-trials on schema errors.',
              icon: Cpu,
              tech: 'Gemini 2.5 Pro Pro, Structured JSON'
            },
            {
              title: 'Multi-Vector Citation RAG (MVC-RAG)',
              desc: 'Splits corporate documents using hybrid-dense indices. Merges sparse matches (keywords/numbers) with semantic clusters to retrieve ultra-precise references. Outputs exact document catalog references.',
              icon: Workflow,
              tech: 'Pinecone, Milvus Indexing'
            }
          ].map((top) => (
            <ScrollReveal key={top.title} variant="fade-up" duration={0.7}>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/5 space-y-6 h-full hover:border-brand-primary/30 transition-all duration-300">
                <top.icon className="w-8 h-8 text-brand-primary" />
                <h3 className="font-display font-bold text-2xl text-white">{top.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{top.desc}</p>
                <div className="flex items-center justify-between text-xs font-mono border-t border-white/5 pt-4">
                  <span className="text-gray-500">Core Stack:</span>
                  <span className="text-brand-accent">{top.tech}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

        {/* Security Checklist block */}
        <ScrollReveal variant="scale" duration={0.8}>
          <div className="p-10 rounded-2xl border border-white/5 bg-[#0b1020]/20 space-y-8">
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-2xl text-white">Corporate Compliance & Protection</h3>
              <p className="text-xs text-gray-400">Our engineering systems enforce maximum privacy standards during design and deployment:</p>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-300">
              {[
                {
                  title: 'Data Sovereignty Bounded',
                  p: 'No client document vectors or pipeline histories are utilized to train public global models.'
                },
                {
                  title: 'Granular SSO Encryption',
                  p: 'Supports corporate single-sign-on (SSO) secure workspace logins by default.'
                },
                {
                  title: 'Immutable Logging Audits',
                  p: 'Detailed trace logs are saved into persistent backend tables to trace agent decisions.'
                }
              ].map((sec) => (
                <ScrollReveal key={sec.title} variant="fade-up" duration={0.6}>
                  <div className="p-6 rounded-xl bg-white/5 space-y-3 h-full hover:bg-white/[0.08] transition-all duration-300">
                    <ShieldAlert className="w-5 h-5 text-brand-secondary" />
                    <h4 className="font-bold uppercase tracking-wider text-white">{sec.title}</h4>
                    <p className="text-gray-400 leading-normal">{sec.p}</p>
                  </div>
                </ScrollReveal>
              ))}
            </StaggerContainer>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
