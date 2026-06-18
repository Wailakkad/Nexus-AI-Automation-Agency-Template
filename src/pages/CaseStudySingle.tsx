import { useState } from 'react';
import { PageId } from '../types';
import { CASE_STUDIES } from '../data/mockData';
import { ArrowLeft, Check } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface CaseStudySingleProps {
  onNavigate: (page: PageId) => void;
}

export default function CaseStudySingle({ onNavigate }: CaseStudySingleProps) {
  const [selectedCsId, setSelectedCsId] = useState<string>(CASE_STUDIES[0].id);

  const currentCs = CASE_STUDIES.find(c => c.id === selectedCsId) || CASE_STUDIES[0];

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-secondary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Navigation back selector header */}
        <ScrollReveal variant="fade-down" duration={0.6}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-8 gap-4">
            <button 
              onClick={() => onNavigate('case-studies')}
              className="inline-flex items-center text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Case Studies Log
            </button>

            {/* Case Study Dropdown Picker */}
            <div className="flex items-center space-x-3 bg-white/5 p-1 px-3 rounded-xl border border-white/10">
              <span className="text-xs text-gray-400 font-mono">Viewing Spec:</span>
              <select 
                value={selectedCsId} 
                onChange={(e) => setSelectedCsId(e.target.value)}
                className="bg-transparent text-xs font-bold font-display text-white border-none focus:outline-none cursor-pointer"
              >
                {CASE_STUDIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#050507] text-white">
                    {c.client} (ICP Outcome Spec)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Content Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-8">
            <ScrollReveal variant="fade-up" duration={0.8}>
              <div className="space-y-4">
                <span className="inline-flex items-center text-xs font-mono font-bold tracking-widest text-brand-primary uppercase">
                  // CLIENT IMPACT AUDIT REPORT
                </span>

                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tighter">
                  {currentCs.title}
                </h1>
              </div>
            </ScrollReveal>

            {/* Core Metrics Highlight */}
            <ScrollReveal variant="scale" duration={0.7} delay={0.1}>
              <div className="p-6 rounded-2xl bg-brand-primary/5 border border-brand-primary/25 flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-gray-500 uppercase">Operational Gain achieved:</span>
                  <p className="text-4xl font-extrabold text-white font-display mt-1">{currentCs.metric}</p>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-[#10b981]/15 text-[10px] font-bold text-brand-green uppercase">
                    Audited & Approved
                  </span>
                  <p className="text-xxs text-gray-400 mt-2">{currentCs.metricLabel}</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Challenge & Solution Blocks */}
            <div className="space-y-6">
              <ScrollReveal variant="fade-up" duration={0.6}>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl text-white">The Operational Challenge:</h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{currentCs.challenge}</p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" duration={0.6}>
                <div className="space-y-2 border-t border-white/5 pt-6">
                  <h3 className="font-display font-bold text-xl text-white">Our Cognitive Integration Solutions:</h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{currentCs.solution}</p>
                </div>
              </ScrollReveal>
            </div>

            {/* Technical delivery steps timeline */}
            <div className="space-y-6 border-t border-white/5 pt-8">
              <ScrollReveal variant="fade-up" duration={0.6}>
                <h3 className="font-display font-semibold text-xl text-white">Delivery Process & Milestones</h3>
              </ScrollReveal>
              <StaggerContainer className="space-y-6">
                {currentCs.process.map((step, idx) => (
                  <ScrollReveal key={idx} variant="fade-up" duration={0.5}>
                    <div className="flex">
                      <div className="flex flex-col items-center mr-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-brand-accent shrink-0">
                          0{idx + 1}
                        </div>
                        {idx < currentCs.process.length - 1 && (
                          <div className="w-[1px] bg-white/10 flex-1 my-2" />
                        )}
                      </div>
                      <div className="py-1 text-left">
                        <p className="text-xs sm:text-sm text-gray-300 font-semibold leading-normal">{step}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </StaggerContainer>
            </div>
          </div>

          {/* Sidebar Spec Details */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Technic used */}
            <ScrollReveal variant="fade-left" duration={0.8} delay={0.15}>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                <div className="text-xxs font-mono text-gray-500 uppercase tracking-widest">Technologies Implemented:</div>
                <div className="flex flex-wrap gap-2">
                  {currentCs.technology.map((tech) => (
                    <span key={tech} className="text-xxs font-mono px-3 py-1 bg-white/5 rounded border border-white/5 text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Documented Business Impacts list */}
            <ScrollReveal variant="fade-left" duration={0.8} delay={0.25}>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                <div className="text-xxs font-mono text-gray-500 uppercase tracking-widest">Audited Corporate Returns:</div>
                <ul className="space-y-3">
                  {currentCs.businessImpact.map((impact, idx) => (
                    <li key={idx} className="flex items-start text-xs text-gray-300">
                      <Check className="w-4 h-4 text-brand-green mr-2.5 shrink-0" />
                      <span>{impact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Client Testimony quotation */}
            <ScrollReveal variant="scale" duration={0.8} delay={0.3}>
              <div className="p-6 rounded-2xl bg-brand-secondary/5 border border-brand-secondary/20 space-y-4 relative">
                <p className="text-xs text-gray-300 italic leading-relaxed">
                  "{currentCs.testimonial.quote}"
                </p>
                <div className="flex items-center space-x-3 border-t border-white/5 pt-4">
                  <img 
                    src={currentCs.testimonial.avatar} 
                    alt={currentCs.testimonial.author}
                    className="w-8 h-8 rounded-full object-cover filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h6 className="text-xxs font-bold text-white uppercase tracking-wider">{currentCs.testimonial.author}</h6>
                    <p className="text-[10px] text-gray-500 mt-0.5">{currentCs.testimonial.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>

        </div>

      </div>
    </div>
  );
}
