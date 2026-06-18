import { useState } from 'react';
import { PageId } from '../types';
import { BLOG_POSTS } from '../data/mockData';
import { ArrowLeft, Clock } from 'lucide-react';
import ScrollReveal, { StaggerContainer } from '../components/ScrollReveal';

interface BlogSingleProps {
  onNavigate: (page: PageId) => void;
}

export default function BlogSingle({ onNavigate }: BlogSingleProps) {
  const [selectedPostId, setSelectedPostId] = useState<string>(BLOG_POSTS[0].id);

  const currentPost = BLOG_POSTS.find(p => p.id === selectedPostId) || BLOG_POSTS[0];

  return (
    <div className="relative pt-32 pb-24 bg-[#050507] text-left">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Navigation Selector back bar */}
        <ScrollReveal variant="fade-down" duration={0.6}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-8 gap-4">
            <button 
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Journal Log
            </button>

            {/* Selector */}
            <div className="flex items-center space-x-3 bg-white/5 p-1 px-3 rounded-xl border border-white/10">
              <span className="text-xs text-gray-400 font-mono">Viewing Spec:</span>
              <select 
                value={selectedPostId} 
                onChange={(e) => setSelectedPostId(e.target.value)}
                className="bg-transparent text-xs font-bold font-display text-white border-none focus:outline-none cursor-pointer"
              >
                {BLOG_POSTS.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#050507] text-white">
                    {p.category}: {p.title.slice(0, 20)}...
                  </option>
                ))}
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Article Heading */}
        <ScrollReveal variant="fade-up" duration={0.8}>
          <div className="space-y-6">
            <div className="flex items-center space-x-4 text-xs font-mono text-brand-accent">
              <span>{currentPost.category}</span>
              <span>•</span>
              <div className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1" />
                <span>{currentPost.readTime}</span>
              </div>
              <span>•</span>
              <span>{currentPost.date}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-tighter">
              {currentPost.title}
            </h1>

            {/* Author Block */}
            <div className="flex items-center space-x-3 border-y border-white/5 py-6">
              <img 
                src={currentPost.author.avatar} 
                alt={currentPost.author.name}
                className="w-12 h-12 rounded-full object-cover border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div>
                <h5 className="text-sm font-semibold text-white">{currentPost.author.name}</h5>
                <p className="text-xs text-gray-500">{currentPost.author.role}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Article Body */}
        <StaggerContainer className="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed font-sans max-w-3xl">
          {currentPost.content.map((paragraph, index) => (
            <ScrollReveal key={index} variant="fade-up" duration={0.6}>
              <p>{paragraph}</p>
            </ScrollReveal>
          ))}
        </StaggerContainer>

        {/* Subscribe Footer inline */}
        <ScrollReveal variant="scale" duration={0.75}>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 space-y-4">
            <h4 className="font-display font-semibold text-xl text-white">Unlock Ongoing Intelligence</h4>
            <p className="text-xs text-gray-400 leading-normal">
              Join 12,000+ engineers receiving our weekly breakdowns of multi-vector compliance models, agent tooling state persistent databases, and ROI.
            </p>
            <div className="flex max-w-md rounded-xl overflow-hidden bg-white/5 border border-white/10 p-1 focus-within:border-brand-primary">
              <input 
                type="email" 
                placeholder="enter enterprise email" 
                required
                className="w-full bg-transparent px-3 py-2 text-xs text-white focus:outline-none"
              />
              <button className="px-5 py-2 rounded-lg bg-brand-primary text-xs font-bold text-white hover:bg-brand-primary/80 transition-colors cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
}
