/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'service-single'
  | 'solutions'
  | 'industries'
  | 'case-studies'
  | 'case-study-single'
  | 'pricing'
  | 'blog'
  | 'blog-single'
  | 'contact'
  | 'faq'
  | 'book-call';

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  icon: string; // Lucide icon name
  description: string;
  features: string[];
  benefits: string[];
  process: string[];
  duration: string;
  priceRange: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  metric: string;
  metricLabel: string;
  shortDesc: string;
  challenge: string;
  solution: string;
  process: string[];
  technology: string[];
  businessImpact: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    avatar: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  summary: string;
  content: string[]; // array of paragraphs or markdown sections
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  ctaText: string;
}
