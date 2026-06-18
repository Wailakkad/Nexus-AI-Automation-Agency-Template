import { PageId } from '../types';
import { SERVICES } from '../data/mockData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface ServicesProps {
  onNavigate: (page: PageId) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-secondary/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-brand-primary uppercase">
              // SOLUTIONS CATALOG v4.0
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              Comprehensive Automation Services
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              We provide production-ready solutions structured into 6 critical operational categories. Every deployment includes complete custom logging consoles, compliance safety evaluations, and dedicated support.
            </p>
          </div>
        </ScrollReveal>

        {/* Matrix Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv) => (
            <ScrollReveal key={srv.id} variant="fade-up" duration={0.75}>
              <div 
                className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 hover:border-brand-primary/30 hover:bg-white/[0.04] transition-all duration-300 glass-card space-y-6 flex flex-col justify-between h-full hover:scale-[1.01]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xxs font-mono text-brand-accent uppercase bg-white/5 px-2.5 py-1 rounded">
                      {srv.duration}
                    </span>
                    <span className="text-xs font-bold text-brand-green">{srv.priceRange}</span>
                  </div>
                  
                  <h3 className="font-display font-bold text-2xl text-white">{srv.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">{srv.description}</p>
                  
                  <div className="border-t border-white/5 pt-4 space-y-2">
                    <div className="text-xxs font-mono text-gray-400 uppercase tracking-widest">Key Cognitive Tools:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {srv.features.slice(0, 4).map((f) => (
                        <div key={f} className="flex items-center text-xs text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-brand-green mr-2 shrink-0 opacity-85" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => onNavigate('service-single')}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#7c3aed] hover:text-white transition-colors cursor-pointer"
                  >
                    Configure Single Service Template
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

      </div>
    </div>
  );
}
