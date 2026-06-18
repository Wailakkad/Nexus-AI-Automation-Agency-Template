import { PageId } from '../types';
import { PRICING_PLANS } from '../data/mockData';
import { CheckCircle2 } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface PricingProps {
  onNavigate: (page: PageId) => void;
}

export default function Pricing({ onNavigate }: PricingProps) {
  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Title Block */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-secondary">
              // DETAILED ENGAGEMENT MODELS
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight">
              Clear Corporate Pricing & Retainers
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Choose from fixed implementation setup brackets or ongoing partner retention agreements. No hidden fees, no opaque markup. Standard systems are 100% cloud owned by you.
            </p>
          </div>
        </ScrollReveal>

        {/* Pricing Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan) => (
            <ScrollReveal key={plan.name} variant="scale" duration={0.75}>
              <div 
                className={`p-8 rounded-2xl border relative flex flex-col justify-between h-full hover:scale-[1.01] transition-all duration-300 ${plan.popular ? 'bg-gradient-to-b from-[#12182d] to-[#070913] border-brand-primary/50 shadow-2xl' : 'bg-[#0b1020]/20 border-white/5'}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-brand-primary text-[10px] font-bold text-white tracking-widest rounded-full uppercase scale-[0.9] sm:scale-100 whitespace-nowrap shadow-md z-10 animate-bounce">
                    Flagship Deliverable
                  </span>
                )}
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">{plan.name}</h3>
                    <p className="text-xs text-gray-400 mt-2 min-h-8">{plan.description}</p>
                  </div>

                  <div className="border-y border-white/5 py-4">
                    <div className="flex items-baseline">
                      <span className="text-white font-extrabold text-4xl font-display">
                        ${plan.price}
                      </span>
                      <span className="text-gray-500 font-semibold text-xs ml-2">
                        / {plan.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-brand-green mr-2.5 shrink-0 opacity-80" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => onNavigate('book-call')}
                    className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${plan.popular ? 'bg-brand-primary hover:bg-brand-primary/80 text-white shadow-lg shadow-brand-primary/10' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                  >
                    {plan.ctaText}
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
