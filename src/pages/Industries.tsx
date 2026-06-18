import { PageId } from '../types';
import { Truck, Briefcase, FileText, ShoppingCart } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface IndustriesProps {
  onNavigate: (page: PageId) => void;
}

export default function Industries({ onNavigate }: IndustriesProps) {
  const industries = [
    {
      title: 'Logistics & Supply Chain',
      icon: Truck,
      impact: 'Dispatch delay reduced by 92%',
      desc: 'Autonomous neural dispatch workers read carrier sheets, scrape weigh-bridge records, verify billing matrices, and trigger delivery webhooks instantly.'
    },
    {
      title: 'Financial Technology (FinTech)',
      icon: Briefcase,
      impact: '72% tickets self-resolved',
      desc: 'Context-aware knowledge base RAG queries global federal compliance logs to answers user queries with detailed, accurate citation backlinks.'
    },
    {
      title: 'Enterprise B2B Software',
      icon: FileText,
      impact: '4.8x higher booked meetings',
      desc: 'Enriches lead profiles with firmographic metadata scrapers immediately upon sign-ups. Auto-assigns SDR calendars.'
    },
    {
      title: 'Global eCommerce Networks',
      icon: ShoppingCart,
      impact: 'Zero transcription errors',
      desc: 'Synchronizes disparate inventory levels, reads receipt payloads, logs transactions into accounting ledgers automatically.'
    }
  ];

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-secondary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title Block */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-accent">
              // COMPREHENSIVE LANDSCAPE
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight">
              Tailored Industry Solutions
            </h1>
            <p className="text-gray-400 text-lg sm:text-lg leading-relaxed">
              Every vertical experiences distinct operational bottlenecks. Rather than using generic templates, we deeply audit compliance regulations and construct custom, secure tools.
            </p>
          </div>
        </ScrollReveal>

        {/* Industries Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {industries.map((ind) => (
            <ScrollReveal key={ind.title} variant="fade-up" duration={0.7}>
              <div className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 space-y-6 h-full hover:border-[#7c3aed]/20 hover:bg-[#0b1020]/30 transition-all duration-300 hover:scale-[1.01]">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center border border-brand-primary/25">
                    <ind.icon className="w-6 h-6 text-brand-primary" />
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-green bg-white/5 py-1 px-2.5 rounded">
                    {ind.impact}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-2xl text-white">{ind.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{ind.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

        {/* Handoff final CTA block */}
        <ScrollReveal variant="scale" duration={0.8}>
          <div className="p-12 rounded-2xl bg-brand-primary/5 border border-brand-primary/20 flex flex-col items-center justify-between md:flex-row gap-6">
            <div className="space-y-1">
              <h4 className="font-display font-bold text-xl text-white">Don’t see your exact industry listed?</h4>
              <p className="text-xs text-gray-400">Our solutions team regularly audits custom databases for private medical, aerospace, and energy providers.</p>
            </div>
            <button 
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 rounded-xl bg-brand-primary hover:bg-brand-primary/80 text-xs font-semibold text-white uppercase tracking-wider whitespace-nowrap cursor-pointer active:scale-95"
            >
              Request Custom Industry Specs
            </button>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
