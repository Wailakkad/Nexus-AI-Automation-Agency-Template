import { useState } from 'react';
import { PageId } from '../types';
import { SERVICES } from '../data/mockData';
import { CheckCircle2, Bot, Target, ArrowLeft } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface ServiceSingleProps {
  onNavigate: (page: PageId) => void;
}

export default function ServiceSingle({ onNavigate }: ServiceSingleProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  
  const currentService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Navigation back selector header */}
        <ScrollReveal variant="fade-down" duration={0.6}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-8 gap-4">
            <button 
              onClick={() => onNavigate('services')}
              className="inline-flex items-center text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Solutions Catalog
            </button>

            {/* Service Dropdown Picker */}
            <div className="flex items-center space-x-3 bg-white/5 p-1 px-3 rounded-xl border border-white/10">
              <span className="text-xs text-gray-400 font-mono">Viewing Spec:</span>
              <select 
                value={selectedServiceId} 
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="bg-transparent text-xs font-bold font-display text-white border-none focus:outline-none cursor-pointer"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id} className="bg-[#050507] text-white">
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Specs Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-8">
            <ScrollReveal variant="fade-up" duration={0.8}>
              <div className="space-y-4">
                <span className="inline-flex items-center text-xs font-mono font-bold tracking-widest text-[#a78bfa] uppercase">
                  <Bot className="w-4 h-4 mr-2 text-brand-secondary" />
                  Detailed Service specifications
                </span>

                <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-none">
                  {currentService.title}
                </h1>

                <p className="text-gray-400 text-base sm:text-lg leading-relaxed pt-2">
                  {currentService.description}
                </p>
              </div>
            </ScrollReveal>

            {/* Core Features */}
            <div className="space-y-4">
              <ScrollReveal variant="fade-up" duration={0.6}>
                <h3 className="font-display font-bold text-xl text-white tracking-wide">Included Cognitive Capabilities:</h3>
              </ScrollReveal>
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentService.features.map((feat) => (
                  <ScrollReveal key={feat} variant="scale" duration={0.6}>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-start h-full">
                      <CheckCircle2 className="w-5 h-5 text-brand-green mr-3 shrink-0 opacity-85" />
                      <span className="text-xs sm:text-sm text-gray-300">{feat}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </StaggerContainer>
            </div>

            {/* Business Impact benefits */}
            <ScrollReveal variant="fade-up" duration={0.7} className="space-y-4 border-t border-white/5 pt-8">
              <div>
                <h3 className="font-display font-semibold text-xl text-white">Projected Business Outcome Map</h3>
                <ul className="space-y-3 font-mono text-xs text-gray-400 mt-4">
                  {currentService.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-left">
                      <Target className="w-4 h-4 text-brand-accent mr-2.5 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Spec Sidebar */}
          <ScrollReveal variant="fade-left" duration={0.8} delay={0.15} className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-gradient-to-b from-[#0b1020]/20 to-[#050507] border border-white/5 space-y-6">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-wider">Solution Estimates</div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-400">Implementation Timeline:</span>
                  <span className="text-sm font-bold text-white font-mono">{currentService.duration}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-400">Consulting Fee bracket:</span>
                  <span className="text-sm font-bold text-brand-green font-mono">{currentService.priceRange}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-400">Server Hosting costs:</span>
                  <span className="text-sm font-bold text-[#a78bfa] font-mono">Client direct API billed</span>
                </div>
              </div>

              {/* Delivery process steps */}
              <div className="border-t border-white/5 pt-6 space-y-4">
                <div className="text-xxs font-mono text-gray-500 uppercase tracking-widest">Handoff Delivery Protocol:</div>
                <div className="space-y-4 text-xs">
                  {currentService.process.map((step, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className="flex items-center justify-center w-5 h-5 rounded bg-brand-primary/10 border border-brand-primary/25 text-[10px] text-brand-accent font-bold mr-3 shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-gray-300 leading-tight text-left">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => onNavigate('book-call')}
                className="w-full py-4 rounded-xl bg-brand-primary hover:bg-brand-primary/80 text-xs font-bold text-white uppercase tracking-wider transition-all cursor-pointer"
              >
                Book Diagnostic Session Mapping
              </button>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </div>
  );
}
