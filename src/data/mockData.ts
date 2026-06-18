import { Service, CaseStudy, BlogPost, FAQItem, PricingPlan } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'ai-agents',
    title: 'Autonomous AI Agents',
    shortDesc: 'Custom self-correcting neural workers that execute complex, multi-modal workflows and make database-driven operational decisions 24/7.',
    icon: 'Bot',
    description: 'Our Autonomous AI Agents are engineered to act as permanent digital employees. Using state-of-the-art cognitive planning architectures, they autonomously interact with your enterprise APIs, analyze real-time business documents, handle multi-step decisions, and self-correct when encountering runtime errors.',
    features: [
      'Self-correcting loop and planning architectures',
      'Advanced tool-use with databases and APIs',
      'Structured schema outputs (JSON compliance)',
      'Continuous memory state persistence between runs',
      'Cognitive vector-based agent routing'
    ],
    benefits: [
      'Reduce core administrative overhead by 85%',
      'Achieve standard sub-second decision making response times',
      'Zero training lag - agents acquire company context instantly',
      'Infinite scalability without headcount expansion'
    ],
    process: [
      'API Mapping & Authentication Secure Handshake',
      'Cognitive Workflow Designing & Tool-Calling Graphs',
      'Evaluation & Guardrails (Accuracy Testing)',
      'Shadow Launch with Human-in-the-loop oversight'
    ],
    duration: '4-6 weeks implementation',
    priceRange: '$12,000 - $25,000+'
  },
  {
    id: 'ai-chatbots',
    title: 'Cognitive RAG Chatbots',
    shortDesc: 'Context-aware conversational interfaces backed by multi-vector RAG search over your proprietary PDFs, wikis, and system databases.',
    icon: 'MessageSquare',
    description: 'Stop delivering broken chatbot customer experiences. We craft enterprise-grade custom Knowledge Assistants utilizing advanced Retrieval-Augmented Generation (RAG). By reading complex data from multiple pipelines and enforcing strict context barriers, we achieve zero hallucination conversational systems.',
    features: [
      'Multi-vector data citation and search',
      'Real-time citation reference tracing',
      'Semantic chunking and hybrid dense-sparse retrieval',
      'Multilingual auto-translation (95+ languages)',
      'Strict brand guardrails with zero prompt injection risks'
    ],
    benefits: [
      'Autonomously resolve up to 70% of customer tickets',
      'Eliminate traditional knowledge silos for internal teams',
      'Instant answers with strict, hyper-accurate citation links',
      '24/7 secure brand representation and conversions'
    ],
    process: [
      'Data Source Audit & Ingestion Mapping',
      'Vector Embedding Setup & Chunking Strategy',
      'Prompt Alignment & Semantic Guardrail Configuration',
      'Integrations with Slack, Web Widget, or Teams'
    ],
    duration: '3-5 weeks implementation',
    priceRange: '$8,000 - $18,000'
  },
  {
    id: 'workflow-automation',
    title: 'End-to-End Workflow Automation',
    shortDesc: 'Orchestrating disconnected SaaS applications with complex event-driven logic pipelines to completely eliminate tedious human clicks.',
    icon: 'Zap',
    description: 'Ditch the mechanical manual work. We construct highly resilient, serverless integration systems connecting your disparate corporate web tools. From complex trigger trees to custom API endpoints, we glue together your tech stack.',
    features: [
      'Complex multi-path flowcharts with fault tolerance',
      'Custom webhook hooks and asynchronous polling',
      'Real-time system data synchronization patterns',
      'Instant logging dashboards with debug triggers',
      'Automatic failover recovery protocols'
    ],
    benefits: [
      'Save thousands of manual data-entry staff hours yearly',
      'Eradicate transcription and human copy-paste errors',
      'Real-time dashboard updates across your CRM and systems',
      'Establish robust system architectures that never sleep'
    ],
    process: [
      'System-wide Workflow Mapping & Gap Assessment',
      'Event Payload Schema Specifications Schema design',
      'Integration Pipeline Building in Make, Zapier, or n8n',
      'Comprehensive Scenario Stress-Testing'
    ],
    duration: '2-4 weeks implementation',
    priceRange: '$5,000 - $15,000'
  },
  {
    id: 'crm-automation',
    title: 'Intelligent CRM Automation',
    shortDesc: 'Turn stale lead histories into dynamic revenue systems with automated context enrichments, engagement prompts, and smart pipeline routing.',
    icon: 'Users',
    description: 'Transform your Hubspot, Salesforce, or Pipedrive into an automated pipeline powerhouse. We construct predictive routing workflows, auto-enrich new contacts via custom scrapers, and programmatically assign pipeline accounts using real-time fit criteria.',
    features: [
      'Automated customer contextual social scraping',
      'Predictive fit scoring models based on buyer signals',
      'Adaptive outreach draft generators with high conversion rates',
      'Real-time automated custom pipeline progress cards',
      'Intelligent duplicate resolution algorithms'
    ],
    benefits: [
      'Decrease response times from hours to literal minutes',
      'Boost active visual pipeline visibility by 400%',
      'Ensure sales teams only focus on high-ticket ready leads',
      'Stop manually entering names, roles, or organization profiles'
    ],
    process: [
      'Sales CRM Schema Mapping & Custom Properties Setup',
      'Leads Sourcing & API Scraping Flowchart Blueprint',
      'Auto-enrichment Pipeline Integration Scripting',
      'Sales Team Workflow Onboarding & Playbooks'
    ],
    duration: '3-5 weeks implementation',
    priceRange: '$7,000 - $16,000'
  },
  {
    id: 'lead-qualification',
    title: 'Hyper-Speed Lead Qualification',
    shortDesc: 'Instant automated assessment, validation, and rich profile generation of active website leads as soon as they submit forms.',
    icon: 'Filter',
    description: 'Ensure you never miss a hot lead again. The second a lead registers on your corporate site, our systems trigger real-time fit parsing, query commercial databases for firmographic profiles, generate a personalized executive summary, and book them.',
    features: [
      'Instantly query external databases (Apollo, LinkedIn)',
      'Contextual AI scoring against Ideal Customer Profiles (ICPs)',
      'Dynamic automated custom calendar booking routing paths',
      'Personalized outreach email or SMS drafts created',
      'Instant Slack alerts with full executive profile maps'
    ],
    benefits: [
      'Achieve 10x higher booking rates through instant scheduling',
      'Equip Account Executives with rich account context prior to calls',
      'Prevent spam and unqualified traffic from booking slots',
      'Optimize media budgets with instant feedback loops'
    ],
    process: [
      'Define ICP Benchmarks & Scoring Matrices',
      'Website Form Hooks & Event Sourcing Setup',
      'Corporate Profile Enrichment API Glueing',
      'Calendar Routing & Alert Integrations'
    ],
    duration: '2-4 weeks implementation',
    priceRange: '$6,000 - $12,000'
  },
  {
    id: 'business-tools',
    title: 'Internal Automation Portal',
    shortDesc: 'Custom centralized employee dashboards for document querying, dynamic marketing material generation, and automated reporting.',
    icon: 'FileText',
    description: 'Foster deep alignment. We custom code hyper-secure employee consoles where team members query internal documents with complete security, trigger dynamic marketing collateral, construct complex client reports, and manage cross-department automations.',
    features: [
      'Secure workspace identity (SSO Integrations ready)',
      'Custom styled dashboard with beautiful modern charts',
      'One-click PDF/PPT template content generator',
      'System task scheduling and process tracking logs',
      'Role-based granular database access permissions'
    ],
    benefits: [
      'Equip staff with localized superpowers securely',
      'Abolish manual spreadsheets for internal reporting metrics',
      'Secure operational templates and prompt libraries',
      'Foster seamless inter-departmental collaborative automation'
    ],
    process: [
      'Identify Team Bottlenecks & Secure Access Needs',
      'Interface Mockups & User Navigation Design',
      'React Dashboard Development with Express/Vite Integration',
      'Employee Rollout, Feedback Loops, & Support Matrix'
    ],
    duration: '5-8 weeks implementation',
    priceRange: '$15,000 - $35,000+'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'vortex-logistics',
    title: 'Reducing Dispatch Latency by 92% with Autonomous Agents',
    client: 'Vortex Global Logistics',
    industry: 'Logistics & Supply Chain',
    metric: '92%',
    metricLabel: 'Reduction in Dispatch Idle Time',
    shortDesc: 'Implementing dual-agent neural cognitive workers that parse freight receipts, match global carriers, and route digital billing schemas instantly.',
    challenge: 'Vortex Logistics processed hundreds of daily carrier billing sheets manually. Human dispatchers took 45 minutes per order verifying weights, freight classifications, and regional routes, leading to carriers idling and severe bottleneck backlogs.',
    solution: 'We deployed self-correcting neural agents using LLM tool-calling paths. These agents instantly extracted multi-modal receipt documents, queried Vortex CRM database endpoints for preferred carriers, negotiated rates via pre-routed APIs, and dispatched digitally in under 90 seconds.',
    process: [
      'Audited past 10,000 dispatch logs and exception vectors',
      'Built custom OCR parsers powered by LLM layout extraction models',
      'Programmed carrier tool-routing matrices with automatic rate filters',
      'Integrated real-time WhatsApp & Slack dispatch alerts'
    ],
    technology: ['Google Gemini API', 'TypeScript Server', 'Express.ts', 'Vector Databases', 'Tailwind CSS UI'],
    businessImpact: [
      'Average order dispatch time plummeted from 45 mins to 1.5 mins',
      'Carrier load optimization increased by 22% overall',
      'Saved approximately $180,000 in operational overtime salaries yearly',
      'Achieved a pristine 99.8% database schema mapping accuracy rate'
    ],
    testimonial: {
      quote: "The Autonomous Agent suite engineered by Nexus transformed our freight yard completely. Our billing workflows are seamless and the accuracy rate is stunning.",
      author: "Marcus Vance",
      role: "VP of Supply Chain, Vortex Global",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    }
  },
  {
    id: 'fintech-apex',
    title: 'Scaling Active Customer Support Without Expansion',
    client: 'Apex Fintech Solutions',
    industry: 'Financial Technology',
    metric: '72%',
    metricLabel: 'Autonomously Answered User Tickets',
    shortDesc: 'Building multi-vector citation conversational interfaces backed by hybrid neural search across proprietary compliance PDFs.',
    challenge: 'Apex Fintech faced a massive influx of retail user tickets about changing global banking regulations. Scaling the support staff was impossible due to strict federal compliance training requirements and exorbitant hiring constraints.',
    solution: 'We engineered a highly secure, context-bounded RAG chat platform. The system uses a dual hybrid-dense search mechanism to query 4,000+ pages of compliance PDF manuals, outputting accurate answers complete with precise source citations in real-time.',
    process: [
      'Configured semantic vector indexes over PDF and PDF manuals',
      'Programmed metadata filters to isolate account-specific tiers',
      'Set strict prompt safety barriers to block regulatory advice',
      'Connected system endpoints dynamically to Salesforce CRM'
    ],
    technology: ['Next-gen Embeddings', 'LlamaIndex RAG', 'React 19 Frontend', 'Express Core API'],
    businessImpact: [
      '72% of customer compliance inquiries resolved without agent handoff',
      'Customer support wait times dropped from 24 hours to sub-3 seconds',
      'Zero documented compliance hallucinations across 150k+ conversations',
      'Saved estimated $340,000 in outsourced agent support retainer fees'
    ],
    testimonial: {
      quote: "Most chatbots are just toys. Nexus built a secure banking compliance system that acts with precision. Our users get instant trust-worthy answers.",
      author: "Juliana Reyes",
      role: "Chief Compliance Officer, Apex Fintech",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
    }
  },
  {
    id: 'lead-cascade',
    title: 'Sealing Revenue Leaks with Instant Lead Qualification',
    client: 'Cascade B2B SaaS',
    industry: 'Enterprise Software',
    metric: '4.8x',
    metricLabel: 'Increase in Scheduled Booked Calls',
    shortDesc: 'Automating firmographic contact scraping and predictive fitness scoring, reducing booking latency from hours to seconds.',
    challenge: 'Cascade generated hundreds of premium enterprise leads per week. However, SDR outreach was delayed by average response cycles of 8 hours, causing hot buyers to purchase from competitors.',
    solution: 'We built a hyper-speed automated lead enrichment pipeline. The second a sign-up triggers, we cross-reference Apollo databases, perform custom profile scrapers, score the account, and dynamically route them to preferred calendar schedules.',
    process: [
      'Designed a multi-dimensional ICP scoring model inside Google sheets',
      'Engineered backend API handlers connecting web-forms and Apollo APIs',
      'Configured intelligent round-robin Salesforce integration triggers',
      'Deployed real-time alerts to Slack mapping decision-maker data'
    ],
    technology: ['Vite Client', 'Vercel API Handler', 'Apollo DB APIs', 'Salesforce Integrations'],
    businessImpact: [
      'Lead response latency collapsed from 8 hours to 12 seconds',
      'Active Sales Qualified Meetings booked rose by 480% in 60 days',
      'Decreased outbound SDR cost-per-lead acquisition by 43%',
      'Eliminated manual, non-productive contact prospecting completely'
    ],
    testimonial: {
      quote: "Nexus built the ultimate pipeline engine. We hook up their system and meeting bookings immediately shoot up. Incredible ROI.",
      author: "David Stern",
      role: "Growth Director, Cascade SaaS",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    }
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'building-resilient-ai-agents',
    title: 'The Master Blueprint for Building Highly Resilient AI Agents in 2026',
    category: 'Engineering & Architecture',
    readTime: '8 min read',
    date: 'June 14, 2026',
    author: {
      name: 'Elena Petrov',
      role: 'Head of Automation, Nexus',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
    },
    summary: 'A deep architectural guide showing how to build autonomous LLM cognitive workers that recover from API timeouts, handle edge cases, and maintain long-term workflow state.',
    content: [
      'In early 2026, the global corporate mindset shifted completely. Businesses no longer wanted simple chatbots. The demand is for fully autonomous digital employees - AI Agents capable of handling complex integrations, reading files, and writing data.',
      'Yet, 90% of development teams fail here because they treat agents like a simple prompt. In reality, modern agents are full-fledged software programs. They must survive API timeouts, missing parameters, and runtime logic exceptions.',
      'Our architectural design guidelines center on a few key pillars: 1. Strict tool schema verification using JSON schema models. 2. A persistent, long-term PostgreSQL database memory table matching conversation threads. 3. A robust human-in-the-loop fallback mechanism.',
      'By implementing self-correcting cognitive loops, our agents inspect their own trace errors, feed the bug log back into their prompt stack, and try alternative API tools autonomously.',
      'To build a future-proof workplace, ensure your system handles edge situations gracefully and maintains high auditability at every step.'
    ]
  },
  {
    id: 'advanced-rag-vectordb-strategies',
    title: 'Stop the Hallucinations: Advanced Retrieval-Augmented Generation (RAG) Explained',
    category: 'AI Strategy',
    readTime: '6 min read',
    date: 'May 28, 2026',
    author: {
      name: 'Dr. Aaron Chen',
      role: 'Principal Neural Engineer',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
    },
    summary: 'How multi-vector search schemes, hybrid dense-sparse index routing, and semantic paragraph chunking can create bulletproof compliance systems with zero hallucination risk.',
    content: [
      'Most enterprise development teams think setting up RAG is as simple as running a pipeline on LangChain. They dump thousands of complex PDF pages into a basic vector index, write a query, and expect perfect compliance responses.',
      'Then, the warnings emerge: chatbots inventing financial metrics or quoting page 15 terms to answer a page 100 clause. This is because basic semantic search fails at extracting structured tabular context or recognizing logical paragraphs.',
      'We minimize these failures through a master pattern: hybrid dense-sparse search. Dense embeddings capture semantic themes, while sparse indices match specific keywords (like regulatory IDs or legal terms). Combined, they yield incredibly targeted results.',
      'Next, we enforce granular document metadata. When a user queries compliance terms, the agent pre-filters documents by the client’s industry and state. This limits matching noise, saving CPU, and accelerating responses.',
      'Embracing these steps ensures your conversational chatbot delivers precise, accurate citations, and functions as a secure business resource.'
    ]
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'General Process',
    question: 'How does your onboarding and delivery process work?',
    answer: 'We operate in 4 distinct phases: 1. A deep Diagnostic Audit mapping your manual bottlenecks. 2. Blueprint Flowcharts laying out API tool architectures. 3. System building & automated Evaluation testing. 4. A Shadow Launch with gradual human-in-the-loop controls. This guarantees maximum safety and high reliability before complete production handoff.'
  },
  {
    category: 'Security & Compliance',
    question: 'Is my internal company data safe? Where is it processed?',
    answer: 'Data sovereignty is our primary design constraint. We do not use your proprietary documents or customer databases to train public models. All vector databases, embeddings pipelines, and server codes are built inside customized secure cloud environments (e.g. Google Cloud, AWS) with rigorous SOC-2 type encryption.'
  },
  {
    category: 'Pricing & Return on Investment',
    question: 'What is the standard investment level for automated enterprise solutions?',
    answer: 'Our standard consulting engagements start at $5,000 for simple workflow automations, up to $35,000+ for unified multi-tier Autonomous Agent portals. Most clients experience full payback in human labor saving within 90 days of launch, achieving upwards of 400% operational ROI in Year 1.'
  },
  {
    category: 'Support & Updates',
    question: 'Do you provide ongoing support after the system is launched?',
    answer: 'Yes, we provide ongoing maintenance retainer support packs. This includes continuous monitoring of API integrations, model performance optimization, prompt alignment updates, and bug fixes to ensure your software never sleeps.'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter Automation',
    price: '4,900',
    period: 'one-time setup',
    description: 'Perfect for fast-growing businesses looking to eliminate manual CRM work and automate standard SaaS triggers.',
    features: [
      'up to 3 SaaS platform integrations',
      'Fault-tolerant workflow szenarios (Make/n8n/Zapier)',
      '1 Custom RAG chat widget (basic docs)',
      'Secure API variables configuration',
      '30 Days priority email support'
    ],
    popular: false,
    ctaText: 'Unlock Starter Power'
  },
  {
    name: 'Enterprise Agent Matrix',
    price: '14,500',
    period: 'one-time setup',
    description: 'Our flagship offer. Autonomous cognitive worker agent systems integrating with internal databases to execute multi-step workflows.',
    features: [
      '2 Fully autonomous neural AI Agents',
      'Multi-vector RAG integration (up to 5,000 pages)',
      'API Tool-Calling structures configuration',
      'Interactive Custom Central Dashboard',
      'Evaluation reports & strict brand guardrail setup',
      '90 Days comprehensive maintenance retainers'
    ],
    popular: true,
    ctaText: 'Deploy AI Employees'
  },
  {
    name: 'Dedicated AI Partner',
    price: '6,000',
    period: 'monthly retainer',
    description: 'An elite fractional AI Team acting as your primary automation architects and developers month after month.',
    features: [
      'Unlimited workflow pipeline builds',
      'Ongoing model fine-tuning & prompt alignments',
      'Custom API endpoints development',
      'Granular performance audit dashboards',
      'Guaranteed 12-hour response SLA',
      'Weekly strategy & progress reports'
    ],
    popular: false,
    ctaText: 'Partner with Elite Architects'
  }
];
