import { useState } from 'react';
import { PageId } from '../types';
import { FAQS } from '../data/mockData';
import { Search, ChevronDown } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface FAQProps {
  onNavigate: (page: PageId) => void;
}

export default function FAQ({ onNavigate }: FAQProps) {
  const [search, setSearch] = useState('');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter(f => 
    f.question.toLowerCase().includes(search.toLowerCase()) ||
    f.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Block */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent text-[11px] font-bold uppercase tracking-wider mx-auto">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
              TRANSPARENT EXPLAINERS
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400 tracking-tight text-center">
              System FAQs & Operations
            </h1>
            <p className="text-gray-400 text-sm sm:text-lg max-w-xl mx-auto text-center leading-relaxed">
              Everything you need to know about model ownership costs, secure database hosting vectors, and support SLAs.
            </p>
          </div>
        </ScrollReveal>

        {/* Search Input Bar */}
        <ScrollReveal variant="fade-up" duration={0.6} delay={0.1}>
          <div className="max-w-md mx-auto flex items-center bg-white/5 border border-white/10 p-2.5 rounded-xl focus-within:border-brand-primary">
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input 
              type="text" 
              placeholder="Search questions (e.g., security, pricing, SLAs)..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-xs text-white focus:outline-none placeholder-gray-500"
            />
          </div>
        </ScrollReveal>

        {/* Accordeon lists */}
        <StaggerContainer className="space-y-4">
          {filteredFaqs.map((faq, idx) => (
            <ScrollReveal key={idx} variant="fade-up" duration={0.5}>
              <div 
                className="p-6 rounded-2xl bg-[#0b1020]/20 border border-white/5 hover:border-brand-primary/30 transition-all duration-300 text-xs sm:text-sm group"
              >
                <button
                  onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-display font-semibold text-white focus:outline-none group cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeIdx === idx ? 'transform rotate-180 text-brand-accent' : 'text-gray-500 group-hover:text-white'}`} />
                </button>

                {activeIdx === idx && (
                  <p className="mt-4 text-gray-400 leading-normal border-t border-white/5 pt-4">
                    {faq.answer}
                  </p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

      </div>
    </div>
  );
}
