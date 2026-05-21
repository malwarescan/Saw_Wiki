import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Compass,
  DollarSign,
  Users,
  ShoppingBag,
  ShieldCheck,
  Cpu,
  Layers,
  ClipboardList,
  Database,
  Bookmark,
  Search,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  TrendingUp,
  Info,
  Sliders,
  Filter,
  Check,
  Share2,
  CheckSquare,
  BookMarked,
  Sparkles,
  ArrowRight,
  Calculator
} from 'lucide-react';

import { motion } from 'motion/react';
import { WikiPageId, Breadcrumb, ChecklistItem, GlossaryItem } from './types';
import { faqsByPage, evidenceFacts, glossaryList, initialChecklist } from './wikiData';
import { ValuationCalculator } from './components/ValuationCalculator';
import { DomainGenerator } from './components/DomainGenerator';
import { SAW_LINKS } from './sawLinks';
import { WIKI_BASE, wikiPageUrl, wikiPathForTab, tabFromPathname, WIKI_TAB_TO_SLUG } from './siteUrls';

export default function App() {
  const [activeTab, setActiveTab] = useState<WikiPageId>('wiki-home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqs, setExpandedFaqs] = useState<Record<string, boolean>>({});
  
  // Persistent Checklist State
  const [checklists, setChecklists] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem('sdw-checklists');
    return saved ? JSON.parse(saved) : initialChecklist;
  });

  // Hotlink App Images from wiki logo standards
  const logoImage = SAW_LINKS.logo;

  useEffect(() => {
    localStorage.setItem('sdw-checklists', JSON.stringify(checklists));
  }, [checklists]);

  // Sync wiki paths ↔ in-app tabs (canonical URLs on your-website.com, not saw.com)
  useEffect(() => {
    const tab = tabFromPathname(window.location.pathname);
    setActiveTab(tab);
  }, []);

  useEffect(() => {
    const onPopState = () => setActiveTab(tabFromPathname(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToTab = (tab: WikiPageId) => {
    const path = wikiPathForTab(tab);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setActiveTab(tab);
  };

  // Scroll to top + canonical URL on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
    setSearchQuery('');

    const slug = WIKI_TAB_TO_SLUG[activeTab];
    const canonical = slug ? wikiPageUrl(slug) : WIKI_BASE;
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = canonical;

    const slugLabel = slug?.replace(/-/g, ' ') ?? 'home';
    document.title = `${slugLabel.replace(/\b\w/g, (c) => c.toUpperCase())} | The Founder Domain Playbook`;
  }, [activeTab]);

  const handleToggleFaq = (id: string) => {
    setExpandedFaqs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleCheck = (id: string) => {
    setChecklists(prev =>
      prev.map(item => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  // Global Search Finder Function
  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const results: Array<{ type: 'page' | 'glossary' | 'faq'; title: string; desc: string; target: WikiPageId }> = [];

    // Search Page titles
    const routingSchema: Array<{ id: WikiPageId; name: string; matchTerms: string[] }> = [
      { id: 'domain-strategy', name: 'Startup Domain Strategy', matchTerms: ['brand', 'upgrade', 'tld', 'pricing'] },
      { id: 'domain-negotiation', name: 'Domain Acquisition & Negotiation', matchTerms: ['negotiate', 'offer', 'seller', 'lowball'] },
      { id: 'domain-broker', name: 'Premium Domain Broker Ecosystem', matchTerms: ['broker', 'saw.com', 'anonymous', 'middleman'] },
      { id: 'domain-marketplace', name: 'Domain Marketplaces & Dan.com', matchTerms: ['marketplace', 'afternic', 'sedo', 'listed'] },
      { id: 'domain-escrow', name: 'Securing Domain Escrows', matchTerms: ['escrow', 'safety', 'transfer', 'authorization'] },
      { id: 'ai-startup', name: 'AI Startup TLD Selections', matchTerms: ['ai', 'artificial', 'intelligence', 'naming', 'tech'] },
      { id: 'saas-domain', name: 'SaaS Domain Names & trust', matchTerms: ['saas', 'software', 'trust', 'b2b', 'prefixes'] },
      { id: 'master-checklist', name: 'Startup Domain Master Checklist', matchTerms: ['checklists', 'evaluations', 'trademark'] },
      { id: 'facts-evidence', name: 'Startup Domain Facts & Evidence Metrics', matchTerms: ['survey', 'research', 'metric', 'table'] },
      { id: 'glossary', name: 'Founder Domain Glossary', matchTerms: ['definitions', 'terms', 'dictionary', 'lexicon'] }
    ];

    routingSchema.forEach(page => {
      if (page.name.toLowerCase().includes(query) || page.matchTerms.some(term => term.includes(query))) {
        results.push({
          type: 'page',
          title: page.name,
          desc: `Navigate to comprehensive handbook guide inside ${page.name}.`,
          target: page.id
        });
      }
    });

    // Search Glossary items
    glossaryList.forEach(item => {
      if (item.term.toLowerCase().includes(query) || item.definition.toLowerCase().includes(query)) {
        results.push({
          type: 'glossary',
          title: `Glossary: ${item.term}`,
          desc: item.definition,
          target: 'glossary'
        });
      }
    });

    // Search FAQs
    Object.entries(faqsByPage).forEach(([pageId, items]) => {
      items.forEach(faq => {
        if (faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query)) {
          results.push({
            type: 'faq',
            title: `Q&A: ${faq.question}`,
            desc: faq.answer.slice(0, 140) + '...',
            target: pageId as WikiPageId
          });
        }
      });
    });

    return results.slice(0, 5);
  };

  const searchResults = getSearchResults();

  // Navigation schema lists
  const sidebarNavItems: Array<{ id: WikiPageId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'wiki-home', label: 'Start Here / Wiki Home', icon: BookOpen },
    { id: 'domain-strategy', label: 'Startup Domain Strategy', icon: Compass },
    { id: 'domain-negotiation', label: 'Domain Negotiation', icon: DollarSign },
    { id: 'domain-broker', label: 'Domain Brokerage', icon: Users },
    { id: 'domain-marketplace', label: 'Domain Marketplace', icon: ShoppingBag },
    { id: 'domain-escrow', label: 'Domain Escrow', icon: ShieldCheck },
    { id: 'ai-startup', label: 'AI Startup Domains', icon: Cpu },
    { id: 'saas-domain', label: 'SaaS Domain Names', icon: Layers },
    { id: 'master-checklist', label: 'Master Checklist', icon: ClipboardList },
    { id: 'facts-evidence', label: 'Facts & Evidence', icon: Database },
    { id: 'glossary', label: 'Founder Glossary', icon: Bookmark }
  ];

  // Helper render for Breadcrumb layout
  const getBreadcrumbs = (): Breadcrumb[] => {
    switch (activeTab) {
      case 'wiki-home':
        return [{ label: 'WIKI' }, { label: 'DASHBOARD' }];
      case 'domain-strategy':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'CORE CONCEPTS' }, { label: 'STRATEGY' }];
      case 'domain-negotiation':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'ACQUISITION' }, { label: 'NEGOTIATION' }];
      case 'domain-broker':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'ACQUISITION' }, { label: 'BROKER ECOSYSTEM' }];
      case 'domain-marketplace':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'TRANSACTIONS' }, { label: 'MARKETPLACES' }];
      case 'domain-escrow':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'TRANSACTIONS' }, { label: 'ESCROW' }];
      case 'ai-startup':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'EMERGING' }, { label: 'AI NAMING' }];
      case 'saas-domain':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'EMERGING' }, { label: 'SAAS CHANNELS' }];
      case 'master-checklist':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'UTILITIES' }, { label: 'MASTER CHECKLIST' }];
      case 'facts-evidence':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'UTILITIES' }, { label: 'FACTS & PROOFS' }];
      case 'glossary':
        return [{ label: 'WIKI', pageId: 'wiki-home' }, { label: 'GLOSSARY' }];
      default:
        return [{ label: 'WIKI' }];
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800 antialiased font-sans-full leading-normal">
      
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0C1E3E] text-slate-100 flex-shrink-0 border-r border-[#152e5a]">
        <div className="p-5 flex flex-col items-start space-[#0C1E3E] border-b border-[#152e5a]/80 bg-[#071328]">
          <div className="flex items-center space-x-2">
            <svg className="h-6 w-6 text-blue-500 fill-current" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="font-display-full text-base font-black tracking-tight text-white uppercase">Saw.com Wiki</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono font-medium tracking-wider mt-1 uppercase">Startup Domain Intelligence</span>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            Direct Handbooks
          </div>
          {sidebarNavItems.map(item => {
            const Icon = item.icon;
            const IsActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateToTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 text-xs font-semibold rounded-lg transition-all text-left cursor-pointer ${
                  IsActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 ${IsActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Partner Block */}
        <div className="p-4 border-t border-[#152e5a] bg-[#071328]/70 text-xs">
          <div className="bg-[#0C1E3E] p-3 rounded-lg border border-slate-700/50 space-y-2">
            <div className="flex items-center space-x-1 font-bold text-[#38BDF8] font-display-full">
              <span>Saw.com Spotlight</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
              The premier domain acquisition brokerage trusted by high-growth SaaS, Fintech, and AI startups worldwide.
            </p>
            <a
              href={SAW_LINKS.appraisals}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center space-x-1 text-[10px] text-white font-bold hover:underline"
            >
              <span>Explore Services</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile top app bar */}
      <header className="md:hidden bg-[#0C1E3E] text-white px-4 py-3.5 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-1 px-2 bg-slate-800 hover:bg-slate-750 rounded-lg text-white"
            title="Open Drawer"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display-full text-sm font-black tracking-wider uppercase text-white">Saw.com Domain Wiki</h1>
            <span className="text-[9px] text-blue-300 block font-mono">FOUNDER DECISION GUIDE</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {/* Quick search shortcut */}
          <button
            onClick={() => {
              navigateToTab('wiki-home');
              setTimeout(() => {
                const searchInput = document.getElementById('search-wiki-query');
                if (searchInput) searchInput.focus();
              }, 100);
            }}
            className="p-1.5 bg-slate-800 hover:bg-slate-750 text-slate-300 rounded"
            title="Search Wiki"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Floating full-screen mobile slideout menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="relative flex flex-col w-72 max-w-[80vw] bg-[#0C1E3E] text-white h-full shadow-2xl p-5 border-r border-[#152e5a]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-700/45">
              <div>
                <span className="font-display-full text-sm font-black tracking-tight text-white uppercase block">Saw.com Guide</span>
                <span className="text-[10px] text-slate-400 font-mono">FOUNDER HANDBOOKS</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-slate-400 hover:text-white hover:bg-slate-850 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4 space-y-1 custom-scrollbar">
              {sidebarNavItems.map(item => {
                const Icon = item.icon;
                const IsActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      navigateToTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 text-xs font-semibold rounded-lg transition-all text-left cursor-pointer ${
                      IsActive ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-slate-700/40">
              <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
                Need professional guidance? Consult private stealth domain brokers on our chat or outreach.
              </p>
              <a
                href={SAW_LINKS.home}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center space-x-1.5 text-xs text-[#38BDF8] font-bold"
              >
                <span>Navigate to Saw.com</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-6">
        
        {/* Top Header Controls with Breadcrumbs & Global Search */}
        <div className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-20 shadow-xs">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-1.5 text-[11px] font-mono tracking-wider font-semibold text-slate-500 uppercase">
            {getBreadcrumbs().map((b, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-slate-300">/</span>}
                {b.pageId ? (
                  <button
                    onClick={() => navigateToTab(b.pageId!)}
                    className="hover:text-blue-600 hover:underline cursor-pointer"
                  >
                    {b.label}
                  </button>
                ) : (
                  <span className={idx === getBreadcrumbs().length - 1 ? 'text-blue-600 font-bold' : ''}>
                    {b.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Interactive Global Search Widget */}
          <div className="relative w-full sm:w-72">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                id="search-wiki-query"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wiki articles, Q&As, rules..."
                className="w-full bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs text-slate-800 border border-slate-300 rounded-lg pl-9 pr-8 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Instant Search Dropdown Box */}
            {searchQuery && (
              <div className="absolute right-0 top-full mt-1.5 w-full sm:w-80 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden z-50 text-xs text-slate-700">
                <div className="bg-slate-50 px-3 py-1.5 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
                  {searchResults.length > 0 ? `Instant Matches (${searchResults.length})` : 'No matches found'}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {searchResults.map((res, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        navigateToTab(res.target);
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50/50 transition-colors block"
                    >
                      <div className="flex items-center space-x-1.5">
                        <span className={`inline-block px-1.5 py-0.2 text-[8px] font-bold uppercase rounded font-mono ${
                          res.type === 'page' ? 'bg-indigo-50 text-indigo-700' :
                          res.type === 'glossary' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                        }`}>
                          {res.type}
                        </span>
                        <span className="font-bold text-slate-800">{res.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{res.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Pages Area */}
        <div className="px-4 md:px-8 py-6 max-w-5xl mx-auto w-full flex-grow">
          
          {/* VIEW: WIKI DASHBOARD HOME */}
          {activeTab === 'wiki-home' && (
            <div id="view-wiki-home" className="space-y-8 animate-fade-in">
              {/* Premium Hero Banner */}
              <div className="bg-gradient-to-br from-primary-navy via-slate-900 to-[#1e293b] rounded-2xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative max-w-2xl space-y-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-[#38BDF8] border border-blue-400/30 font-mono tracking-wider">
                    COMPREHENSIVE FOUNDER REPOSITORY
                  </span>
                  <h2 className="font-display-full text-2xl md:text-3xl font-black tracking-tight leading-tight">
                    Secure Your Brand Identity in the Digital Real Estate Market.
                  </h2>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-xl">
                    Early alignment on naming shapes capital efficiency, enterprise value, and trademark defensibility. Welcome to the authoritative guide on stealth acquisitions, evaluations, and escrow safety.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      onClick={() => navigateToTab('domain-strategy')}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-xs cursor-pointer"
                    >
                      Browse Handbooks
                    </button>
                    <button
                      onClick={() => {
                        const calculatorEl = document.getElementById('valuation-appraisal-calculator');
                        if (calculatorEl) calculatorEl.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-4 py-2 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600 text-slate-100 font-semibold text-xs rounded-lg transition-all"
                    >
                      Appraisal Calculator
                    </button>
                  </div>
                </div>
              </div>

              {/* Founder Scenarios Grid */}
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between">
                  <h3 className="font-display-full text-base font-black tracking-tight text-slate-900">Founder Naming Scenarios</h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">Custom tactical pathways for every stage of your venture</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Card 1: Launch */}
                  <div
                    onClick={() => navigateToTab('domain-strategy')}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500 transition-all cursor-pointer hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">01</div>
                      <h4 className="font-display-full font-bold text-sm text-slate-800 group-hover:text-blue-600">The Budget Launch</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Learn how to secure clean, highly-brandable prefixes and TLDs when capital is concentrated purely on product development.
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 flex items-center space-x-0.5 mt-3">
                      <span>View Strategy</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Card 2: Upgrade */}
                  <div
                    onClick={() => navigateToTab('domain-strategy')}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500 transition-all cursor-pointer hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">02</div>
                      <h4 className="font-display-full font-bold text-sm text-slate-800 group-hover:text-blue-600">Premium Exact Upgrade</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Strategies for funded startups upgrading of sister extensions (.ai, .co) to exact match .com to build absolute digital dominance.
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 flex items-center space-x-0.5 mt-3">
                      <span>View Strategy</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Card 3: Taken .com */}
                  <div
                    onClick={() => navigateToTab('domain-negotiation')}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500 transition-all cursor-pointer hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-sm">03</div>
                      <h4 className="font-display-full font-bold text-sm text-slate-800 group-hover:text-blue-600">Ideal Domain Is Taken</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        What to do when your target domain name is parked or owned anonymously by domain investors. Complete outreach mechanics.
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 flex items-center space-x-0.5 mt-3">
                      <span>View Negotiating</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Card 4: Valuation */}
                  <div
                    onClick={() => navigateToTab('facts-evidence')}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500 transition-all cursor-pointer hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-sm">04</div>
                      <h4 className="font-display-full font-bold text-sm text-slate-800 group-hover:text-blue-600">Fair Appraisal Comps</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Analyze factual comparative metrics and transaction pricing indicators to avoid typical buyer premium tax surcharges.
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 flex items-center space-x-0.5 mt-3">
                      <span>View Evidence Matrix</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Card 5: Professional Brokering */}
                  <div
                    onClick={() => navigateToTab('domain-broker')}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500 transition-all cursor-pointer hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">05</div>
                      <h4 className="font-display-full font-bold text-sm text-slate-800 group-hover:text-blue-600">Stealth Broker Acquisitions</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Leverage anonymous proxies to hide brand intentions and raise success rates of offline domain deal closing up to 4x.
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 flex items-center space-x-0.5 mt-3">
                      <span>View Brokerage Guide</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Card 6: Escrow Transfer Safety */}
                  <div
                    onClick={() => navigateToTab('domain-escrow')}
                    className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500 transition-all cursor-pointer hover:shadow-md group flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">06</div>
                      <h4 className="font-display-full font-bold text-sm text-slate-800 group-hover:text-blue-600">Escrow Safety Framework</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Mitigate legal hazards. Understand security checkpoints like DNS authentication keys and legal collateral holds.
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 flex items-center space-x-0.5 mt-3">
                      <span>View Escrow Handbook</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Embedded Tool Workspace: Valuation Calculator & suggestions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-4 bg-blue-600 rounded" />
                    <h3 className="font-display-full text-base font-black text-slate-900">Appraise Your Concepts</h3>
                  </div>
                  <ValuationCalculator />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-4 bg-purple-600 rounded" />
                    <h3 className="font-display-full text-base font-black text-slate-900">Concept Matrix Sandbox</h3>
                  </div>
                  <DomainGenerator />
                </div>
              </div>

              {/* Founder decision flow Timeline */}
              <div className="bg-slate-100/60 rounded-2xl p-6 border border-slate-250/50 space-y-4">
                <h3 className="font-display-full text-base font-black text-slate-900">Founders Naming Decision Journey</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                  <div className="space-y-1 relative pl-5 border-l-2 border-blue-500">
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 bg-blue-500 rounded-full" />
                    <span className="text-[10px] font-bold text-blue-600 font-mono">STEP 1</span>
                    <h5 className="font-bold text-xs text-slate-800">Concept Spin</h5>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Filter spelling by Radio test metrics & spelling counts.</p>
                  </div>
                  <div className="space-y-1 relative pl-5 border-l-2 border-[#a855f7]">
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 bg-[#a855f7] rounded-full" />
                    <span className="text-[10px] font-bold text-[#a855f7] font-mono">STEP 2</span>
                    <h5 className="font-bold text-xs text-slate-800">Defensive Audit</h5>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Examine matching .com domains and run clean global Trademark searches.</p>
                  </div>
                  <div className="space-y-1 relative pl-5 border-l-2 border-emerald-500">
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 bg-emerald-500 rounded-full" />
                    <span className="text-[10px] font-bold text-emerald-600 font-mono">STEP 3</span>
                    <h5 className="font-bold text-xs text-slate-800">Stealth Valuation</h5>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Appraise true fair-market value boundaries beforehand via comps matrix.</p>
                  </div>
                  <div className="space-y-1 relative pl-5 border-l-2 border-orange-500">
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 bg-orange-500 rounded-full" />
                    <span className="text-[10px] font-bold text-orange-600 font-mono">STEP 4</span>
                    <h5 className="font-bold text-xs text-slate-800">Secure Transfer</h5>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Deploy secure 301 authority routes and escrow payments securely.</p>
                  </div>
                </div>
              </div>

              {/* Spotlight Saw.com Action Strip */}
              <div className="bg-white rounded-xl border border-slate-200/85 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="space-y-1 flex-1 text-center md:text-left">
                  <h4 className="font-display-full font-bold text-base text-slate-900">Need Stealth Broker Assistance?</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Don\'t alert developers or sellers with your personal corporate emails. Let verified specialists at Saw.com acquire your premium brand safely at absolute rock-bottom prices.
                  </p>
                </div>
                <a
                  href={SAW_LINKS.appraisals}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all flex items-center space-x-1 whitespace-nowrap shadow-xs cursor-pointer"
                >
                  <span>Free Valuation Consult</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* VIEW: STRATEGY */}
          {activeTab === 'domain-strategy' && (
            <div id="view-domain-strategy" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Startup Domain Strategy</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-001 | Published by Editorial Team</p>
              </div>

              {/* Direct callout summary card */}
              <div className="relative pl-4 border-l-4 border-blue-600 bg-blue-50/50 p-4 rounded-r-lg max-w-3xl">
                <div className="flex items-start space-x-2.5 text-slate-800 font-medium text-xs leading-relaxed">
                  <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Direct Answer:</strong> While alternate extensions (.ai, .co, .io) offer great speed and cost-effective entry, matching your exact brand in a <strong>.com</strong> remains the global standard of authority. Leaking email traffic and mindshare to a premium .com alternative you do not own represents a serious tax on conversion and consumer credibility.
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display-full text-base font-bold text-slate-900">Evaluating Alternative Paths</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  In early phases, capital conservation takes precedence over brand prestige. If your ideal exact-match .com is owned by a speculator seeking $100k+, starting with a descriptive modifier (e.g., Get[Brand].com) is infinitely better than buying an obscure extension that fails phonetic comprehension tests.
                </p>

                {/* Bento layout for Upgrade Path & Leakages */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-5 border border-slate-200 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-blue-600 font-mono">THE CREDIBILITY PREMIUM</span>
                    <h4 className="font-bold text-sm text-slate-900 mt-1">Why Institutional VC Backing Prefers .com</h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Statistically, over 91% of tech unicorns running on alternative extensions eventually pay 5x-10x multipliers to rebrand to their exact-match .com after entering funding cycles. Having a clear domain strategy upfront prevents this "brand growth lease" surcharge.
                    </p>
                  </div>
                  <div className="bg-white p-5 border border-slate-200 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-[#a855f7] font-mono">DANGER: EMAIL TRAFFIC LEAKS</span>
                    <h4 className="font-bold text-sm text-slate-900 mt-1">Typo Spoofing & Phishing Hazards</h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      If you operate on a non-com (like brand.io) and do not own brand.com, up to 4.5% of partner emails, enterprise procurements, and user password reset requests will be sent to brand.com by habit. This poses deep compliance and privacy challenges.
                    </p>
                  </div>
                </div>
              </div>

              {/* Evaluation Checklist */}
              <div className="space-y-3">
                <h3 className="font-display-full text-base font-bold text-slate-900">Strategy Evaluation Checkpoints</h3>
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                  <div className="divide-y divide-slate-100">
                    {checklists.filter(i => i.category === 'domain-strategy').map(chk => (
                      <div key={chk.id} className="p-4 flex items-start space-x-3 hover:bg-slate-50/50 transition-colors">
                        <input
                          type="checkbox"
                          checked={chk.checked}
                          onChange={() => handleToggleCheck(chk.id)}
                          className="mt-1 h-3.5 w-3.5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                        />
                        <div>
                          <span className={`text-xs font-bold ${chk.checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                            {chk.label}
                          </span>
                          <p className="text-[11px] text-slate-500 mt-0.5">{chk.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* FAQ Accordions */}
              <div className="space-y-4">
                <h3 className="font-display-full text-base font-bold text-slate-900">Frequently Asked Strategy Questions</h3>
                <div className="space-y-2">
                  {faqsByPage['domain-strategy'].map(faq => {
                    const isOpen = !!expandedFaqs[faq.id];
                    return (
                      <div key={faq.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => handleToggleFaq(faq.id)}
                          className="w-full px-5 py-3.5 text-left font-bold text-xs flex justify-between items-center text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40 font-sans-full">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* VIEW: NEGOTIATION */}
          {activeTab === 'domain-negotiation' && (
            <div id="view-domain-negotiation" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Domain Acquisition & Negotiation</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-002 | stealth procurement pathways</p>
              </div>

              {/* Opening Offers Framework Box */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
                <h3 className="font-display-full text-base font-bold text-slate-900 flex items-center space-x-2">
                  <span className="p-1 px-1.5 bg-blue-50 text-blue-600 rounded text-xs font-mono font-bold">TACTIC</span>
                  <span>Opening Offers Framework</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Avoid alerting professional domain hoarders that you are backed by capital. Follow this structured outreach discipline:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-150">
                    <span className="font-bold text-blue-600 block mb-1">1. Assess Floor Value</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Never start contact without reviewing historical Sales Comps. Establish your target ceiling price first based on the concept\'s metrics.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-150">
                    <span className="font-bold text-blue-600 block mb-1">2. Anchor Conservatively Low</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Begin opening lines around 15-25% of your max budget capability. Create plausible arguments based on market friction records.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-150">
                    <span className="font-bold text-blue-600 block mb-1">3. Expect Deflection</span>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Professional domainers will counter with sky-high prices. Remain fully patient and let the timeline cool down before incrementing values.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive pre-negotiating steps */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-slate-800">
                  <h3 className="font-display-full text-base font-bold text-slate-900">Pre-Negotiation Checkpoints</h3>
                  <span className="text-[10px] font-bold text-blue-600 font-mono">SAW.COM STANDARD OPERATING PROCEDURE</span>
                </div>
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden divide-y divide-slate-100">
                  {checklists.filter(i => i.category === 'domain-negotiation').map(chk => (
                    <div key={chk.id} className="p-4 flex items-start space-x-3 hover:bg-slate-50/50 transition-colors">
                      <input
                        type="checkbox"
                        checked={chk.checked}
                        onChange={() => handleToggleCheck(chk.id)}
                        className="mt-1 h-3.5 w-3.5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                      />
                      <div>
                        <span className={`text-xs font-bold ${chk.checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                          {chk.label}
                        </span>
                        <p className="text-[11px] text-slate-500 mt-0.5">{chk.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accordion FAQ block */}
              <div className="space-y-4">
                <h3 className="font-display-full text-base font-bold text-slate-900">Negotiation Strategy FAQs</h3>
                <div className="space-y-2">
                  {faqsByPage['domain-negotiation'].map(faq => {
                    const isOpen = !!expandedFaqs[faq.id];
                    return (
                      <div key={faq.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => handleToggleFaq(faq.id)}
                          className="w-full px-5 py-3.5 text-left font-bold text-xs flex justify-between items-center text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* VIEW: DOMAIN BROKER */}
          {activeTab === 'domain-broker' && (
            <div id="view-domain-broker" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Premium Domain Broker Ecosystem</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-003 | Professional intermediary channels</p>
              </div>

              {/* Lead Paragraph & callout */}
              <p className="text-xs text-slate-600 leading-relaxed">
                Domain brokers act as your specialized strategic proxy, handling all contact with domain Registrants under a strict, anonymous, fiduciary mandate. Their key leverage points include global pricing visibility, verified registrars relationship networks, and transaction mechanics knowledge.
              </p>

              {/* Bento Grid: Role & Buyer vs Seller Leverage */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 border border-slate-200 rounded-lg space-y-2">
                  <span className="text-[10px] uppercase font-bold text-sky-600 font-mono">ANONYMITY SECURITY</span>
                  <h4 className="font-bold text-sm text-slate-900">Why Hiding Your VC Brand is Essential</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    If an outbound seller sees inquiries originating from your technology corporate domain or associates you with a funded investment fund, prices instantly surge of up to 450%. Brokers establish surrogate entities (e.g., shell LLCs) to prevent this price inflation.
                  </p>
                </div>
                <div className="bg-white p-5 border border-slate-200 rounded-lg space-y-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-600 font-mono font-bold">NEGOTIATION WEIGHTS</span>
                  <h4 className="font-bold text-sm text-slate-900">Closing Multi-Party Agreements</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Brokers evaluate registrar-level administrative blocks (like Trademark defense keys or legal claims locks) from multiple parties simultaneously, ensuring your startup transitions assets legally clean with zero post-deal default options.
                  </p>
                </div>
              </div>

              {/* Highlights List: When to engage */}
              <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-3">
                <h3 className="font-display-full text-xs font-bold uppercase tracking-wider text-slate-600">When to Engage a Broker</h3>
                <ul className="text-xs text-slate-500 space-y-2 font-medium">
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>The domain is currently inactive but registrant has disabled WHOIS profiles</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>High-value acquisitions exceeding $15,000 where payment safety is vital</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Multiple competing alternative domains across TLDs (.ai, .com) require screening</span>
                  </li>
                </ul>
              </div>

              {/* Interactive checklist */}
              <div className="space-y-3">
                <h3 className="font-display-full text-base font-bold text-slate-900">Broker Engagement Checkpoints</h3>
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden divide-y divide-slate-100">
                  {checklists.filter(i => i.category === 'domain-broker').map(chk => (
                    <div key={chk.id} className="p-4 flex items-start space-x-3 hover:bg-slate-50/50 transition-colors">
                      <input
                        type="checkbox"
                        checked={chk.checked}
                        onChange={() => handleToggleCheck(chk.id)}
                        className="mt-1 h-3.5 w-3.5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                      />
                      <div>
                        <span className={`text-xs font-bold ${chk.checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                          {chk.label}
                        </span>
                        <p className="text-[11px] text-slate-500 mt-0.5">{chk.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner grid link redirects matching partner listings */}
              <div className="space-y-3">
                <h3 className="font-display-full text-base font-bold text-slate-900">Recommended Services Partner</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <a href={SAW_LINKS.buyDomain} target="_blank" rel="noopener noreferrer" className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg block text-xs space-y-1 group">
                    <span className="font-bold text-slate-800 group-hover:text-blue-600 flex items-center justify-between">
                      <span>Buy Premium Domains</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                    <p className="text-[11px] text-slate-550">Browse absolute authority assets listed globally inside Saw.com holdings.</p>
                  </a>
                  <a href={SAW_LINKS.sell} target="_blank" rel="noopener noreferrer" className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg block text-xs space-y-1 group">
                    <span className="font-bold text-slate-800 group-hover:text-blue-600 flex items-center justify-between">
                      <span>Sell Your Inventory</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                    <p className="text-[11px] text-slate-550">Inquire to appraise, package, and list startup domain inventory at high value limits.</p>
                  </a>
                  <a href={SAW_LINKS.outboundBrokerage} target="_blank" rel="noopener noreferrer" className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg block text-xs space-y-1 group">
                    <span className="font-bold text-slate-800 group-hover:text-blue-600 flex items-center justify-between">
                      <span>Outbound Brokerage</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                    <p className="text-[11px] text-slate-550">Delegate full communication routes and acquisition structures to expert advocates.</p>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: DOMAIN MARKETPLACE */}
          {activeTab === 'domain-marketplace' && (
            <div id="view-domain-marketplace" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Domain Marketplaces & Platforms</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-004 | Platform comparison standards</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Afternic, Sedo, and Dan.com hold the largest inventories of registered domains. Understanding their specific transaction structures protects founders against high fees and ensures instantaneous digital deployment.
              </p>

              {/* Platform transaction models table */}
              <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-4 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700 font-display-full">
                  Marketplace Transaction Models Matrix
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100/50 border-b border-slate-200 font-bold text-slate-500 uppercase tracking-widest font-mono text-[9px]">
                        <th className="px-4 py-3">Model</th>
                        <th className="px-4 py-3">Closing Speed</th>
                        <th className="px-4 py-3">Typical Commission Fee</th>
                        <th className="px-4 py-3">Best Applied Scenario</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-800">Buy It Now (BIN)</td>
                        <td className="px-4 py-3 text-emerald-600 font-bold">1-4 Hours</td>
                        <td className="px-4 py-3 font-mono">15% - 25% (included in price)</td>
                        <td className="px-4 py-3 text-slate-500">Unprecedented speed - Instant auto Registrar API keys delivery.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-800">Make Offer</td>
                        <td className="px-4 py-3 text-amber-600 font-bold">1-7 Days</td>
                        <td className="px-4 py-3 font-mono">10% - 15% broker markup</td>
                        <td className="px-4 py-3 text-slate-500">Sellers open to flexible negotiation or competitive trade-ins.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-800">Lease to Own (LTO)</td>
                        <td className="px-4 py-3 text-blue-600 font-bold">Instant Activation</td>
                        <td className="px-4 py-3 font-mono">Interest rates vary (0-10%)</td>
                        <td className="px-4 py-3 text-slate-500">Early budget conservation. Safe escrow DNS routing while paying off.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Marketplace evaluation checklist */}
              <div className="space-y-3">
                <h3 className="font-display-full text-base font-bold text-slate-900">Marketplace Verification Checklist</h3>
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden divide-y divide-slate-100">
                  {checklists.filter(i => i.category === 'domain-marketplace').map(chk => (
                    <div key={chk.id} className="p-4 flex items-start space-x-3 hover:bg-slate-50/50 transition-colors">
                      <input
                        type="checkbox"
                        checked={chk.checked}
                        onChange={() => handleToggleCheck(chk.id)}
                        className="mt-1 h-3.5 w-3.5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                      />
                      <div>
                        <span className={`text-xs font-bold ${chk.checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                          {chk.label}
                        </span>
                        <p className="text-[11px] text-slate-500 mt-0.5">{chk.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs accordion */}
              <div className="space-y-4">
                <h3 className="font-display-full text-base font-bold text-slate-900">Marketplace Q&As</h3>
                <div className="space-y-2">
                  {faqsByPage['domain-marketplace'].map(faq => {
                    const isOpen = !!expandedFaqs[faq.id];
                    return (
                      <div key={faq.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => handleToggleFaq(faq.id)}
                          className="w-full px-5 py-3.5 text-left font-bold text-xs flex justify-between items-center text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* VIEW: COREGROUP ESCROW */}
          {activeTab === 'domain-escrow' && (
            <div id="view-domain-escrow" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Domain Escrow & Safety Checkpoints</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-005 | Mitigating transaction hazards</p>
              </div>

              {/* Left-highlight shield panel box */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-8 space-y-4">
                  <div className="p-5 bg-emerald-50 border border-emerald-250 rounded-xl relative overflow-hidden flex items-start space-x-3 text-xs">
                    <ShieldCheck className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-emerald-800 mb-1 font-display-full">The Escrow Standard of Safety</h4>
                      <p className="text-emerald-950 leading-relaxed">
                        Never wire purchase capital directly to sellers without a bonded, licensed escrow proxy handler (e.g., Partner escrow systems or Escrow.com). Escrow protocols hold transfer currency in federally insured financial state vaults, and only release them when administrative DNS authorization control passes and registrar transfers successfully clear.
                      </p>
                    </div>
                  </div>

                  {/* Transfer steps detailed */}
                  <div className="space-y-3">
                    <h3 className="font-display-full text-base font-bold text-slate-900">The 6-Step Domain Escrow Flow</h3>
                    <div className="border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-100">
                      {[
                        { step: '1', name: 'Sales Agreement', desc: 'Buyer and Seller outline exact price terms, installments schedule (LTO) and specify registrar-to-registrar routes.' },
                        { step: '2', name: 'Vault Funding', desc: 'Buyer initiates payment (wire, bank check, CC) into secure licensed escrow account vault.' },
                        { step: '3', name: 'Transfer Initiation', desc: 'The escrow officer issues safe green-light notification. Seller releases DNS auth code to Buyer registrar.' },
                        { step: '4', name: 'Registrar Assignment Check', desc: 'Sellers and admin locks are successfully updated. The Buyer assigns nameservers coordinates.' },
                        { step: '5', name: 'Compliance Cooling Period', desc: 'Escrow holds funds for standard 24-48 hours to confirm DNS integrity and operational stability.' },
                        { step: '6', name: 'Safe Asset Release', desc: 'Escrow dispenses transaction sum directly to Seller. Transfer milestone completed.' }
                      ].map((s, idx) => (
                        <div key={idx} className="p-4 flex items-start space-x-3.5 hover:bg-slate-50/50 transition-colors">
                          <span className="w-6 h-6 flex items-center justify-center bg-blue-50 text-blue-700 font-mono font-bold text-xs rounded-full border border-blue-100 flex-shrink-0">
                            {s.step}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-slate-800">{s.name}</span>
                            <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{s.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 space-y-4">
                  {/* Interactive steps sidebar list */}
                  <div className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-3 shadow-xs">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-widest block">Transfer Checklist</span>
                    <div className="space-y-3 divide-y divide-slate-100">
                      {checklists.filter(i => i.category === 'domain-escrow').map(chk => (
                        <div key={chk.id} className="flex items-start space-x-2 pt-2 first:pt-0">
                          <input
                            type="checkbox"
                            checked={chk.checked}
                            onChange={() => handleToggleCheck(chk.id)}
                            className="mt-1 h-3.5 w-3.5 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className={`text-[11px] font-bold ${chk.checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                              {chk.label}
                            </span>
                            <p className="text-[10px] text-slate-500 mt-0.5">{chk.details}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risks warning */}
                  <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-xl p-4 space-y-2 text-xs">
                    <h5 className="font-bold text-rose-800">Critical Risks Checklist:</h5>
                    <p className="text-[11px] leading-relaxed text-rose-950">
                      * Beware of "admin-only contact emails mismatch".<br />
                      * Verify registrar-level locking (ClientTransferProhibited tags) before initiating vault disbursements.<br />
                      * Always conduct reverse DNS checks on transfer IP ranges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: AI STARTUP DOMAINS */}
          {activeTab === 'ai-startup' && (
            <div id="view-ai-startup-domains" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">AI Startup Domain Strategy</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-006 | Intelligence extensions & trends</p>
              </div>

              {/* Introductory summary */}
              <p className="text-xs text-slate-600 leading-relaxed">
                The massive boom in Artificial Intelligence products has turned the <strong>.ai</strong> extension (technically ccTLD of Anguilla) into a premium strategic weapon. However, founders face deep trade-offs regarding long-term cost, brand security, and registration authority limits.
              </p>

              {/* Compare table: .ai vs .com */}
              <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-700 font-display-full">
                  TLD Conflict Matrix: .ai vs .com
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-105 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                        <th className="px-4 py-3">Selection Factor</th>
                        <th className="px-4 py-3">.ai TLD extensions</th>
                        <th className="px-4 py-3">.com TLD extensions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-800">Category Identity</td>
                        <td className="px-4 py-3 text-indigo-600 font-bold">Absolute Premium. Instantly signals intelligence / engineering targeting.</td>
                        <td className="px-4 py-3 text-slate-505">Standard global Authority. Fits general enterprise SaaS models perfectly.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-800">Registration Costs</td>
                        <td className="px-4 py-3 font-mono text-slate-600">Typically $50 - $150 / 2yr (Higher registry standard base).</td>
                        <td className="px-4 py-3 font-mono text-slate-600">Standard $10 - $18 / yr. Highly economic maintenance.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-slate-800">Defensive Expansion</td>
                        <td className="px-4 py-3 text-slate-500">Very easy to secure unique neologism compounds (e.g., mailflow.ai).</td>
                        <td className="px-4 py-3 text-slate-500">Highly saturated. Premium names are parked or require stealth outbounds.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Custom Naming Trends content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-white border border-slate-200 rounded-lg space-y-2">
                  <span className="text-[10px] font-bold text-purple-600 uppercase font-mono tracking-widest">TREND 1</span>
                  <h4 className="font-bold text-sm text-slate-900 font-display-full">Action-Oriented Abstract Spells</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Founders are pairing energetic action words with intelligence extensions to bypass expensive aftermarket acquisitions. Forms like "synthesize[Concept].ai" or "deploy[Brand].ai" rank highly for venture fundraising without costing Series-A capital.
                  </p>
                </div>
                <div className="p-5 bg-white border border-slate-200 rounded-lg space-y-2">
                  <span className="text-[10px] font-bold text-[#ec4899] uppercase font-mono tracking-widest">TREND 2</span>
                  <h4 className="font-bold text-sm text-slate-900 font-display-full">The .ai to .com Upgrade Path</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Startups typically validate products initially on a $120 .ai domain, then quietly acquire their exact matching .com via stealth domain brokers (like Saw.com) immediately upon closing Series A rounds. This minimizes upfront capital outlay when survival rates are uncertain.
                  </p>
                </div>
              </div>

              {/* Domain Defensibility checklist of naming */}
              <div className="p-5 border border-purple-250 bg-gradient-to-br from-purple-50/20 to-white rounded-lg space-y-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  <h4 className="font-bold text-xs text-purple-900 uppercase font-mono tracking-wider">Domain Defensibility Checklist</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Before finalizing your .ai or tech extension, pass these critical checkpoints:
                </p>
                <div className="space-y-2 text-xs text-slate-500 font-medium">
                  <div className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Radio phonetic compatibility code check:</strong> Check if sayable over vocal notes without spelling errors.</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Trademark clearance lookup:</strong> WIPO scan to confirm no funded SaaS matches candidate terms.</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Expansion capability paths check:</strong> Test if the keyword is versatile enough for scaling models.</span>
                  </div>
                </div>
              </div>

              {/* Recommended partner callouts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a href={SAW_LINKS.marketplace} target="_blank" rel="noopener noreferrer" className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-center text-xs group">
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 group-hover:text-blue-600 inline-flex items-center space-x-1">
                      <span>Premium .ai Marketplace Inventory</span>
                    </span>
                    <p className="text-[11px] text-slate-500">Access thousands of authority AI compounds curated by expert investors.</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-blue-600" />
                </a>
                <button onClick={() => {
                  const el = document.getElementById('valuation-appraisal-calculator');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }} className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-center text-xs text-left group">
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 group-hover:text-blue-600 inline-flex items-center space-x-1">
                      <span>Run AI Domain Valuation Tool</span>
                    </span>
                    <p className="text-[11px] text-slate-500">Appraise premium candidate names instantly to confirm baseline comps.</p>
                  </div>
                  <Calculator className="h-4 w-4 text-slate-400 group-hover:text-blue-600" />
                </button>
              </div>
            </div>
          )}

          {/* VIEW: SAAS DOMAIN NAMES */}
          {activeTab === 'saas-domain' && (
            <div id="view-saas-domains" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-250 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">SaaS Domain Strategy & Trust</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-CORE-007 | Trust hierarchies for software brands</p>
              </div>

              {/* Direct answer text callout */}
              <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-lg text-xs leading-relaxed max-w-3xl flex items-start space-x-2.5">
                <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>SaaS Trust Mandate:</strong> In B2B enterprise sales models, credibility is highly correlated with server-level endpoint security and corporate email authentication. Running on a generic unknown TLD reduces your email deliverability rates (DMARC scoring blocks) and increases friction during enterprise compliance evaluations.
                </span>
              </div>

              {/* Custom Concepts Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 border border-slate-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-blue-600 font-mono tracking-wider block">B2B TRUST INTEGRITY</span>
                  <h4 className="font-bold text-sm text-slate-950">Enterprise Procurement Pass-Rates</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    SaaS enterprises must clear rigorous IT procurement and compliance filters. Having a clean, authoritative exact-match domain (or standard modifier on .com) signals corporate stability and maturity, lowering legal friction.
                  </p>
                </div>
                <div className="p-5 bg-gradient-to-br from-[#0c1e3e] to-slate-900 text-white rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-blue-400 font-mono tracking-wider block">MODIFIERS vs THE WORLD</span>
                  <h4 className="font-bold text-sm text-white">"Get" or "Try" Prefixes vs Unknown TLDs</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    If exact-match .com is beyond early validation budgets, opting for prefix modifiers such as "get[Brand].com" or "try[Brand].com" is statistically far more trusted by enterprise admins than registering "brand[Brand].xyz". This keeps conversion parameters clean.
                  </p>
                </div>
              </div>

              {/* SaaS specific checklist evaluations */}
              <div className="space-y-3">
                <h3 className="font-display-full text-base font-bold text-slate-900">SaaS Naming Defensibility</h3>
                <div className="border border-slate-200 bg-white rounded-lg p-4 space-y-2 text-xs">
                  <div className="flex items-start space-x-2 text-slate-600">
                    <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span><strong>No Limiting Modifiers:</strong> Ensure you do not add modifiers (like "billing[Brand].com") that restrict future product expansions or pivot vectors.</span>
                  </div>
                  <div className="flex items-start space-x-2 text-slate-600">
                    <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Phonetic Harmony Check:</strong> Passes voice and podcast advertising audio assessments seamlessly.</span>
                  </div>
                  <div className="flex items-start space-x-2 text-slate-600">
                    <Check className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Competitive Typo Squat Clearance:</strong> Run defensive registrations of near spelling equivalents.</span>
                  </div>
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-4">
                <h3 className="font-display-full text-base font-bold text-slate-900">SaaS Domain FAQs</h3>
                <div className="space-y-2">
                  {faqsByPage['saas-domain'].map(faq => {
                    const isOpen = !!expandedFaqs[faq.id];
                    return (
                      <div key={faq.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => handleToggleFaq(faq.id)}
                          className="w-full px-5 py-3.5 text-left font-bold text-xs flex justify-between items-center text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="text-[10px] text-slate-400 font-mono text-right">
                Ref ID: SDW-CORE-042 | Generated by Saw.com Partners
              </div>
            </div>
          )}

          {/* VIEW: MASTER CHECKLIST */}
          {activeTab === 'master-checklist' && (
            <div id="view-master-checklist" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Startup Domain Master Checklist</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-TOOL-100 | Dynamic Interactive Checklists</p>
              </div>

              {/* Completion Progress Tracker */}
              {(() => {
                const total = checklists.length;
                const checked = checklists.filter(c => c.checked).length;
                const pct = Math.round((checked / total) * 100) || 0;
                return (
                  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-slate-800 font-display-full">Domain Clearance Progress</h4>
                      <p className="text-xs text-slate-500">Track clearance tasks completed across all strategic handbook stages.</p>
                    </div>
                    <div className="flex items-center space-x-3 w-full sm:w-auto">
                      <div className="flex-1 sm:w-48 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full transition-all duration-300" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-mono font-bold text-xs bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded">
                        {checked}/{total} ({pct}%)
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Categorized Interactive Checklist Boxes */}
              {['domain-strategy', 'domain-negotiation', 'domain-broker', 'domain-marketplace', 'domain-escrow'].map(cat => {
                const filtered = checklists.filter(c => c.category === cat);
                if (filtered.length === 0) return null;
                const catLabel = cat.split('-').map(w => w.toUpperCase()).join(' ');

                return (
                  <div key={cat} className="space-y-3">
                    <h3 className="font-display-full text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                      Category: {catLabel} Guidelines
                    </h3>
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                      {filtered.map(chk => (
                        <div key={chk.id} className="p-4 flex items-start space-[#0C1E3E] space-x-3 hover:bg-slate-50/50 transition-colors">
                          <input
                            type="checkbox"
                            checked={chk.checked}
                            onChange={() => handleToggleCheck(chk.id)}
                            className="mt-1 h-4 w-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className={`text-xs font-bold ${chk.checked ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                              {chk.label}
                            </span>
                            <p className="text-[11px] text-slate-500 mt-0.5">{chk.details}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Related link strip */}
              <div className="p-5 bg-[#0C1E3E] rounded-xl text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-white font-display-full">Need a Professional Appraisal Valuation?</h4>
                  <p className="text-xs text-slate-300">Don\'t open negotiation lines without checking professional comparables directories.</p>
                </div>
                <a
                  href={SAW_LINKS.appraisals}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all"
                >
                  Get Professional Appraisal
                </a>
              </div>
            </div>
          )}

          {/* VIEW: FACTS & EVIDENCE */}
          {activeTab === 'facts-evidence' && (
            <div id="view-facts-evidence" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Startup Domain Facts & Evidence Metrics</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-TOOL-200 | Verified Survey Comps Ledger</p>
              </div>

              {/* Educational header */}
              <p className="text-xs text-slate-600 leading-relaxed">
                Analyze verified institutional research data, WIPO historical dispute stats, and VC market trends mapping startup domain selection outcomes directly against commercial scale growth indicators.
              </p>

              {/* Dynamic structured data details table with Confidences badges & Outbounds links */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="p-4 bg-slate-50 border-b border-slate-200 font-display-full font-bold text-xs text-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span>Verified Domain Facts Evidence Register</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const csvContent = "data:text/csv;charset=utf-8," 
                          + ["Entity,Claim,Source,Confidence,Link"].join(",") + "\n"
                          + evidenceFacts.map(f => `"${f.entity}","${f.claim}","${f.sourceDate}","${f.confidenceScore}","${f.commercialPathUrl}"`).join("\n");
                        const encodedUri = encodeURI(csvContent);
                        const link = document.createElement("a");
                        link.setAttribute("href", encodedUri);
                        link.setAttribute("download", "startup_domain_facts_evidence_report.csv");
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded font-bold text-[10px] inline-flex items-center space-x-1"
                    >
                      <Database className="h-3.5 w-3.5 text-blue-600" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100/50 border-b border-slate-200 font-bold uppercase font-mono text-[9px] text-slate-550">
                        <th className="px-4 py-3">Institutional Entity</th>
                        <th className="px-4 py-3">Verified Research Claim / Metric Indicator</th>
                        <th className="px-4 py-3">Source & Date</th>
                        <th className="px-4 py-3">Confidence Score</th>
                        <th className="px-4 py-3 text-right">Acquisition Pathway</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {evidenceFacts.map((fact, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                          <td className="px-4 py-3 font-bold text-slate-800">{fact.entity}</td>
                          <td className="px-4 py-3 text-slate-600 leading-relaxed max-w-sm">{fact.claim}</td>
                          <td className="px-4 py-3 font-mono text-[10px] text-slate-400 whitespace-nowrap">{fact.sourceDate}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold font-mono ${
                              fact.confidenceScore === 'High/Definitive' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'
                            }`}>
                              {fact.confidenceScore}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <a
                              href={fact.commercialPathUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-[10px] font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                            >
                              <span>{fact.commercialPath.replace('Segmented ', '')}</span>
                              <ExternalLink className="h-2.5 w-2.5 ml-0.5" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Evidence methodological metrics notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-slate-50/60 rounded-lg border border-slate-200 space-y-1">
                  <h5 className="font-bold text-slate-800">Verification Guidelines Standards:</h5>
                  <p className="text-[11px] leading-relaxed text-slate-500">
                    Confidence grades represent strict criteria: "High/Definitive" designates peer-reviewed audits or institutional SEC filings. "Medium/Strong" matches broad registrar network indexes compiling aftermarket public ledgers.
                  </p>
                </div>
                <div className="p-4 bg-slate-50/60 rounded-lg border border-slate-200 space-y-1">
                  <h5 className="font-bold text-slate-800">Temporal Validity Limits:</h5>
                  <p className="text-[11px] leading-relaxed text-slate-500">
                    Domain market metrics vary during capital shifts. All index datasets are audited quarterly. Ensure you cross-examine comparable sales values with active outbound brokerage specialists.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: GLOSSARY */}
          {activeTab === 'glossary' && (
            <div id="view-glossary" className="space-y-8 animate-fade-in text-slate-700">
              <div className="border-b border-slate-200 pb-4">
                <h1 className="font-display-full text-2xl font-black text-slate-900 tracking-tight">Founder\'s Domain Glossary</h1>
                <p className="text-xs text-slate-400 font-mono mt-1">Ref: SDW-TOOL-300 | Domain definitions & guides</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                A highly comprehensive, alphabetically indexed reference catalog defining vital administrative, legal, and strategic concepts founders trigger during digital asset negotiations.
              </p>

              {/* Sticky Alphabetical Filter Ribbon Bar */}
              <div className="bg-slate-100 rounded-lg p-2 flex flex-wrap gap-1 border border-slate-200 sticky top-14 md:top-0 z-10 shadow-xs">
                {['ALL', 'A', 'B', 'C', 'E', 'L', 'R', 'U', 'W'].map(letter => (
                  <button
                    key={letter}
                    onClick={() => {
                      const searchInput = document.getElementById('search-wiki-query');
                      if (searchInput) {
                        setSearchQuery(letter === 'ALL' ? '' : letter);
                      }
                    }}
                    className="px-3.5 py-1.5 text-[11px] font-mono font-bold hover:bg-white text-slate-700 hover:text-blue-600 rounded transition-all cursor-pointer"
                  >
                    {letter}
                  </button>
                ))}
              </div>

              {/* Definitions catalog lists rendering */}
              <div className="space-y-5">
                {glossaryList.map((item, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200/80 hover:border-blue-500/50 transition-all shadow-xs relative overflow-hidden flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-3.5 bg-blue-600 rounded" />
                        <h4 className="font-display-full font-bold text-sm text-slate-900 tracking-tight">{item.term}</h4>
                        <span className="text-[9px] font-bold font-mono px-1.5 py-0.2 bg-blue-50 text-blue-600 uppercase rounded">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-650 leading-relaxed">{item.definition}</p>
                      
                      {/* Why founders care sub-pane panel */}
                      <div className="text-[11px] bg-slate-50 rounded p-2.5 border-l-2 border-slate-700/60 leading-relaxed text-slate-550">
                        <strong className="text-slate-700 font-bold">Why Founders Care:</strong> {item.whyFoundersCare}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Global sticky footer partner info */}
        <footer className="mt-auto border-t border-slate-200 bg-white py-6 px-4 md:px-8 text-center text-slate-400 text-[11px]">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
            <span>© 2026 The Founder Domain Playbook ({WIKI_BASE}). Commercial resources via <a href={SAW_LINKS.home} target="_blank" rel="noopener noreferrer" className="font-bold underline text-blue-600 hover:text-blue-700">Saw.com</a>.</span>
            <span>Ref SDW-INDEX-09b | Verified SSL Escrow Transfers</span>
          </div>
        </footer>
      </main>

      {/* Mobile Sticky Bottom action bar mapping keys specifically from SDW guide logs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0C1E3E] text-white border-t border-slate-800/80 h-16 flex items-center justify-around px-2 z-40">
        <button
          onClick={() => navigateToTab('wiki-home')}
          className={`flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer ${activeTab === 'wiki-home' ? 'text-blue-400' : 'text-slate-400'}`}
        >
          <BookOpen className="h-4 w-4" />
          <span className="text-[9px] font-semibold mt-1">Wiki Home</span>
        </button>

        <button
          onClick={() => navigateToTab('domain-strategy')}
          className={`flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer ${activeTab === 'domain-strategy' ? 'text-blue-400' : 'text-slate-400'}`}
        >
          <Compass className="h-4 w-4" />
          <span className="text-[9px] font-semibold mt-1">Strategies</span>
        </button>

        <button
          onClick={() => navigateToTab('master-checklist')}
          className={`flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer ${activeTab === 'master-checklist' ? 'text-blue-400' : 'text-slate-400'}`}
        >
          <ClipboardList className="h-4 w-4" />
          <span className="text-[9px] font-semibold mt-1">Checklists</span>
        </button>

        <button
          onClick={() => {
            navigateToTab('wiki-home');
            setTimeout(() => {
              const calculatorEl = document.getElementById('valuation-appraisal-calculator');
              if (calculatorEl) calculatorEl.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="flex flex-col items-center justify-center p-1.5 text-slate-400 hover:text-blue-400 cursor-pointer"
        >
          <Calculator className="h-4 w-4" />
          <span className="text-[9px] font-semibold mt-1">Valuation</span>
        </button>

        <button
          onClick={() => navigateToTab('glossary')}
          className={`flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer ${activeTab === 'glossary' ? 'text-blue-400' : 'text-slate-400'}`}
        >
          <Bookmark className="h-4 w-4" />
          <span className="text-[9px] font-semibold mt-1">Glossary</span>
        </button>
      </div>

    </div>
  );
}
