import { useState } from 'react';
import { PageId } from '../types';
import { CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

interface BookCallProps {
  onNavigate: (page: PageId) => void;
}

export default function BookCall({ onNavigate }: BookCallProps) {
  const [selectedDay, setSelectedDay] = useState<string>('Monday, June 22');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:00 AM EST');
  const [isBooked, setIsBooked] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  const timeslots = ['9:00 AM EST', '10:00 AM EST', '11:30 AM EST', '1:00 PM EST', '3:30 PM EST'];

  const handleBooking = () => {
    setIsBooked(true);
    setSimLogs([
      `BOOKING: Initiating calendar allocation slot for ${selectedDay} at ${selectedTimeSlot}.`,
      'VALIDATING: Lead profile check in local database systems OK.',
      'CREATING: Direct Google Meet room initialized successfully.',
      'TRIGGERING LOG: Sending automatic corporate email invite payloads...',
      'ALERT: Pre-meeting background brief context sheets processed for Solutions Architect reviewer.'
    ]);
  };

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-secondary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Block */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent text-[11px] font-bold uppercase tracking-wider mx-auto">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
              LIVE CALENDAR SCHEDULING
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400 tracking-tight leading-none text-center">
              Book a Diagnostic Briefing
            </h1>
            <p className="text-gray-400 text-sm sm:text-lg max-w-xl mx-auto leading-relaxed text-center">
              Select an active slot to secure a private 1-on-1 strategy meeting with our Solutions Director.
            </p>
          </div>
        </ScrollReveal>

        {/* Calendar Box */}
        <ScrollReveal variant="scale" duration={0.7} delay={0.15}>
          <div className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 space-y-8 max-w-2xl mx-auto">
            {!isBooked ? (
              <div className="space-y-6 text-xs sm:text-sm">
                <div className="space-y-3">
                  <label className="block text-gray-400 font-semibold uppercase tracking-wider">Select Day Bracket</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {['Monday, June 22', 'Tuesday, June 23', 'Wednesday, June 24'].map((day) => (
                      <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`p-3 rounded-lg border text-xs font-bold font-mono text-center cursor-pointer transition-all duration-200 ${selectedDay === day ? 'bg-brand-primary border-brand-primary text-white shadow-xl' : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'}`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-gray-400 font-semibold uppercase tracking-wider">Select Timeslot (30-min strategy session)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {timeslots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`p-3 rounded-lg border text-xs font-bold font-mono text-center cursor-pointer transition-all duration-200 ${selectedTimeSlot === slot ? 'bg-brand-secondary border-brand-secondary text-white shadow-xl' : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'}`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleBooking}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary font-bold text-white text-xs uppercase tracking-wider shadow-xl hover:brightness-110 active:scale-98 transition-all cursor-pointer"
                >
                  Assemble meeting & Confirm slot
                </button>
              </div>
            ) : (
              // Success State showing trace log simulation!
              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-brand-green/10 border border-brand-green/35 flex items-center space-x-3 text-left">
                  <CheckCircle2 className="w-6 h-6 text-brand-green" />
                  <div>
                    <h4 className="font-bold text-white uppercase tracking-wider text-sm">Briefing Slot Secured!</h4>
                    <p className="text-xs text-gray-400 mt-1">Check email invites. Read active system workflow scheduling trails below.</p>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-[#050507] border border-white/10 font-mono text-xxs space-y-2 text-left">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500">nexus_calendar_allocator.sh</span>
                    <span className="text-brand-green font-bold uppercase animate-pulse">● STABLE</span>
                  </div>
                  {simLogs.map((log, idx) => (
                    <div key={idx} className="text-gray-300">
                      &gt; {log}
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setIsBooked(false)}
                  className="w-full py-3 border border-white/10 bg-white/5 rounded-xl text-xs font-semibold text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  Change Calendar Selection
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
