import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, MessageSquare, Zap, Users, Filter, FileText, 
  ArrowRight, Sparkles, Star, ChevronDown, CheckCircle2, 
  Cpu, Activity, Play, Plus, Clock, Terminal, Globe, Award, Brain,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { PageId } from '../types';
import { SERVICES, CASE_STUDIES, PRICING_PLANS } from '../data/mockData';
import ScrollReveal from '../components/ScrollReveal';

interface HomeProps {
  onNavigate: (page: PageId) => void;
  // Options to toggle variant styles in real-time
  heroVariant: 'linear' | 'ambient' | 'grid';
  servicesLayout: 'bento' | 'cards' | 'tabs';
  caseStudyLayout: 'featured' | 'timeline' | 'grid';
}

export default function Home({ onNavigate, heroVariant, servicesLayout, caseStudyLayout }: HomeProps) {
  // Simulator State
  const [employeesInput, setEmployeesInput] = useState<number>(12);
  const [avgHourlyWage, setAvgHourlyWage] = useState<number>(35);
  const [manualHoursOffset, setManualHoursOffset] = useState<number>(15); // hours saved/week per employee
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);

  const monthlyHoursSaved = employeesInput * manualHoursOffset * 4;
  const monthlySavings = monthlyHoursSaved * avgHourlyWage;
  const annualSavings = monthlySavings * 12;

  // Active step in the workflow preview
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);

  const workflowSteps = [
    {
      title: 'Payload Ingest',
      agent: 'Ingestion Agent V3',
      action: 'Form submitted on website: Lead "Alex (AeroTech)" registers in CRM.',
      log: 'INGEST: payload verified. Source: HTTPS_POST. Fit rating: HIGH.'
    },
    {
      title: 'Contact Enrichment',
      agent: 'Enrichment Neural Worker',
      action: 'Scrapes LinkedIn and Apollo API for AeroTech corporate metrics.',
      log: 'SCRAPE: Founder role confirmed. Employees: 230. Revenue: $45M. Match ICP.'
    },
    {
      title: 'Context Summary',
      agent: 'Summary Cognition Matrix',
      action: 'Generates customized pre-meeting briefing for Account Executives.',
      log: 'BRIEFING: AeroTech wants to automate compliance workflows. Competitor threat: low.'
    },
    {
      title: 'Dynamic Routing & Alert',
      agent: 'Slack Notification Daemon',
      action: 'Schedules high-priority meeting invite and triggers SDR Slack notification.',
      log: 'ROUTE: SDR Calendar loaded. Slack webhook issued to #sales-alerts.'
    }
  ];

  return (
    <div className="relative pt-20 overflow-hidden bg-[#050507]">
      
      {/* ----------------- 1. HERO VARIANTS ----------------- */}
      <AnimatePresence mode="wait">
        {heroVariant === 'linear' && (
          <motion.section 
            key="hero-linear"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="relative py-24 md:py-36 px-4 sm:px-6 lg:px-8 text-center"
          >
            {/* Background video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              style={{ objectPosition: 'center 70%' }}
            >
              <source src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1781813187/hero_back.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/5 via-[#050507]/15 to-[#050507]/80 pointer-events-none" />
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] ambient-glow-1 pointer-events-none opacity-40" />
            <div className="absolute fill-grid top-0 left-0 w-full h-full pixel-grid pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                </span>
                The Flagship Template for AI Automation Agencies
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.05] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-400">
                Deploy <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(37,99,255,0.2)] font-black">Autonomous Intelligence</span> Deep Into Enterprise
              </h1>

              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                We design and engineer bespoke self-improving cognitive agent workflows, knowledge RAG networks, and custom CRM scrapers to make scaling seamless.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button 
                  onClick={() => onNavigate('book-call')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-primary text-sm font-semibold text-white shadow-lg hover:bg-brand-primary/80 transition-all active:scale-98"
                >
                  Book 1-on-1 Strategy Session
                </button>
                <button 
                  onClick={() => onNavigate('services')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 text-sm font-semibold text-white border border-white/10 hover:bg-white/10 transition-all"
                >
                  Explore Capabilities
                </button>
              </div>
            </div>
          </motion.section>
        )}

        {heroVariant === 'ambient' && (
          <motion.section 
            key="hero-ambient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative py-32 md:py-44 px-4 sm:px-6 lg:px-8 overflow-hidden"
          >
            {/* Background video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              style={{ objectPosition: 'center 70%' }}
            >
              <source src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1781813187/hero_back.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/5 via-[#050507]/15 to-[#050507]/80 pointer-events-none" />
            {/* Cosmic style design */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] ambient-glow-2 pointer-events-none" />
            <div className="absolute inset-0 bg-transparent pixel-grid-animate opacity-40" />

            <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3  py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                  </span>
                  SYSTEM READY — STACK v4.0.0
                </div>
                <h1 className="font-display font-extrabold text-5xl md:text-6xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400 leading-none">
                  AI EMPLOYEES THAT <span className="underline decoration-[#7c3aed] underline-offset-8">NEVER SLEEP</span>.
                </h1>
                <p className="text-gray-400 text-base md:text-lg max-w-lg leading-relaxed">
                  Bridge the execution chasm. Connect all your custom corporate software products with our state-of-the-art multi-modal LLM workflows and persistent memory pipelines.
                </p>
                <div className="flex gap-4 pt-2">
                  <button 
                    onClick={() => onNavigate('book-call')}
                    className="px-6 py-3 rounded-xl bg-[#7c3aed] hover:bg-[#7c3aed]/80 text-sm font-bold text-white transition-all shadow-[0_0_30px_rgba(124,58,237,0.4)]"
                  >
                    Deploy Autonomous Systems Now
                  </button>
                </div>
              </div>

              {/* Graphical Visualizer Container */}
              <div className="relative p-6 rounded-2xl border border-white/10 bg-[#0b1020]/40 backdrop-blur-xl shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xxs font-mono text-gray-500">nexus_core_monitor.sh</span>
                </div>
                <div className="space-y-3 font-mono text-xs text-left">
                  <div className="text-gray-400">&gt; npm run start:agent-cluster</div>
                  <div className="text-teal-400">[SYSTEM] Deploying 8 cognitive nodes securely...</div>
                  <div className="text-brand-accent">[AGENTS] Operational memory layer persistence: ONLINE</div>
                  <div className="text-white flex items-center justify-between">
                    <span>Active CRM webhook polling state:</span>
                    <span className="text-brand-green font-bold animate-pulse">● FEED ACTIVE</span>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5 text-[11px] leading-relaxed text-gray-400">
                    Routing incoming inquiries through Vector Store RAG compliance buffers... done in 22ms. Hallucination assessment score: 0.00.
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {heroVariant === 'grid' && (
          <motion.section 
            key="hero-grid"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="relative py-24 md:py-36 px-4 sm:px-6 lg:px-8 text-center"
          >
            {/* Background video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              style={{ objectPosition: 'center 70%' }}
            >
              <source src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1781813187/hero_back.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/5 via-[#050507]/15 to-[#050507]/80 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#2563ff]/10 to-transparent pointer-events-none" />
            <div className="max-w-5xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-2 px-3  py-1.5 rounded-full bg-[#a78bfa]/10 border border-[#a78bfa]/20 text-[#a78bfa] text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a78bfa] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a78bfa]"></span>
                </span>
                ENTERPRISE WORKFLOW CONSULTANCIES
              </span>
              <h1 className="font-display font-light text-5xl sm:text-7xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400">
                Bespoke Software <span className="font-semibold text-brand-primary drop-shadow-[0_0_15px_rgba(37,99,255,0.25)]">Automations</span>
              </h1>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">
                No standard builders, no templates, no compromises. We write custom microservices integrating global AI endpoints securely for private corporations.
              </p>
              <div className="pt-6">
                <button 
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 rounded-xl bg-white text-gray-900 hover:bg-gray-200 text-sm font-bold transition-all"
                >
                  Contact Our Architect Council
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ----------------- 2. TRUSTED BY LOGOS ----------------- */}
      <section className="py-12 border-y border-white/5 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-8">
            Orchestrating workflows at elite-level global organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 opacity-40 hover:opacity-70 transition-opacity duration-300">
            <span className="font-display font-medium text-lg tracking-wider text-white">stripe</span>
            <span className="font-display font-semibold text-xl text-white">VERCEL</span>
            <span className="font-display font-bold text-lg text-white">linear<span className="text-brand-accent">.</span></span>
            <span className="font-display font-semibold text-lg text-white">openai</span>
            <span className="font-display font-light text-xl tracking-tight text-white">CHRONOS</span>
          </div>
        </div>
      </section>

      {/* ----------------- 3. BUSINESS PROBLEMS MATRIX ----------------- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
        {/* Subtle grid backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

        {/* Dynamic header: Left column has badge + heading; Right column has description + CTA button */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 relative z-10 text-left">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/20 text-[#f43f5e] text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5" />
                01 // OPERATIONS INTEGRITY MATRIX
              </div>
              <h2 className="font-display font-light text-4xl sm:text-5xl text-white tracking-tight leading-tight">
                Traditional operations <br className="hidden sm:inline" />
                are <span className="font-serif italic font-light text-[#f43f5e] drop-shadow-[0_0_15px_rgba(244,63,94,0.15)]">leaking revenue.</span>
              </h2>
            </div>
            <div className="max-w-md space-y-6">
              <p className="text-gray-400 text-sm leading-relaxed">
                Without reliable AI workflows and modern API channels, enterprise personnel spend countless prime billable hours executing repetitive, manual processes.
              </p>
              <div>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-full bg-[#050507] hover:bg-white/5 border border-white/10 text-white hover:border-white/20 text-xs font-mono font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.8)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  Analyze Workflows
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetric Bento-style layout mirroring reference structure */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">

          {/* CARD 1: Minimalist, Tall, Spans 1 column on md */}
          <div className="group relative rounded-[2rem] border border-white/5 bg-[#0b1020]/15 hover:bg-[#0b1020]/30 p-8 flex flex-col justify-between h-[460px] transition-all duration-500 hover:border-[#f43f5e]/30 shadow-2xl overflow-hidden text-left">
            {/* Giant Faint Numerical Accent */}
            <div className="font-display font-light text-8xl text-white/[0.02] group-hover:text-white/[0.04] absolute top-8 left-8 select-none pointer-events-none transition-all duration-500">
              01.
            </div>

            {/* Subtle background glow */}
            <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-[#f43f5e]/5 filter blur-[30px] group-hover:bg-[#f43f5e]/10 duration-500 transition-all pointer-events-none" />

            {/* Top Area: Empty for architectural negative space, letting numerical index breathe */}
            <div className="h-10" />

            {/* Bottom Content Area */}
            <div className="space-y-5">
              {/* Custom styled category icon */}
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#f43f5e] group-hover:scale-110 duration-500 transition-transform">
                <Clock className="w-5 h-5" />
              </div>

              <div>
                <h3 className="font-display font-semibold text-lg text-white group-hover:text-[#f43f5e] transition-colors duration-300">
                  Manual Dispatch Latency
                </h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                  Incoming jobs or customer tasks wait for hours in un-analyzed buffers for manual back-office sorting and validation.
                </p>
              </div>

              {/* Dynamic Solution Mini-Indicator */}
              <div className="pt-4 border-t border-white/5 space-y-1">
                <div className="text-[10px] font-mono font-bold text-[#f43f5e] uppercase tracking-wider">Nexus Solution</div>
                <p className="text-[11px] text-gray-500">Instant validation & webhook trigger routing.</p>
              </div>

              {/* Metric Divider at Base */}
              <div className="pt-3 flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                <span>Impact:</span>
                <span className="text-[#f43f5e] font-bold">-92% Delay</span>
              </div>
            </div>
          </div>

          {/* CARD 2: CENTERPIECE FEATURED WIDE CARD - Spans 2 columns on md */}
          <div className="group relative rounded-[2rem] border border-white/11 bg-[#0b1020]/25 hover:bg-[#0b1020]/45 p-8 flex flex-col justify-between h-[460px] md:col-span-2 transition-all duration-500 hover:border-brand-primary/40 shadow-2xl overflow-hidden text-left">
            {/* Giant Faint Numerical Accent */}
            <div className="font-display font-light text-8xl text-white/[0.015] group-hover:text-white/[0.035] absolute top-8 right-8 select-none pointer-events-none transition-all duration-500">
              02.
            </div>

            {/* UPPER PORTION: Gorgeous animated mesh and waves visual matching reference image */}
            <div className="relative h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0c132c] to-[#040713] border border-white/5 flex items-center justify-center">
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:12px_12px] opacity-60 pointer-events-none" />
              
              {/* Glowing decorative light sources */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-brand-primary/10 blur-[40px] animate-pulse pointer-events-none" />
              <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-[#a78bfa]/10 blur-[30px] pointer-events-none" />

              {/* Inline vector wave representations mimicking the high-end artwork of the reference screenshot */}
              <svg className="absolute inset-0 w-full h-full text-brand-primary/30" viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-50 110 C 100 160, 200 60, 450 110" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                <path d="M-50 100 C 110 130, 210 50, 450 120" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M-50 90 C 130 110, 190 70, 450 130" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
                <path d="M-50 120 C 80 140, 240 40, 450 90" stroke="url(#gradient-accent)" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                
                <defs>
                  <linearGradient id="gradient-accent" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Futuristic coordinate / scanner elements */}
              <div className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest text-[#a78bfa] opacity-60 bg-black/40 px-2 py-0.5 rounded-full border border-white/5">
                Target: Lead_Enrichment
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-[8px] text-gray-500 tracking-wider">
                COGNITION_ONLINE // 94.2% ACCURACY
              </div>
            </div>

            {/* LOWER PORTION: Informational Content */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent group-hover:scale-110 duration-500 transition-transform">
                  <Users className="w-4 h-4" />
                </div>
                <h3 className="font-display font-semibold text-xl text-white group-hover:text-brand-accent transition-colors duration-300">
                  Fragmented CRM Leads
                </h3>
              </div>
              
              <p className="text-gray-400 text-xs leading-relaxed">
                Leads register but remain empty. Sales pipelines approach lucrative accounts blind without enriched professional details, company telemetry records, or background decision maps.
              </p>

              {/* Metric Divider at Base */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
                  Continuous Enrichment Path:
                </span>
                <span className="text-brand-green font-bold">4.8x Higher Conversions</span>
              </div>
            </div>
          </div>

          {/* CARD 3: Minimalist, Tall, Spans 1 column on md */}
          <div className="group relative rounded-[2rem] border border-white/5 bg-[#0b1020]/15 hover:bg-[#0b1020]/30 p-8 flex flex-col justify-between h-[460px] transition-all duration-500 hover:border-brand-accent/30 shadow-2xl overflow-hidden text-left">
            {/* Giant Faint Numerical Accent */}
            <div className="font-display font-light text-8xl text-white/[0.02] group-hover:text-white/[0.04] absolute top-8 left-8 select-none pointer-events-none transition-all duration-500">
              03.
            </div>

            {/* Subtle background glow */}
            <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-[#10b981]/5 filter blur-[30px] group-hover:bg-[#10b981]/10 duration-500 transition-all pointer-events-none" />

            {/* Top Area: Empty for architectural negative space */}
            <div className="h-10" />

            {/* Bottom Content Area */}
            <div className="space-y-5">
              {/* Custom styled category icon */}
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-green group-hover:scale-110 duration-500 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>

              <div>
                <h3 className="font-display font-semibold text-lg text-white group-hover:text-brand-green transition-colors duration-300">
                  Exorbitant Support Fees
                </h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                  Paying high retainers to offshore customer centers copying and pasting generic, dry instructions directly from unstructured manuals.
                </p>
              </div>

              {/* Dynamic Solution Mini-Indicator */}
              <div className="pt-4 border-t border-white/5 space-y-1">
                <div className="text-[10px] font-mono font-bold text-brand-green uppercase tracking-wider">Nexus Solution</div>
                <p className="text-[11px] text-gray-500">Citational custom RAG engines answering queries.</p>
              </div>

              {/* Metric Divider at Base */}
              <div className="pt-3 flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                <span>Impact:</span>
                <span className="text-brand-green font-bold">72% Self-Resolution</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ----------------- 4. SERVICES LAYOUT VARIANTS ----------------- */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-gradient-to-b from-[#050507] via-[#070913]/40 to-[#050507] relative overflow-hidden">
        {/* Subtle premium background glow spots */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/10 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-brand-secondary/5 rounded-full filter blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[#38bdf8] text-xs font-mono font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-[#38bdf8] animate-pulse" />
                02 // CAPABILITIES MATRIX
              </span>
              <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                Six modules programmed to <br />
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-primary to-[#10b981]">scale infinite performance</span>
              </h2>
            </div>
            <button 
              onClick={() => onNavigate('services')}
              className="group inline-flex items-center gap-2 text-sm font-mono font-bold text-white uppercase tracking-widest bg-white/5 hover:bg-white/10 px-6 py-3 rounded-full border border-white/10 transition-all duration-300 select-none"
            >
              See detailed maps
              <ArrowRight className="w-4 h-4 text-brand-accent group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {servicesLayout === 'bento' && (
              <motion.div 
                key="services-bento"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 md:grid-cols-6 gap-6 lg:gap-8"
              >
                {/* Bento Item 1: Large AI Agents */}
                <div 
                  onClick={() => onNavigate('service-single')}
                  className="md:col-span-4 p-8 sm:p-10 rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent relative overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.01] hover:border-brand-primary/30 hover:shadow-[0_20px_50px_rgba(59,130,246,0.1)] flex flex-col justify-between min-h-[340px]"
                >
                  {/* Absolute video background loop */}
                  <div className="absolute right-0 top-0 w-full sm:w-1/2 h-full opacity-15 sm:opacity-25 pointer-events-none group-hover:scale-105 transition-all duration-1000 ease-out">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover animate-pulse"
                    >
                      <source src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1781782235/Animate_image_for_website_backgr__202606181303.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-transparent to-transparent hidden sm:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] to-transparent block sm:hidden" />
                  </div>

                  <div className="relative z-10 space-y-6 text-left max-w-lg">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-inner">
                      <Bot className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-2xl text-white mb-3">Autonomous AI Agent Architectures</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Custom self-correcting cognitive loop system operations utilizing detailed tool-calling arrays. These digital workers persist memory states across runs to act as permanent corporate workforce multipliers.
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-[#38bdf8]">Tool Use APIs</span>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-[#38bdf8]">Self-Evaluation Loops</span>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-[#38bdf8]">JSON Output Verification</span>
                  </div>
                </div>

                {/* Bento Item 2: RAG Cognitive Chatbots */}
                <div 
                  onClick={() => onNavigate('service-single')}
                  className="md:col-span-2 p-8 rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent relative overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.01] hover:border-brand-secondary/30 hover:shadow-[0_20px_50px_rgba(167,139,250,0.1)] flex flex-col justify-between min-h-[340px]"
                >
                  <div className="absolute inset-0 pointer-events-none group-hover:scale-110 transition-transform duration-1000 ease-out">
                    <img 
                      src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1781808128/509891989084064999.jpg" 
                      alt="Cognitive RAG Systems background" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent" />
                  </div>

                  <div className="relative z-10 space-y-4 text-left">
                    <div className="w-12 h-12 rounded-xl bg-brand-secondary/10 border border-brand-secondary/20 flex items-center justify-center text-brand-secondary shadow-inner">
                      <MessageSquare className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                    </div>
                    <h3 className="font-display font-medium text-xl text-white">Cognitive RAG Systems</h3>
                    <p className="text-white text-xs leading-relaxed">
                      Zero-hallucination semantic query databases with strict metadata isolates and complete document citation verification structures.
                    </p>
                  </div>

                  <div className="relative z-10 text-[10px] font-mono text-brand-secondary flex items-center gap-1.5 pt-4">
                    <span>99.2% RECALL ACCURACY</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-pulse" />
                  </div>
                </div>

                {/* Bento Item 3: Workflow Automation */}
                <div 
                  onClick={() => onNavigate('service-single')}
                  className="md:col-span-2 p-8 rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent relative overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.01] hover:border-[#f59e0b]/30 hover:shadow-[0_20px_50px_rgba(245,158,11,0.05)] flex flex-col justify-between min-h-[340px]"
                >
                  <div className="absolute inset-0 pointer-events-none group-hover:scale-110 transition-transform duration-1000 ease-out">
                    <img 
                      src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1781808128/509891989084064999.jpg" 
                      alt="Connected SaaS Integrations background" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent" />
                  </div>

                  <div className="relative z-10 space-y-4 text-left">
                    <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b] shadow-inner">
                      <Zap className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="font-display font-medium text-xl text-white">Connected SaaS Integrations</h3>
                    <p className="text-white text-xs leading-relaxed">
                      Connecting dislocated CRM platforms, forms, and enterprise systems via durable custom server webhooks and automatic failover structures.
                    </p>
                  </div>

                  <div className="relative z-10 text-[10px] font-mono text-[#f59e0b] flex items-center gap-1.5 pt-4">
                    <span>ZERO LOSS ROUTING</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] animate-pulse" />
                  </div>
                </div>

                {/* Bento Item 4: Large CRM Automation & Lead Scraper */}
                <div 
                  onClick={() => onNavigate('service-single')}
                  className="md:col-span-4 p-8 sm:p-10 rounded-[2rem] border border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent relative overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.01] hover:border-brand-primary/30 hover:shadow-[0_20px_50px_rgba(59,130,246,0.1)] flex flex-col justify-between min-h-[340px]"
                >
                  <div className="absolute right-0 top-0 w-full sm:w-1/2 h-full opacity-15 sm:opacity-25 pointer-events-none group-hover:scale-105 transition-all duration-1000 ease-out">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover animate-pulse"
                    >
                      <source src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1781782235/Animate_image_for_website_backgr__202606181303.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-transparent to-transparent hidden sm:block" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] to-transparent block sm:hidden" />
                  </div>

                  <div className="relative z-10 space-y-6 text-left max-w-lg">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-inner">
                      <Users className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-2xl text-white mb-3">Lead Qualification & CRM Engines</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Instantly score newly submitted leads, query proprietary search databases for organizational charts, output Slack alerts, and prompt personal executive outreach summaries in minutes.
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-[#38bdf8]">Automatic Enriched Data</span>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-[#38bdf8]">ICP Fit Validation</span>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10 text-[#38bdf8]">Segment Routing</span>
                  </div>
                </div>
              </motion.div>
            )}

            {servicesLayout === 'cards' && (
              <motion.div 
                key="services-cards"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {SERVICES.map((srv, idx) => {
                  const imagesList = [
                    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400&h=250",
                    "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=400&h=250",
                    "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=400&h=250",
                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=250",
                    "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=400&h=250",
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400&h=250"
                  ];
                  return (
                    <div 
                      key={srv.id}
                      onClick={() => onNavigate('service-single')}
                      className="rounded-[2rem] border border-white/5 bg-gradient-to-b from-[#0e1324]/30 to-[#050507] hover:from-[#111933]/40 hover:to-[#050507] hover:scale-[1.02] hover:border-brand-primary/20 hover:shadow-[0_20px_50px_rgba(59,130,246,0.08)] cursor-pointer overflow-hidden transition-all duration-500 flex flex-col group text-left"
                    >
                      {/* Top banner image */}
                      <div className="h-44 relative overflow-hidden bg-black/40">
                        <img 
                          src={imagesList[idx % imagesList.length]} 
                          alt={srv.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1324]/90 to-transparent" />
                        
                        {/* Floating Icon */}
                        <div className="absolute bottom-4 left-6 w-10 h-10 rounded-xl bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center text-[#38bdf8] backdrop-blur-md">
                          <Cpu className="w-4.5 h-4.5 group-hover:scale-110 transition-all" />
                        </div>
                      </div>

                      <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                        <div>
                          <h3 className="font-display font-medium text-xl text-white group-hover:text-brand-accent transition-colors mb-2.5">{srv.title}</h3>
                          <p className="text-gray-400 text-xs leading-relaxed">{srv.shortDesc}</p>
                        </div>
                        <ul className="space-y-2 text-[11px] text-gray-300 border-t border-white/5 pt-4">
                          {srv.features.slice(0, 3).map((f) => (
                            <li key={f} className="flex items-center">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-green mr-2 shrink-0 opacity-80" />
                              <span className="truncate">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {servicesLayout === 'tabs' && (
              <motion.div 
                key="services-tabs"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-8 rounded-[2rem] bg-gradient-to-b from-[#0b1020]/20 to-transparent border border-white/10"
              >
                <div className="text-center py-10 max-w-xl mx-auto space-y-4">
                  <Globe className="w-8 h-8 text-brand-primary mx-auto animate-pulse" />
                  <p className="text-sm text-gray-300 font-mono">
                    MATRIX ORIENTATION ACTIVE
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Use the sidebar live controls or the dynamic floating console located in the bottom margin to instantly switch between 'bento' or 'cards' grid layout formats. Whichever you specify transforms layout context instantly preserving all active records.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ----------------- 5. WORKFLOW AUTOMATION SHOWCASE ----------------- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-brand-secondary uppercase">
              // ACTIVE CORE RUNTIME SIMULATOR
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Watch Neural Workers Orchestrate In Real-Time
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Our workflows use state machine cognitive graphs. If an API times out, alternative tools are loaded or the system retries with self-evaluation prompts. Hover or click the steps on the right to simulate the lifecycle of an incoming business lead.
            </p>

            <div className="space-y-4 pt-4">
              {workflowSteps.map((step, idx) => (
                <button
                  key={step.title}
                  onClick={() => setActiveWorkflowStep(idx)}
                  className={`w-full flex items-start p-4 rounded-xl border transition-all text-left ${activeWorkflowStep === idx ? 'bg-brand-primary/10 border-brand-primary/50 shadow-lg' : 'bg-white/5 border-white/5 opacity-60 hover:opacity-100'}`}
                >
                  <span className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold mr-4 ${activeWorkflowStep === idx ? 'bg-brand-primary text-white' : 'bg-white/10 text-gray-300'}`}>
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">{step.title}</h4>
                    <p className="text-xs text-gray-400 mt-1">{step.agent}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Simulated Terminal Window */}
          <div className="p-6 rounded-2xl border border-white/10 bg-[#050507] shadow-3xl text-left relative overflow-hidden h-[420px] flex flex-col justify-between">
            <div className="absolute inset-0 pixel-grid opacity-20" />
            
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 relative z-10">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-red-600" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="font-mono text-xs text-gray-500">nexus_node@cognitive_graph</span>
            </div>

            {/* Simulated Live Logs */}
            <div className="flex-1 py-6 font-mono text-xs space-y-4 overflow-y-auto relative z-10 scrollbar-none">
              <div className="text-gray-500 flex items-center">
                <Clock className="w-3.5 h-3.5 mr-2" />
                <span>Timestamp: {new Date().toLocaleTimeString()}</span>
              </div>
              <div className="text-[#a78bfa]">&gt;&gt; Initializing Cognitive Payload Verification Thread</div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between font-bold text-xs">
                  <span className="text-white uppercase tracking-wider">{workflowSteps[activeWorkflowStep].title}</span>
                  <span className="text-brand-accent">{workflowSteps[activeWorkflowStep].agent}</span>
                </div>
                <p className="text-gray-300 text-[11px] leading-relaxed">
                  {workflowSteps[activeWorkflowStep].action}
                </p>
                <div className="bg-black/40 p-2.5 rounded border border-white/5 font-mono text-[10px] text-brand-green leading-normal">
                  {workflowSteps[activeWorkflowStep].log}
                </div>
              </div>
            </div>

            {/* Terminal prompt bottom */}
            <div className="border-t border-white/5 pt-4 relative z-10 flex items-center justify-between font-mono text-xxs text-gray-500">
              <span>DB Thread State: PERSISTED_SESSION_V3</span>
              <span className="text-brand-green font-bold">NODE_01_ACTIVE v1.02</span>
            </div>

          </div>

        </div>
      </section>

      {/* ----------------- 6. RESULTS & INTERACTIVE ROI ENGINE ----------------- */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#050507] via-[#0b1020]/35 to-[#050507] border-y border-white/5 relative overflow-hidden">
        {/* Ambient atmospheric glows */}
        <div className="absolute inset-0 pixel-grid pointer-events-none opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-brand-primary/10 rounded-full filter blur-[150px] pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* LEFT PANEL: Clean slider parameters enclosed in premium typography & container */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[#38bdf8] text-xs font-mono font-bold uppercase tracking-widest">
                <Activity className="w-3.5 h-3.5 animate-pulse text-[#38bdf8]" />
                03 // QUANTIFIED VALUE ENGINE
              </span>
              <h2 className="font-display font-light text-4xl sm:text-5xl text-white tracking-tight leading-tight">
                Simulate your <br />
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-primary to-brand-green">quantum AI yield</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                Most organizations severely underestimate the capital drained by repetitive web scraping, manual updates, and flat-file transcribing. Fine-tune your headcount metrics below.
              </p>
            </div>

            {/* Sliders Glass Frame */}
            <div className="p-6 sm:p-8 rounded-[2rem] bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 shadow-2xl relative overflow-hidden space-y-6">
              {/* Decorative top border glow */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* Input Slider 1 */}
              <div className="space-y-3 group/slider">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 group-hover/slider:text-white transition-colors">ACTIVE OPERATION STAFF</span>
                  <span className="text-brand-accent font-bold text-sm bg-brand-accent/10 px-2.5 py-1 rounded-md border border-brand-accent/25">
                    {employeesInput} head{employeesInput > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="relative">
                  <input 
                    type="range" 
                    min="2" 
                    max="150" 
                    value={employeesInput}
                    onChange={(e) => setEmployeesInput(Number(e.target.value))}
                    className="w-full accent-brand-accent h-1 rounded-lg bg-white/10 appearance-none cursor-pointer focus:outline-none"
                  />
                  {/* Subtle slider rail glow overlay on active hover */}
                  <div className="absolute -inset-x-2 -inset-y-1 bg-brand-accent/5 rounded opacity-0 group-hover/slider:opacity-100 transition-opacity pointer-events-none blur-sm" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-gray-600">
                  <span>2 heads</span>
                  <span>150 heads</span>
                </div>
              </div>

              {/* Input Slider 2 */}
              <div className="space-y-3 group/slider">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 group-hover/slider:text-white transition-colors">AVERAGE HOURLY RATE</span>
                  <span className="text-brand-primary font-bold text-sm bg-brand-primary/10 px-2.5 py-1 rounded-md border border-brand-primary/25">
                    ${avgHourlyWage}/hr
                  </span>
                </div>
                <div className="relative">
                  <input 
                    type="range" 
                    min="15" 
                    max="120" 
                    value={avgHourlyWage}
                    onChange={(e) => setAvgHourlyWage(Number(e.target.value))}
                    className="w-full accent-brand-primary h-1 rounded-lg bg-white/10 appearance-none cursor-pointer focus:outline-none"
                  />
                  <div className="absolute -inset-x-2 -inset-y-1 bg-brand-primary/5 rounded opacity-0 group-hover/slider:opacity-100 transition-opacity pointer-events-none blur-sm" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-gray-600">
                  <span>$15/hr</span>
                  <span>$120/hr</span>
                </div>
              </div>

              {/* Input Slider 3 */}
              <div className="space-y-3 group/slider">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400 group-hover/slider:text-white transition-colors">HANDS-ON HOURS SAVED / WEEK</span>
                  <span className="text-brand-green font-bold text-sm bg-brand-green/10 px-2.5 py-1 rounded-md border border-brand-green/25">
                    {manualHoursOffset} hrs
                  </span>
                </div>
                <div className="relative">
                  <input 
                    type="range" 
                    min="5" 
                    max="35" 
                    value={manualHoursOffset}
                    onChange={(e) => setManualHoursOffset(Number(e.target.value))}
                    className="w-full accent-brand-green h-1 rounded-lg bg-white/10 appearance-none cursor-pointer focus:outline-none"
                  />
                  <div className="absolute -inset-x-2 -inset-y-1 bg-brand-green/5 rounded opacity-0 group-hover/slider:opacity-100 transition-opacity pointer-events-none blur-sm" />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-gray-600">
                  <span>5 hrs</span>
                  <span>35 hrs</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Modern asymmetrical dynamic presentation with images and hover offsets */}
          <div className="lg:col-span-7 relative h-[540px] md:h-[580px] w-full flex items-center justify-center">

            {/* Backboard Image Component: styled with high-end modern perspective and extreme crisp styling */}
            <div className="group relative w-full h-[380px] md:h-[420px] rounded-[2.5rem] overflow-hidden border border-white/5 bg-[#070913] shadow-[0_30px_100px_rgba(0,0,0,0.8)] transition-all duration-700 ease-out hover:scale-[1.01] hover:border-white/15">
              
              {/* Dynamic decorative backdrop image */}
              <img 
                src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200&h=800" 
                alt="Quantum Yield Backdrop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 group-hover:rotate-1 duration-1000 transition-transform pointer-events-none select-none"
                referrerPolicy="no-referrer"
              />
              {/* Premium dark gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#050507] via-[#050507]/20 to-[#070913]/90 pointer-events-none mix-blend-multiply" />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050507] to-transparent pointer-events-none" />

              {/* Scanning visual overlay mimicking 20k design */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(56,189,248,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none animate-pulse opacity-40" />

              {/* Ambient radial lighting embedded in card */}
              <div className="absolute top-10 right-10 w-44 h-44 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-10 left-10 w-44 h-44 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* FLOATING GLASS CARD 1: Monthly Labor Retained */}
            <div className="absolute top-2 left-4 md:left-8 w-[190px] sm:w-[220px] rounded-[1.5rem] border border-white/10 bg-black/60 backdrop-blur-xl p-5 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out select-none cursor-default group/f1 z-20 text-left">
              <div className="flex gap-3 items-center mb-3">
                <div className="w-8 h-8 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 flex items-center justify-center text-[#38bdf8]">
                  <Clock className="w-4 h-4 group-hover/f1:rotate-12 transition-transform" />
                </div>
                <span className="text-[10px] font-mono text-gray-400 font-bold tracking-widest uppercase">LABOR RECLAIMED</span>
              </div>
              <h4 className="font-display font-light text-2xl sm:text-3xl text-white">
                {monthlyHoursSaved.toLocaleString()}<span className="text-xs text-gray-500 ml-1">hrs</span>
              </h4>
              <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">Monthly resource allotment reclaimed for core tasks.</p>
            </div>

            {/* FLOATING GLASS CARD 2: Monthly Revenue Saved */}
            <div className="absolute right-4 md:right-8 top-12 w-[190px] sm:w-[220px] rounded-[1.5rem] border border-white/10 bg-black/60 backdrop-blur-xl p-5 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out select-none cursor-default group/f2 z-20 text-left">
              <div className="flex gap-3 items-center mb-3">
                <div className="w-8 h-8 rounded-full bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-brand-green">
                  <Cpu className="w-4 h-4 group-hover/f2:scale-110 transition-transform" />
                </div>
                <span className="text-[10px] font-mono text-gray-400 font-bold tracking-widest uppercase">MONTHLY SAVINGS</span>
              </div>
              <h4 className="font-display font-semibold text-2xl sm:text-3xl text-brand-green">
                ${monthlySavings.toLocaleString()}
              </h4>
              <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">Direct budget overhead optimized by neural sequences.</p>
            </div>

            {/* FLOATING ULTRA CARD 3: Annual Corporate Savings */}
            <div className="absolute bottom-2 inset-x-4 md:inset-x-12 rounded-[2rem] border border-brand-primary/20 bg-gradient-to-r from-brand-primary/10 to-brand-secondary/5 backdrop-blur-xl p-6 sm:p-8 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_rgba(59,130,246,0.15)] transition-all duration-500 ease-out select-none cursor-default z-30 group/f3 text-left">
              {/* Sparkle top accent */}
              <div className="absolute -top-3 left-8 px-3 py-1 bg-brand-primary text-[9px] font-mono font-bold text-white tracking-widest rounded-full uppercase border border-white/10 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#38bdf8] animate-spin" style={{ animationDuration: '3s' }} />
                ESTIMATED ANNUAL IMPACT
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h4 className="font-display font-semibold text-4xl sm:text-5xl text-white tracking-tight group-hover/f3:text-[#38bdf8] transition-colors duration-300">
                    ${annualSavings.toLocaleString()}
                  </h4>
                  <p className="text-[10px] text-gray-400 max-w-sm leading-relaxed">
                    Corporate payback scale target realized within 90 days of onboarding autonomous workflows.
                  </p>
                </div>
                
                <button 
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white hover:bg-gray-200 text-black text-xs font-mono font-bold uppercase tracking-widest transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.1)] hover:scale-[1.03] active:scale-[0.97]"
                >
                  Onboard Today
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ----------------- 7. CASE STUDIES LAYOUT VARIANTS ----------------- */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-primary/5 rounded-full filter blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-10 w-[500px] h-[500px] bg-brand-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6 relative z-10">
          <div className="space-y-4 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-[#a78bfa] text-xs font-mono font-bold uppercase tracking-widest">
              <Award className="w-3.5 h-3.5 text-[#a78bfa] animate-pulse" />
              04 // CASE DEPLOYMENTS
            </span>
            <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-tight leading-none">
              Bespoke systems, <br />
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-primary to-brand-green">audited proof of performance</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-white/5 border border-white/5 px-4 py-2 rounded-full text-xs font-mono text-gray-400">
            <span>SLA COMPLIANCE CERTIFIED</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {caseStudyLayout === 'featured' && (
            <motion.div 
              key="case-featured"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-16"
            >
              {CASE_STUDIES.slice(0, 2).map((cs, idx) => {
                const caseImages = [
                  "https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792132/TypeScript_Node_Server.jpg",
                  "https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792175/Docker_Google_Cloud_Run.jpg"
                ];
                return (
                  <div 
                    key={cs.id}
                    onClick={() => onNavigate('case-study-single')}
                    className="group relative rounded-[2.5rem] border border-white/5 bg-gradient-to-b from-white/[0.02] to-[#070913]/40 p-8 md:p-12 cursor-pointer transition-all duration-500 hover:border-brand-primary/20 hover:shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden text-left"
                  >
                    {/* Atmospheric inside glow */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none group-hover:bg-brand-primary/10 transition-colors" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                      
                      {/* Left Block: Elite Typography mapping */}
                      <div className="lg:col-span-7 space-y-6">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-xxs font-mono text-[#38bdf8] font-bold uppercase tracking-wider">
                            {cs.client}
                          </span>
                          <span className="text-gray-600 font-mono text-xs">•</span>
                          <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">{cs.industry}</span>
                        </div>

                        <h3 className="font-display font-light text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight group-hover:text-brand-accent transition-colors duration-300">
                          {cs.title}
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                          {cs.shortDesc}
                        </p>

                        <div className="pt-4 border-t border-white/5 space-y-3">
                          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">Core Technology Deployment Stack:</span>
                          <div className="flex flex-wrap gap-2">
                            {cs.technology.map((tech) => (
                              <span key={tech} className="text-xxs font-mono px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-gray-300 hover:border-white/10 hover:text-white transition-colors">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Block: Image with dynamic hover scale & floating metrics card */}
                      <div className="lg:col-span-5 relative h-[320px] w-full rounded-[2rem] overflow-hidden border border-white/5 bg-[#050507]">
                        {/* Interactive Cover Image */}
                        <img 
                          src={caseImages[idx % caseImages.length]} 
                          alt={cs.client}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 duration-700 transition-transform pointer-events-none select-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent pointer-events-none" />
                        
                        {/* Translucent overlay grid */}
                        <div className="absolute inset-0 bg-[#38bdf8]/[0.02] pointer-events-none" />

                        {/* Audited Floating Metric Block */}
                        <div className="absolute bottom-6 right-6 left-6 p-6 rounded-[1.5rem] border border-white/10 bg-black/75 backdrop-blur-md text-left flex items-center justify-between group-hover:-translate-y-1 transition-all duration-500 ease-out">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold tracking-widest text-[#38bdf8] uppercase">AUDITED OUTCOME</span>
                            <div className="text-xs text-gray-400 leading-normal max-w-[200px] font-medium">
                              {cs.metricLabel}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-display font-light text-4xl sm:text-5xl text-white tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                              {cs.metric}
                            </div>
                            <span className="text-[8px] font-mono text-brand-green font-bold tracking-widest uppercase">VERIFIED</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {caseStudyLayout === 'timeline' && (
            <motion.div 
              key="case-timeline"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative max-w-4xl mx-auto py-8 text-left"
            >
              {/* Timeline continuous vertical cable */}
              <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-primary via-brand-secondary/35 to-transparent -translate-x-1/2 hidden sm:block" />
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-brand-primary via-brand-secondary/35 to-transparent sm:hidden" />

              <div className="space-y-16">
                {CASE_STUDIES.map((cs, idx) => {
                  const isLeft = idx % 2 === 0;
                  const caseImages = [
                    "https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792132/TypeScript_Node_Server.jpg",
                    "https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792175/Docker_Google_Cloud_Run.jpg",
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400&h=260"
                  ];
                  return (
                    <div key={cs.id} className={`relative flex flex-col sm:flex-row ${isLeft ? 'sm:flex-row-reverse' : ''} gap-8 items-start`}>
                      
                      {/* Timeline Central glowing Node */}
                      <div className="absolute left-6 sm:left-1/2 w-4 h-4 rounded-full bg-black border-2 border-brand-primary -translate-x-1/2 z-20 flex items-center justify-center top-6 shadow-[0_0_10px_rgba(37,99,255,0.5)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                      </div>

                      {/* Side space-holder element on desktop to balance timeline split */}
                      <div className="w-full sm:w-1/2 hidden sm:block" />

                      {/* Content panel bubble */}
                      <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:pr-8 sm:group">
                        <div 
                          onClick={() => onNavigate('case-study-single')}
                          className="p-6 rounded-[2rem] border border-white/5 bg-gradient-to-b from-white/[0.02] to-transparent hover:border-brand-primary/20 hover:bg-[#070913]/30 cursor-pointer transition-all duration-300 relative group overflow-hidden text-left"
                        >
                          <span className="text-[10px] font-mono font-bold tracking-widest text-[#a78bfa] uppercase mb-2 block">
                            PHASE 0{idx + 1} // {cs.industry}
                          </span>

                          <h3 className="font-display font-medium text-xl text-white group-hover:text-brand-accent transition-colors mb-4">
                            {cs.client}
                          </h3>

                          {/* Quick miniature image mockup */}
                          <div className="h-32 rounded-xl overflow-hidden relative mb-4 border border-white/5">
                            <img 
                              src={caseImages[idx % caseImages.length]} 
                              alt={cs.client}
                              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 pointer-events-none select-none"
                              referrerPolicy="no-referrer"
                            />
                            {/* Overlayed Metric badge */}
                            <div className="absolute right-3 bottom-3 px-3 py-1 rounded bg-[#050507]/90 border border-white/10 text-brand-green font-mono font-bold text-sm">
                              {cs.metric} SAVED
                            </div>
                          </div>

                          <p className="text-gray-400 text-xs leading-relaxed mb-4">
                            {cs.shortDesc}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                            {cs.technology.slice(0, 3).map((tech) => (
                              <span key={tech} className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-400">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {caseStudyLayout === 'grid' && (
            <motion.div 
              key="case-grid"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {CASE_STUDIES.map((cs, idx) => {
                const caseImages = [
                  "https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792132/TypeScript_Node_Server.jpg",
                  "https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792175/Docker_Google_Cloud_Run.jpg",
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400&h=260"
                ];
                return (
                  <div 
                    key={cs.id}
                    onClick={() => onNavigate('case-study-single')}
                    className="rounded-[2rem] border border-white/5 bg-gradient-to-b from-[#0e1324]/30 to-[#050507] hover:from-[#111933]/40 hover:to-[#050507] hover:scale-[1.02] hover:border-brand-primary/20 hover:shadow-[0_20px_50px_rgba(59,130,246,0.08)] cursor-pointer overflow-hidden transition-all duration-500 flex flex-col group text-left"
                  >
                    {/* Cover image area */}
                    <div className="h-44 relative overflow-hidden bg-black/40">
                      <img 
                        src={caseImages[idx % caseImages.length]} 
                        alt={cs.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e1324]/90 to-transparent" />
                      
                      {/* Top left metadata inside image container */}
                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] font-mono font-bold tracking-widest text-[#38bdf8] bg-[#050507]/80 backdrop-blur px-2.5 py-1 rounded-md border border-white/5 uppercase">
                          {cs.industry}
                        </span>
                      </div>
                    </div>

                    {/* Meta info bottom */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">{cs.client}</span>
                        <h3 className="font-display font-medium text-lg leading-snug text-white group-hover:text-brand-accent transition-colors line-clamp-2">{cs.title}</h3>
                        <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">{cs.shortDesc}</p>
                      </div>

                      <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">IMPACT ACHIEVED</span>
                          <div className="text-[11px] text-brand-green font-bold uppercase tracking-wider">{cs.metricLabel}</div>
                        </div>
                        <div className="font-display font-light text-2xl text-white group-hover:text-brand-accent duration-300">
                          {cs.metric}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ----------------- 8. TESTIMONIALS CAROUSEL ----------------- */}
      <section className="py-24 border-t border-white/5 bg-[#050507] overflow-hidden relative">
        {/* Background gradient flares */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 bg-[#7c3aed]/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent text-xs font-bold uppercase tracking-wider mx-auto">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            CLIENT EVALUATIONS
          </div>
          <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Partnered with most of the <br />
            <span className="font-serif italic font-light text-brand-primary drop-shadow-[0_0_15px_rgba(37,99,255,0.2)]">top people at each industry</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
            Read high-frequency tactical impact reviews from global partners who transitioned standard workflows to autonomous agents.
          </p>
        </div>

        {/* Carousel implementation with arrows */}
        <div className="relative max-w-7xl mx-auto px-12 md:px-20">
          
          {/* Left Arrow */}
          <button 
            onClick={() => setActiveTestimonialIdx(prev => prev > 0 ? prev - 1 : 7)}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/10 bg-black/70 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button 
            onClick={() => setActiveTestimonialIdx(prev => prev < 7 ? prev + 1 : 0)}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/10 bg-black/70 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Sliding Track View */}
          <div className="overflow-hidden py-4 w-full">
            <motion.div 
              className="flex gap-6"
              animate={{ x: -activeTestimonialIdx * 304 }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
            >
              {[
                {
                  name: 'Yomi Denzel',
                  industry: 'E-Commerce 2.0',
                  quote: 'Integrating their cognitive agents into our inventory routing completely eliminated manual processing errors. Our fulfillment cycle decreased from days to minutes.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791169/Yomi.png'
                },
                {
                  name: 'Timothée Moiroux',
                  industry: 'Investissement Immo',
                  quote: 'It was in high school, then a student, that Timothée understood the false freedom offered by studies. He made his first real estate and financial investments and created his first company.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791101/Timothee.png'
                },
                {
                  name: 'David Sequeira',
                  industry: 'Closing',
                  quote: 'The custom RAG client pipelines bridged our support gaps. We instantly automated 70% of inbound sales qualification calls without losing any lead nuance.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791103/David.png'
                },
                {
                  name: 'Manuel Ravier',
                  industry: 'Investissement Immobilier',
                  quote: 'Deploying the Nexus system architecture gave us full data visibility across multiple CRMs. High-frequency tracking runs perfectly around the clock.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791099/Manuel.png'
                },
                {
                  name: 'Amélie Dubois',
                  industry: 'SaaS Solutions',
                  quote: 'The intelligent CRM automation saved our account partners over 30 hours a week. The automatic scraping enrichments work beautifully.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791171/Amelie.png'
                },
                {
                  name: 'Marcus Vance',
                  industry: 'Global Logistics',
                  quote: 'Their autonomous scheduling agents revolutionized our carrier assignments. It computes dynamic routing options within sub-second times perfectly.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791105/Marcus.png'
                },
                {
                  name: 'Sarah Lin',
                  industry: 'Venture Partner',
                  quote: 'I was skeptical about AI integrations, but their secure context barriers and clean memory pipelines are truly engineered for the enterprise.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791168/Sarah.png'
                },
                {
                  name: 'Thomas Wright',
                  industry: 'FinTech Ops',
                  quote: 'Our compliance screening scaled effortlessly after connecting our internal secure databases to their custom LLM gateway.',
                  image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781791104/Thomas.png'
                }
              ].map((p, idx) => (
                <div 
                  key={idx}
                  className="w-[280px] h-[380px] shrink-0 rounded-3xl relative overflow-hidden bg-gradient-to-b from-[#091535] via-[#050b1d] to-[#04060f] border border-white/10 group cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:border-brand-primary/40 shadow-2xl"
                >
                  {/* Subtle Blueprint grid backing */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Circular visual backlight */}
                  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-brand-primary/10 blur-[40px] transition-all duration-500 group-hover:bg-brand-primary/20 group-hover:scale-125 pointer-events-none" />

                  {/* PORTRAIT IMAGE - fades out on card hover */}
                  <img 
                    src={p.image} 
                    alt={p.name}
                    className="absolute bottom-0 left-0 w-full h-[85%] object-cover object-top mix-blend-luminosity brightness-95 contrast-110 group-hover:opacity-0 group-hover:scale-95 transition-all duration-500 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark blend overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#04060f] via-[#04060f]/60 to-transparent group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />

                  {/* RESTING CONTENT - displays Name & industry title at the bottom */}
                  <div className="absolute bottom-6 inset-x-6 z-10 group-hover:opacity-0 pointer-events-none transition-all duration-300">
                    <h4 className="text-lg font-bold tracking-tight text-white">{p.name}</h4>
                    <p className="text-[10px] font-mono font-medium tracking-wider text-slate-400 mt-1 uppercase">{p.industry}</p>
                  </div>

                  {/* HOVER CONTENT - shows client review text with blueprint style */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 pointer-events-none z-10 text-left">
                    <div>
                      <h4 className="text-lg font-bold tracking-tight text-white">{p.name}</h4>
                      <p className="text-[10px] font-mono font-semibold tracking-wider text-brand-primary mt-1 uppercase">{p.industry}</p>
                    </div>

                    <div className="border-t border-white/5 pt-4">
                      <p className="text-[11px] text-slate-350 leading-relaxed italic">
                        "{p.quote}"
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </motion.div>
          </div>

          {/* Smooth custom sliding indicator line bottom */}
          <div className="w-40 h-[2px] bg-white/10 mx-auto rounded-full relative overflow-hidden mt-8">
            <div 
              className="absolute top-0 bottom-0 left-0 bg-brand-primary rounded-full transition-all duration-500"
              style={{ 
                width: '12.5%', 
                transform: `translateX(${(activeTestimonialIdx >= 8 ? 0 : activeTestimonialIdx) * 100}%)` 
              }}
            />
          </div>

        </div>
      </section>

      {/* ----------------- 9. TECHNOLOGY STACK ----------------- */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-gradient-to-b from-[#050507] via-[#070913]/25 to-[#050507] relative overflow-hidden">
        {/* Glow and decoration backdrops */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand-primary/5 rounded-full filter blur-[150px] pointer-events-none" />
        <div className="absolute inset-0 pixel-grid pointer-events-none opacity-20" />

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div className="space-y-4 text-left">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[#38bdf8] text-xs font-mono font-bold uppercase tracking-widest">
                <Cpu className="w-3.5 h-3.5 text-[#38bdf8] animate-pulse" />
                05 // SECURE API AGENT LAYER
              </span>
              <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-tight leading-tight">
                Orchestrated via a <br />
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-primary to-brand-green">hardened global AI ecosystem</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm sm:text-base max-w-md text-left leading-relaxed">
              Continuous live feeds, dynamic embeddings, and cognitive routing computed securely across models, vector stores, and automated server structures.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { 
                name: 'Google Gemini Pro', 
                type: 'Cognitive Model Engine',
                image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792202/Google_Gemini_Pro.jpg',
                meta: 'Custom Multimodal Reasoning',
                icon: Cpu
              },
              { 
                name: 'Pinecone / Milvus DB', 
                type: 'Isolated Vector Database',
                image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792198/Pinecone_Milvus_DB.jpg',
                meta: 'Sub-millisecond Vector Queries',
                icon: Activity
              },
              { 
                name: 'Hubspot / Salesforce CRM', 
                type: 'Enterprise Leads CRM',
                image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792193/Hubspot_Salesforce_CRM.jpg',
                meta: 'Automatic Record Synchronization',
                icon: Users
              },
              { 
                name: 'n8n / Node-RED Pipeline', 
                type: 'Visual Event Pipelines',
                image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792153/n8n_Node-RED_Pipeline.jpg',
                meta: 'Durable custom server sequences',
                icon: Zap
              },
              { 
                name: 'TypeScript / Node Server', 
                type: 'Secured Agency Backbone',
                image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792132/TypeScript_Node_Server.jpg',
                meta: 'Strict compiler typing guarantees',
                icon: Terminal
              },
              { 
                name: 'Docker / Google Cloud Run', 
                type: 'Isolated Container Node',
                image: 'https://res.cloudinary.com/dhkyla1rv/image/upload/v1781792175/Docker_Google_Cloud_Run.jpg',
                meta: 'Multi-region failover containers',
                icon: Globe
              }
            ].map((tech, idx) => {
              const IconComponent = tech.icon;
              return (
                <div 
                  key={tech.name} 
                  className="rounded-[2.2rem] border border-white/5 bg-gradient-to-b from-[#0e1324]/20 to-[#050507] p-6 lg:p-7 relative overflow-hidden group hover:border-[#38bdf8]/20 hover:shadow-[0_20px_50px_rgba(59,130,246,0.06)] hover:scale-[1.02] transition-all duration-500 ease-out flex flex-col justify-between min-h-[300px]"
                >
                  {/* Decorative faint background grid inside card */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none group-hover:opacity-100 opacity-30 transition-opacity" />

                  {/* Top-half: Modern Positioned Image Component with custom aspect and hover triggers */}
                  <div className="relative h-40 rounded-2xl overflow-hidden mb-5 border border-white/5 bg-black/40">
                    <img
                      src={tech.image}
                      alt={tech.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 group-hover:rotate-1 transition-all duration-700 ease-out pointer-events-none select-none"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark sleek gradient veil over image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-[#070913]/25 to-transparent pointer-events-none mix-blend-multiply" />
                    
                    {/* Floating pill indicators for high-end feel */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-black/70 backdrop-blur border border-white/5 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold tracking-widest text-[#38bdf8] uppercase">
                        PHASE_0{idx + 1}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 w-9 h-9 rounded-xl bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center text-[#38bdf8] backdrop-blur-md">
                      <IconComponent className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>

                  {/* Core Description content */}
                  <div className="space-y-3.5 text-left relative z-10">
                    <div>
                      <h3 className="font-display font-medium text-lg text-white group-hover:text-brand-accent transition-colors duration-300">
                        {tech.name}
                      </h3>
                      <p className="text-gray-400 text-xs mt-1 leading-normal">
                        {tech.meta}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-3.5 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        {tech.type}
                      </span>
                      <span className="text-[9px] font-mono text-brand-green font-bold tracking-wider opacity-60 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5">
                        CONNECTED <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------- 10. PRICING PACKAGES ----------------- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Corporate Pricing</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight">Structured Professional Retainers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.name}
              className={`p-8 rounded-2xl border relative flex flex-col justify-between ${plan.popular ? 'bg-gradient-to-b from-[#12182d] to-[#070913] border-brand-primary/50 shadow-2xl' : 'bg-white/5 border-white/5'}`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-brand-primary text-[10px] font-bold text-white tracking-widest rounded-full uppercase scale-[0.9] sm:scale-100 whitespace-nowrap shadow-md z-10 transition-transform">
                  Most Popular Engagement
                </span>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">{plan.name}</h3>
                  <p className="text-xs text-gray-400 mt-2 min-h-8">{plan.description}</p>
                </div>

                <div className="border-y border-white/5 py-6">
                  <div className="flex items-baseline">
                    <span className="text-white font-extrabold text-4xl sm:text-5xl font-display">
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
                      <CheckCircle2 className="w-4.5 h-4.5 text-brand-green mr-2.5 shrink-0 opacity-80" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onNavigate('book-call')}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${plan.popular ? 'bg-brand-primary hover:bg-brand-primary/80 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                >
                  {plan.ctaText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------- 11. FAQ ACCORDION ----------------- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#070913]/30 border-t border-white/5 text-left">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-mono text-brand-accent uppercase tracking-widest">// TRANSPARENT COGNITION</span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight text-center">Frequently Answered Queries</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: 'How does deployment safety human-in-the-loop operate?', a: 'We construct custom state machine monitors. AI workers draft actions (e.g., preparing billing documents or CRM updates) but wait for an operations staff member to click "Approve" inside your custom Slack console. This provides 100% oversight.' },
              { q: 'Do you charge a recurring usage fee for model integrations?', a: 'For individual client setups, we use your corporate API keys (Gemini, Pinecone, etc.). You pay model costs directly to Google cloud, which are typically negligible (fractions of a cent per API call). Our setups are one-time delivery retainers.' },
              { q: 'How secure is the client proprietary document storage?', a: 'We strictly adhere to enterprise security. Your proprietary documents are chunks and stored securely inside customized vector indices inside your AWS or GCP console. Nexus engineers never store, share, or access your training data.' }
            ].map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                <h4 className="font-display font-semibold text-base text-white">{faq.q}</h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-normal">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------- 12. FINAL CTA ----------------- */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
        {/* Elite glowing orbits */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full filter blur-[150px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-secondary/5 rounded-full filter blur-[120px] pointer-events-none" />

        <div 
          id="final-cta-container" 
          className="relative z-10 rounded-[3rem] border border-white/10 bg-gradient-to-b from-[#0e1324]/40 to-[#050507]/90 p-8 sm:p-12 md:p-20 overflow-hidden cursor-pointer group hover:border-[#38bdf8]/30 transition-all duration-700 hover:shadow-[0_40px_100px_rgba(59,130,246,0.05)]"
        >
          {/* Subtle static scanning lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-30" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left side: Luxury text layout mapping & high-end CTAs */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[#38bdf8] text-xs font-mono font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-[#38bdf8] animate-spin" />
                EXEC CAPACITY 2026 // LIMITED OPENINGS
              </span>

              <h2 className="font-display font-light text-4xl sm:text-6xl text-white tracking-tight leading-[1.08]">
                Partnership built for <br />
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-primary to-brand-green">absolute enterprise velocity</span>
              </h2>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl">
                We eliminate traditional workflow fragmentation by engineering self-correcting neural workers that sit natively inside your company cloud. No user seats, no monthly license fatigue. Just raw performance modules.
              </p>

              {/* Exclusive deliverables checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                {[
                  { title: 'SLA Guaranteed Latency', desc: 'Response loops computed sub-1.2s' },
                  { title: 'Corporate Weight Separation', desc: 'Private models, zero public leakage' },
                  { title: 'Dynamic Slack Monitors', desc: 'Human Approval flow enabled' },
                  { title: 'Bespoke Tool Integration', desc: 'Any CRM, billing system, or API' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start group/item">
                    <div className="mt-1 w-5 h-5 rounded-md bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-[#38bdf8] group-hover/item:bg-brand-primary/20 transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono font-bold text-white tracking-wider uppercase">{item.title}</h4>
                      <p className="text-[11px] text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
                <button 
                  onClick={() => onNavigate('book-call')}
                  className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-[#38bdf8] hover:bg-[#38bdf8]/90 text-black text-xs font-mono font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] active:scale-98 transition-all duration-300 select-none overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Book Board Meeting
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out-in" />
                </button>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-mono font-bold uppercase tracking-widest border border-white/10 hover:border-white/20 active:scale-98 transition-all duration-300"
                >
                  Message Principal Developer
                </button>
              </div>
            </div>

            {/* Right side: Modern asymmetric graphic canvas with video loop backdrop and beautifully aligned telemetry overlays */}
            <div className="lg:col-span-5 relative w-full h-[450px] sm:h-[500px] rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#050507] flex flex-col justify-between p-6 sm:p-8 group/graph">
              
              {/* Main Animated Backdrop - Full-bleed absolute element */}
              <div className="absolute inset-0 z-0">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover pointer-events-none select-none"
                >
                  <source src="https://res.cloudinary.com/dhkyla1rv/video/upload/v1781782235/Animate_image_for_website_backgr__202606181303.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#050507] to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050507]/90 to-[#050507]/10 pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              </div>

              {/* 1. Header Status Bar (Top item, self-contained, beautifully aligned) */}
              <div className="relative z-10 flex items-center justify-between bg-black/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38bdf8] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#38bdf8]"></span>
                  </span>
                  <span className="text-[10px] font-mono font-bold text-gray-300 tracking-wider">AURA COGNITIVE MONITOR</span>
                </div>
                <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8] font-bold">
                  LIVE
                </span>
              </div>

              {/* 2. Interactive Neural Core Scope (Center focus element) */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center space-y-3 py-6">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="absolute w-full h-full animate-[spin_24s_linear_infinite]" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" strokeDasharray="6 6" />
                    <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(167, 139, 250, 0.15)" strokeWidth="1.5" strokeDasharray="30 15 5 15" />
                  </svg>
                  <svg className="absolute w-full h-full animate-[spin_12s_linear_infinite_reverse]" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" strokeDasharray="10 5" />
                  </svg>
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-primary/20 via-brand-secondary/25 to-brand-accent/20 border border-white/10 flex items-center justify-center shadow-[0_0_35px_rgba(59,130,246,0.25)] group-hover/graph:scale-105 transition-transform duration-500">
                    <Brain className="w-5 h-5 text-[#38bdf8] animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-0.5">
                  <span className="text-[9px] font-mono text-gray-500 tracking-widest block font-bold uppercase">MODEL HEURISTICS</span>
                  <span className="text-[11px] font-mono text-white tracking-wider">99.78% COGNITIVE ACCURACY</span>
                </div>
              </div>

              {/* 3. Translucent premium glass telemetry unit positioning (Bottom docked element, beautifully aligned) */}
              <div className="relative z-10 p-5 rounded-2xl border border-white/10 bg-black/85 backdrop-blur-md text-left space-y-3.5 hover:border-[#38bdf8]/30 transition-all duration-500">
                <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
                    <span className="text-[9px] font-mono font-bold text-[#38bdf8] tracking-widest uppercase">HARDENED SECURITY MATRIX</span>
                  </div>
                  <span className="text-[8px] font-mono text-gray-500 font-bold">256-BIT CRYPTO ISO</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 uppercase block">AUDITED MODEL SLA</span>
                    <span className="text-base font-mono font-bold text-white">99.98%</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 uppercase block">INTEGRATION RETENTION</span>
                    <span className="text-base font-mono font-bold text-brand-green">100% SECURE</span>
                  </div>
                </div>

                <div className="text-[9px] font-mono text-gray-400 border-t border-white/5 pt-2.5 leading-normal flex justify-between items-center">
                  <span>BUDGETED ARCHITECTURE LEVEL</span>
                  <span className="px-2 py-0.5 rounded bg-brand-primary/10 border border-brand-primary/25 text-[#38bdf8] text-[8px] font-bold">$20K+ TIER</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
