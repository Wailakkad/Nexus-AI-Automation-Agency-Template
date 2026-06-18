/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';

// Global Layout Sheets
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// 14 Modular Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceSingle from './pages/ServiceSingle';
import Solutions from './pages/Solutions';
import Industries from './pages/Industries';
import CaseStudies from './pages/CaseStudies';
import CaseStudySingle from './pages/CaseStudySingle';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import BlogSingle from './pages/BlogSingle';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import BookCall from './pages/BookCall';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  // Reusable component variations (toggled inside the Home / layout systems in real-time)
  const [heroVariant, setHeroVariant] = useState<'linear' | 'ambient' | 'grid'>('linear');
  const [servicesLayout, setServicesLayout] = useState<'bento' | 'cards' | 'tabs'>('bento');
  const [caseStudyLayout, setCaseStudyLayout] = useState<'featured' | 'timeline' | 'grid'>('featured');

  // Auto-scroll to top on page navigate
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
  };

  const pagesMap: Record<PageId, ReactNode> = {
    home: (
      <Home 
        onNavigate={handleNavigate} 
        heroVariant={heroVariant}
        servicesLayout={servicesLayout}
        caseStudyLayout={caseStudyLayout}
      />
    ),
    about: <About onNavigate={handleNavigate} />,
    services: <Services onNavigate={handleNavigate} />,
    'service-single': <ServiceSingle onNavigate={handleNavigate} />,
    solutions: <Solutions onNavigate={handleNavigate} />,
    industries: <Industries onNavigate={handleNavigate} />,
    'case-studies': <CaseStudies onNavigate={handleNavigate} />,
    'case-study-single': <CaseStudySingle onNavigate={handleNavigate} />,
    pricing: <Pricing onNavigate={handleNavigate} />,
    blog: <Blog onNavigate={handleNavigate} />,
    'blog-single': <BlogSingle onNavigate={handleNavigate} />,
    contact: <Contact onNavigate={handleNavigate} />,
    faq: <FAQ onNavigate={handleNavigate} />,
    'book-call': <BookCall onNavigate={handleNavigate} />,
  };

  return (
    <div className="min-h-screen bg-[#050507] text-gray-100 flex flex-col font-sans antialiased relative selection:bg-brand-primary selection:text-white">
      
      {/* Absolute Ambient Background Decorators */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] ambient-glow-1 pointer-events-none opacity-20" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] ambient-glow-2 pointer-events-none opacity-15" />

      {/* 1. Navbar Shell */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 2. Primary Page Router Section */}
      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {pagesMap[currentPage]}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Footer Shell */}
      <Footer onNavigate={handleNavigate} />



    </div>
  );
}
