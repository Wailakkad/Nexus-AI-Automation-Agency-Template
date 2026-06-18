import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-white/5 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <span>© {currentYear} NEXUS Intelligent Systems. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono">SYSTEM ONLINE // SLA 99.98%</span>
            </div>
            <button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors">Privacy policy</button>
            <button onClick={() => onNavigate('faq')} className="hover:text-white transition-colors">Terms and conditions</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
