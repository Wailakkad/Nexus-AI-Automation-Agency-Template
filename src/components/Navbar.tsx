import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, ArrowRight, Bot, Cpu, Layers } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const dropdownItemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 * i, duration: 0.25, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.04 * i, duration: 0.25, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationGroups = [
    {
      label: 'Solutions',
      items: [
        { label: 'Agency Services', page: 'services' as PageId, desc: '6 Core enterprise automation services' },
        { label: 'Standard Solutions', page: 'solutions' as PageId, desc: 'Enterprise agent & RAG architectures' },
        { label: 'Industries Served', page: 'industries' as PageId, desc: 'Logistics, Fintech, Enterprise SaaS' },
      ]
    },
    {
      label: 'Our Content',
      items: [
        { label: 'Case Studies', page: 'case-studies' as PageId, desc: 'Read detailed business impact results' },
        { label: 'Corporate Blog', page: 'blog' as PageId, desc: 'Expert deep dives in agent engineering' },
      ]
    },
    {
      label: 'Explore Agency',
      items: [
        { label: 'About Elite Team', page: 'about' as PageId, desc: 'Who we are and our design principals' },
        { label: 'Pricing Packages', page: 'pricing' as PageId, desc: 'Clear investment pricing tiers' },
        { label: 'Common FAQs', page: 'faq' as PageId, desc: 'Security, compliance, delivery answers' },
      ]
    }
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050507]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
          : 'bg-[#000000] border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center cursor-pointer group"
            onClick={() => { onNavigate('home'); setIsOpen(false); }}
          >
            <motion.div
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary p-[1px] shadow-[0_0_20px_rgba(37,99,255,0.3)] transition-all group-hover:shadow-[0_0_30px_rgba(37,99,255,0.5)]"
            >
              <div className="flex items-center justify-center w-full h-full bg-[#050507] rounded-xl">
                <Cpu className="w-5 h-5 text-brand-primary group-hover:text-brand-accent transition-colors duration-300" />
              </div>
            </motion.div>
            <span className="ml-3 font-display font-bold text-xl tracking-tight text-white group-hover:text-brand-primary transition-colors">
              NEXUS<span className="text-brand-accent font-extrabold">.</span>AI
            </span>
          </motion.div>
 
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigationGroups.map((group) => (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(group.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center px-4 py-2 rounded-lg text-sm font-medium text-white hover:text-gray-300 transition-colors duration-200"
                >
                  <span>{group.label}</span>
                  <motion.div
                    animate={{ rotate: activeDropdown === group.label ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="ml-1 w-4 h-4 opacity-70" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {activeDropdown === group.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
                      className="absolute top-full left-0 w-80 mt-1 glass-card bg-[#000000] rounded-xl border border-white/10 p-2 shadow-2xl"
                    >
                      <div className="grid gap-1">
                        {group.items.map((item, i) => (
                          <motion.div
                            key={item.label}
                            custom={i}
                            variants={dropdownItemVariants}
                            initial="hidden"
                            animate="visible"
                            onClick={() => {
                              onNavigate(item.page);
                              setActiveDropdown(null);
                            }}
                            whileHover={{ x: 4 }}
                            className="group/item flex flex-col p-3 rounded-lg hover:bg-brand-primary/10 cursor-pointer transition-colors duration-200"
                          >
                            <span className="text-sm font-semibold text-white group-hover/item:text-brand-accent transition-colors">
                              {item.label}
                            </span>
                            <span className="text-xs text-gray-400 mt-1">
                              {item.desc}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Direct pages */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('contact')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${currentPage === 'contact' ? 'text-brand-accent' : 'text-white hover:text-gray-300'}`}
            >
              Contact
            </motion.button>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate('book-call')}
              className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-white rounded-xl group bg-gradient-to-br from-brand-primary to-brand-secondary group-hover:from-brand-primary group-hover:to-brand-secondary hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-800"
            >
              <motion.span
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-[#050507] rounded-lg group-hover:bg-opacity-0"
                style={{ backgroundSize: '200% 200%' }}
              >
                Book Strategy Call
              </motion.span>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:hidden border-t border-white/10 bg-[#000000] overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {navigationGroups.map((group, gi) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * gi, duration: 0.3 }}
                  className="space-y-2"
                >
                  <p className="text-xs font-semibold tracking-wider text-brand-primary uppercase px-3">
                    {group.label}
                  </p>
                  <div className="grid gap-1 pl-3">
                    {group.items.map((item, i) => (
                      <motion.button
                        key={item.label}
                        custom={i}
                        variants={mobileItemVariants}
                        initial="hidden"
                        animate="visible"
                        onClick={() => {
                          onNavigate(item.page);
                          setIsOpen(false);
                        }}
                        whileTap={{ scale: 0.98 }}
                        className={`text-left w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors duration-150 ${currentPage === item.page ? 'bg-brand-primary/10 text-brand-accent' : 'text-white hover:bg-white/5 hover:text-gray-200'}`}
                      >
                        {item.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="border-t border-white/5 pt-4 space-y-2 px-3"
              >
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { onNavigate('contact'); setIsOpen(false); }}
                  className={`block text-left w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors ${currentPage === 'contact' ? 'text-brand-accent' : 'text-white'}`}
                >
                  Contact
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { onNavigate('book-call'); setIsOpen(false); }}
                  className="w-full flex items-center justify-center py-3 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-sm font-semibold text-white shadow-xl hover:brightness-110 active:scale-98 transition-all duration-200"
                >
                  Book Strategy Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
