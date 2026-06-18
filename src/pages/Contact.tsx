import { useState, FormEvent } from 'react';
import { PageId } from '../types';
import { Mail, Phone, Calendar, Send, Cpu } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

interface ContactProps {
  onNavigate: (page: PageId) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$10k - $25k',
    problem: 'Autonomous Agents Deployment'
  });

  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Simulate active automated webhook logs triggered on submit!
    setSimulationLogs([
      'INGEST: Payload received successfully via HTTPS_POST_FORM.',
      'PARSING: Extracting lead parameters...',
      `DATA: Name - "${formData.name}", Company - "${formData.company}", Budget - "${formData.budget}"`,
      'LOOKUP: Querying Apollo databases for ICP relevance background...',
      `ALIGNED: Match score 98% aligned with SaaS solutions.`,
      'ROUTING: Dispatching priority Calendar slot to SDR Slack channel (#incoming-leads)...',
      'ALERT: Automated Slack ping sent with pre-meeting context sheets.'
    ]);
  };

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Block */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-secondary">
              // INTERACTIVE COMMUNICATION CHANNELS
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              Connect with Our Solutions Office
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Ready to deploy enterprise-grade AI automation workflows? Submit your operational spec sheet below to trigger immediate automated scheduling and validation.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <ScrollReveal variant="fade-right" duration={0.8} className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 space-y-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-gray-400 font-semibold uppercase tracking-wider">Your Full Name</label>
                      <input 
                        type="text" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Alex Mercer"
                        className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-gray-400 font-semibold uppercase tracking-wider">Enterprise Corporate Email</label>
                      <input 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="alex@aerotech.io"
                        className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-gray-400 font-semibold uppercase tracking-wider">Corporate/Organization Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="AeroTech Global Solutions"
                      className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-gray-400 font-semibold uppercase tracking-wider">Target Budget Block</label>
                      <select 
                        value={formData.budget}
                        onChange={(e) => setFormData({...formData, budget: e.target.value})}
                        className="w-full bg-[#050507] border border-white/10 p-3 rounded-lg text-white focus:outline-none focus:border-brand-primary cursor-pointer"
                      >
                        <option>$5k - $10k (Starter)</option>
                        <option>$10k - $25k (Agent Matrix)</option>
                        <option>$25k+ (Full Suite Portal)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-gray-400 font-semibold uppercase tracking-wider">Primary Operational Needs</label>
                      <select 
                        value={formData.problem}
                        onChange={(e) => setFormData({...formData, problem: e.target.value})}
                        className="w-full bg-[#050507] border border-white/10 p-3 rounded-lg text-white focus:outline-none focus:border-brand-primary cursor-pointer"
                      >
                        <option>Autonomous Agents Deployment</option>
                        <option>Cognitive RAG Chatbot Knowledge bases</option>
                        <option>Multi-SaaS Workflows Integrations</option>
                        <option>Hyper-Speed Qualification Form system</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-sm font-bold text-white shadow-xl hover:brightness-110 active:scale-98 transition-all cursor-pointer"
                  >
                    Trigger Webhook & Contact Form Submit
                    <Send className="w-4 h-4 ml-2" />
                  </button>
                </form>
              ) : (
                // Success simulator showing active API lifecycle!
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-brand-green/10 border border-brand-green/35 flex items-center space-x-3 text-left">
                    <Cpu className="w-6 h-6 text-brand-green" />
                    <div>
                      <h4 className="font-bold text-white uppercase text-sm">Form Ingestion Complete!</h4>
                      <p className="text-xs text-gray-400 mt-1">SDR Scheduler is active. Read the live workflow automation trace output below.</p>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl border border-white/10 bg-[#050507] font-mono text-xxxs space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="text-gray-500">nexus_webhook_ingestion.log</span>
                      <span className="text-brand-green font-bold uppercase animate-pulse">● STABLE</span>
                    </div>
                    {simulationLogs.map((log, idx) => (
                      <div key={idx} className="text-gray-300 leading-relaxed text-left">
                        &gt; {log}
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="w-full py-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    Submit Another Spec Sheet
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Right contacts sidebar */}
          <ScrollReveal variant="fade-left" duration={0.8} delay={0.15} className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 space-y-6">
              <h3 className="font-display font-semibold text-xl text-white">Alternate Operations Channels</h3>
              
              <div className="space-y-6 text-xs">
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-brand-primary mr-3.5 shrink-0" />
                  <div>
                    <h5 className="font-bold text-white uppercase">Direct Email</h5>
                    <p className="text-gray-400 mt-1">solutions@nexus-automation.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-brand-secondary mr-3.5 shrink-0" />
                  <div>
                    <h5 className="font-bold text-white uppercase">SLA Phone Desk</h5>
                    <p className="text-gray-400 mt-1">+1 (800) 555-0199 (Mon-Fri 9-5 EST)</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-brand-accent mr-3.5 shrink-0" />
                  <div>
                    <h5 className="font-bold text-white uppercase">Automatic Calendar Slotting</h5>
                    <button
                      onClick={() => onNavigate('book-call')}
                      className="text-brand-accent hover:underline text-left font-semibold mt-1 cursor-pointer"
                    >
                      Browse live schedule page &gt;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </div>
  );
}
