import React, { useState } from 'react';
import { Sparkles, Globe, ArrowRight, HelpCircle } from 'lucide-react';
import { sawBuyDomainInquiry } from '../sawLinks';

export const DomainGenerator: React.FC = () => {
  const [keyword, setKeyword] = useState('cloud');
  const [generatedList, setGeneratedList] = useState<Array<{ name: string; tld: string; status: 'Premium' | 'Available' | 'Upgrade'; fee: string; note: string }>>([
    { name: 'cloudstack', tld: '.com', status: 'Upgrade', fee: '$2,800', note: 'Premium brandable concept comp' },
    { name: 'trycloud', tld: '.com', status: 'Available', fee: 'Standard registration', note: 'Strong startup modifier strategy' },
    { name: 'cloudaura', tld: '.ai', status: 'Available', fee: '$59/yr', note: 'Modern AI positioning route' },
    { name: 'cloudhq', tld: '.io', status: 'Premium', fee: '$1,200', note: 'Exceptional for developer tools' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword) return;

    setLoading(true);
    setTimeout(() => {
      const cleanKeyword = keyword.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
      const list = [
        { name: `${cleanKeyword}`, tld: '.com', status: 'Upgrade' as const, fee: 'Inquire to Broker', note: 'Exact Brand match. Requires stealth broker acquisition.' },
        { name: `${cleanKeyword}`, tld: '.ai', status: 'Upgrade' as const, fee: '$4,500', note: 'Highly sought AI-category anchor.' },
        { name: `get${cleanKeyword}`, tld: '.com', status: 'Available' as const, fee: 'Standard registration', note: 'Failsafe action prefix - highly credible.' },
        { name: `try${cleanKeyword}`, tld: '.com', status: 'Available' as const, fee: 'Standard registration', note: 'Perfect SaaS user onboarding modifier.' },
        { name: `${cleanKeyword}stack`, tld: '.com', status: 'Available' as const, fee: 'Standard registration', note: 'Classic tech infrastructure pairing.' },
        { name: `${cleanKeyword}labs`, tld: '.ai', status: 'Available' as const, fee: '$59/yr', note: 'Eminent AI developer hub designation.' },
        { name: `${cleanKeyword}core`, tld: '.io', status: 'Premium' as const, fee: '$950', note: 'Highly authoritative B2B SaaS target.' },
        { name: `${cleanKeyword}app`, tld: '.co', status: 'Available' as const, fee: 'Standard registration', note: 'Sleek alternative with low friction.' }
      ];
      setGeneratedList(list);
      setLoading(false);
    }, 400);
  };

  return (
    <div id="ai-domain-portfolio-generator" className="bg-white rounded-xl border border-slate-200/80 article-shadow overflow-hidden">
      <div className="bg-slate-900 text-white p-5">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display-full text-base font-bold text-white tracking-tight">AI & Tech Name Generator</h3>
            <p className="text-[11px] text-slate-300">Generate instantly appraised portfolio scenarios matching your startup focus keyword</p>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <form onSubmit={handleGenerate} className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Globe className="h-4 w-4 text-slate-400" />
            </span>
            <input
              id="portfolio-generator-concept"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ''))}
              placeholder="e.g., mail, agent, scale"
              className="w-full bg-white border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium text-xs rounded-lg transition-all flex items-center space-x-1 shadow-xs cursor-pointer"
          >
            {loading ? 'Synthesizing...' : 'Build Portfolio'}
          </button>
        </form>

        <div className="border border-slate-100 rounded-lg overflow-hidden divide-y divide-slate-100">
          <div className="grid grid-cols-12 bg-slate-50 px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
            <div className="col-span-5 md:col-span-6">Domain Option</div>
            <div className="col-span-4 md:col-span-3">Status / Cost</div>
            <div className="col-span-3 md:col-span-3 text-right">Route</div>
          </div>

          {generatedList.map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 px-3 py-2.5 items-center text-xs hover:bg-slate-50/50 transition-colors">
              <div className="col-span-5 md:col-span-6 space-y-0.5">
                <span className="font-mono font-bold text-slate-800">
                  {item.name}
                  <span className="text-blue-600">{item.tld}</span>
                </span>
                <span className="block text-[10px] text-slate-400 line-clamp-1">{item.note}</span>
              </div>

              <div className="col-span-4 md:col-span-3">
                <div className="flex flex-col space-y-1">
                  <span className="font-mono font-medium text-slate-705">{item.fee}</span>
                  <div>
                    {item.status === 'Available' ? (
                      <span className="inline-block px-1.5 py-0.2 bg-emerald-50 text-emerald-600 rounded text-[9px] font-bold">Standard</span>
                    ) : item.status === 'Premium' ? (
                      <span className="inline-block px-1.5 py-0.2 bg-blue-50 text-blue-600 rounded text-[9px] font-bold">Premium</span>
                    ) : (
                      <span className="inline-block px-1.5 py-0.2 bg-amber-50 text-amber-700 rounded text-[9px] font-bold">Stealth Acqu</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-span-3 md:col-span-3 text-right">
                <a
                  href={sawBuyDomainInquiry(item.name, item.tld)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[11px] font-bold text-purple-600 hover:text-purple-700 hover:underline space-x-0.5 cursor-pointer"
                >
                  <span>Inquire</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
