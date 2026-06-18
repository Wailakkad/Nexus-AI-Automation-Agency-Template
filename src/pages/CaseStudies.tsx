import { PageId } from '../types';
import { CASE_STUDIES } from '../data/mockData';
import { ArrowRight } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface CaseStudiesProps {
  onNavigate: (page: PageId) => void;
}

export default function CaseStudies({ onNavigate }: CaseStudiesProps) {
  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Block */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-secondary">
              // DOCUMENTED EXCELLENCE
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              Our Business Transformation Records
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl leading-relaxed">
              Discover how real enterprises deployed custom autonomous agent frameworks, context indices, and fast lead scores to reclaim thousands of staff hours.
            </p>
          </div>
        </ScrollReveal>

        {/* Case Studies Lists Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CASE_STUDIES.map((cs) => (
            <ScrollReveal key={cs.id} variant="fade-up" duration={0.75}>
              <div 
                onClick={() => onNavigate('case-study-single')}
                className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 hover:border-brand-primary/30 hover:bg-white/[0.04] transition-all duration-300 glass-card flex flex-col justify-between h-[420px] cursor-pointer hover:scale-[1.01]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xxs font-mono text-brand-accent">
                    <span>{cs.client}</span>
                    <span>{cs.industry}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white line-clamp-2">{cs.title}</h3>
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{cs.shortDesc}</p>
                </div>

                <div className="border-t border-white/5 pt-6 space-y-4">
                  <div>
                    <div className="font-display font-extrabold text-4xl text-white">{cs.metric}</div>
                    <div className="text-xxs text-brand-green font-bold uppercase leading-tight mt-0.5">{cs.metricLabel}</div>
                  </div>
                  <div className="flex items-center text-xs font-semibold text-brand-accent uppercase tracking-wider">
                    Read Full Specs Breakdown
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

      </div>
    </div>
  );
}
