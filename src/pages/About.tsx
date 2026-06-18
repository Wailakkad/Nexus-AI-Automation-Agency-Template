import { PageId } from '../types';
import { Cpu, Award, ShieldCheck } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface AboutProps {
  onNavigate: (page: PageId) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const teamMembers = [
    {
      name: 'Elena Petrov',
      role: 'Head of Automation Architecture',
      bio: 'Ex-Mckinsey Solutions Lead, Elena specializes in mapping legacy billing databases to state machine cognitive workflows.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200'
    },
    {
      name: 'Dr. Aaron Chen',
      role: 'Principal Neural Engineer',
      bio: 'Aaron has a PhD in Distributed AI Systems. He directs our hybrid dense-sparse context chunking research.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Director of Security & Quality Assurance',
      bio: 'Sarah ensures all autonomous agent execution chains comply with strict federal financial and health data guidelines.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200'
    }
  ];

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Header Block with high-end scroll element */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#38bdf8]">
              // OUR ORIGIN & STATEMENT
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-white tracking-tight">
              We Build Cognitive Neural Infrastructures
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl leading-relaxed">
              Nexus was established in 2024 to solve a critical corporate issue: the massive data-entry and cognitive bottleneck in traditional back-office operations. We design autonomous workflows that redirect talented human brains toward pure strategy.
            </p>
          </div>
        </ScrollReveal>

        {/* Pillars Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-white/5 py-16">
          {[
            {
              title: 'Absolute Security Always',
              desc: 'Your corporate data represents your crown jewels. We configure air-gapped systems and never use client data for public model training.',
              icon: ShieldCheck,
              color: 'text-brand-green'
            },
            {
              title: 'Self-Correcting Architectures',
              desc: 'We do not build simple APIs. Our state graph agents inspect execution traces and resolve timeouts autonomously.',
              icon: Cpu,
              color: 'text-brand-primary'
            },
            {
              title: 'Real Quantifiable Payback',
              desc: 'Every system we construct runs behind custom telemetry consoles, measuring exact human labor redirected back to revenue creation.',
              icon: Award,
              color: 'text-[#e9d5ff]'
            }
          ].map((pillar) => (
            <ScrollReveal key={pillar.title} variant="fade-up" duration={0.6}>
              <div className="space-y-4">
                <pillar.icon className={`w-8 h-8 ${pillar.color}`} />
                <h3 className="font-display font-semibold text-xl text-white">{pillar.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{pillar.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

        {/* Founder Biographies */}
        <div className="space-y-12">
          <ScrollReveal variant="fade-up" duration={0.6}>
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-brand-secondary">THE EXPERT ARCHITECT COUNCILS</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">Meet Our Principal Designers</h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <ScrollReveal key={member.name} variant="scale" duration={0.7}>
                <div className="p-8 rounded-2xl bg-white/5 border border-white/5 space-y-6 h-full hover:border-brand-primary/30 hover:bg-white/[0.07] transition-all duration-300">
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover filter brightness-90 border border-white/15"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-lg text-white">{member.name}</h4>
                    <p className="text-xs text-brand-accent font-mono">{member.role}</p>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>

        {/* Final CTA Block */}
        <ScrollReveal variant="scale" duration={0.8}>
          <div className="p-12 rounded-2xl bg-brand-primary/5 border border-brand-primary/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="font-display font-bold text-2xl text-white">Want to join or partner?</h3>
              <p className="text-xs text-gray-400">Our client queues fill up quickly each quarter, let’s schedule a diagnostic session today.</p>
            </div>
            <button 
              onClick={() => onNavigate('book-call')}
              className="px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-primary/80 text-xs font-bold text-white transition-all whitespace-nowrap cursor-pointer active:scale-95"
            >
              Meet the Solutions Director
            </button>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
