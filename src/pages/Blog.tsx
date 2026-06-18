import { useState } from 'react';
import { PageId } from '../types';
import { BLOG_POSTS } from '../data/mockData';
import { ArrowRight, Search, Clock } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface BlogProps {
  onNavigate: (page: PageId) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredPosts = BLOG_POSTS.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Title */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-secondary">
              // CORPORATE INSIGHTS CHANNELS
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-white tracking-tight">
              Advanced Automation Intelligence
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl leading-relaxed">
              Read comprehensive technical journals detailing vector indices, hybrid RAG embeddings, and secure cognitive state loops written by our principal neural architects.
            </p>
          </div>
        </ScrollReveal>

        {/* Search Bar */}
        <ScrollReveal variant="fade-up" duration={0.6} delay={0.1}>
          <div className="max-w-md flex items-center bg-white/5 border border-white/10 p-2.5 rounded-xl focus-within:border-brand-primary transition-all">
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input 
              type="text" 
              placeholder="Search cognitive records, RAG models, etc..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-white placeholder-gray-500 focus:outline-none"
            />
          </div>
        </ScrollReveal>

        {/* Blog Post List */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <ScrollReveal key={post.id} variant="fade-up" duration={0.75}>
              <div 
                onClick={() => onNavigate('blog-single')}
                className="p-8 rounded-2xl bg-[#0b1020]/20 border border-white/5 hover:border-brand-primary/30 hover:bg-white/[0.04] transition-all duration-300 glass-card flex flex-col justify-between h-[360px] cursor-pointer hover:scale-[1.01]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xxs font-mono text-brand-accent">
                    <span>{post.category}</span>
                    <div className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-gray-500" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white line-clamp-2 leading-snug">{post.title}</h3>
                  <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{post.summary}</p>
                </div>

                <div className="border-t border-white/5 pt-6 flex items-center justify-between text-xs font-semibold text-brand-accent uppercase tracking-wider">
                  <span>Unlock Advanced Article</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </StaggerContainer>

      </div>
    </div>
  );
}
