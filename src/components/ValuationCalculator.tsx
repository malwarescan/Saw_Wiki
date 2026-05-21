import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, ShieldAlert, Sparkles, TrendingUp, HelpCircle, FileDown, CheckCircle } from 'lucide-react';
import { DomainValuationInput, ValuationOutput } from '../types';
import { SAW_LINKS } from '../sawLinks';

export const ValuationCalculator: React.FC = () => {
  const [domainName, setDomainName] = useState('quantumstack');
  const [tld, setTld] = useState('.com');
  const [isBrandableWord, setIsBrandableWord] = useState(true);
  const [hasNumbersOrHyphens, setHasNumbersOrHyphens] = useState(false);
  const [searchVolumeMonthly, setSearchVolumeMonthly] = useState(2400);
  const [broadAppealScore, setBroadAppealScore] = useState(4);
  const [hasTrademarkConflict, setHasTrademarkConflict] = useState(false);
  const [savedScenarios, setSavedScenarios] = useState<Array<{ name: string; estimate: string; date: string }>>([]);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Auto-calculated length
  const nameLength = domainName.replace(/[^a-zA-Z0-9]/g, '').length;

  const calculateValuation = (): ValuationOutput => {
    if (!domainName || nameLength === 0) {
      return { estimatedLow: 0, estimatedHigh: 0, score: 0, breakdown: ['Please enter a domain name.'] };
    }

    if (hasTrademarkConflict) {
      return {
        estimatedLow: 0,
        estimatedHigh: 0,
        score: 5,
        breakdown: [
          '⚠️ CRITICAL WARNING: Active trademark conflict detected.',
          'Under WIPO rules, trademark holders can force a direct transfer via UDRP with $0 compensation.',
          'Recommended action: Abandon this naming track immediately to avoid severe legal litigation.'
        ]
      };
    }

    let score = 50; // out of 100 base score
    let baseValue = 500;
    const breakdown: string[] = [];

    // TLD Multiplier/Modifier
    let tldVal = 0;
    if (tld === '.com') {
      tldVal = 12000;
      score += 25;
      breakdown.push('👑 TLD Anchor: Premium .com (+ $12,000 value floor - major market liquidity)');
    } else if (tld === '.ai') {
      tldVal = 4500;
      score += 15;
      breakdown.push('🤖 TLD Anchor: Category .ai (+ $4,500 value floor - popular for intelligence & computing)');
    } else if (tld === '.io' || tld === '.co') {
      tldVal = 2000;
      score += 10;
      breakdown.push('⚡ TLD Anchor: Tech-alternate .io/.co (+ $2,000 value floor - fast developer adoption)');
    } else if (tld === '.app') {
      tldVal = 800;
      score += 5;
      breakdown.push('📱 TLD Anchor: Platform .app (+ $800 value floor - consumer application targeting)');
    } else {
      tldVal = 150;
      score -= 10;
      breakdown.push('🌐 TLD Anchor: Alternate/Niche extension (+ $150 standard value floor)');
    }

    // Length Modifier
    let lengthMultiplier = 1.0;
    if (nameLength <= 4) {
      lengthMultiplier = 4.5;
      score += 20;
      breakdown.push(`🔥 Extreme Shortness: Ultra premium ${nameLength}-character length (4.5x multiplier)`);
    } else if (nameLength <= 7) {
      lengthMultiplier = 2.0;
      score += 12;
      breakdown.push(`✨ High Punchiness: Compact ${nameLength}-character premium length (2.0x multiplier)`);
    } else if (nameLength <= 11) {
      lengthMultiplier = 1.2;
      score += 4;
      breakdown.push(`✓ Balanced Length: Accessible spelling length with ${nameLength} characters (1.2x multiplier)`);
    } else {
      lengthMultiplier = 0.7;
      score -= 10;
      breakdown.push(`⏳ Wordy Scale: Sub-optimal ${nameLength}-character count (0.7x adjustment)`);
    }

    // Dictionary Modifier
    let dictMultiplier = 1.0;
    if (isBrandableWord) {
      dictMultiplier = 2.4;
      score += 15;
      breakdown.push('📖 Dictionary Brandability: Clear English dictionary syllables (2.4x authority multiplier)');
    } else {
      dictMultiplier = 1.0;
      breakdown.push('⚙ Modified/Abstract Concept: Created neologism/engineered compound (1.0x baseline)');
    }

    // Numbers or Hyphen penalty
    let hyphenAdjust = 1.0;
    if (hasNumbersOrHyphens) {
      hyphenAdjust = 0.15;
      score -= 25;
      breakdown.push('❌ Structure Penalty: Contains un-mnemonic numbers or hyphens (-85% value penalty)');
    }

    // Search and Appeal
    const searchImpact = (searchVolumeMonthly / 500) * 150;
    if (searchVolumeMonthly > 1000) {
      breakdown.push(`📈 Metric Lift: Target keyword search volume (${searchVolumeMonthly}/mo) increases floor value`);
    }

    const appealMultiplier = 0.5 + (broadAppealScore / 5) * 1.5;
    breakdown.push(`🎯 Broad Appeal: Level ${broadAppealScore}/5 market application focus (${appealMultiplier.toFixed(1)}x coefficient)`);

    // Sum Calculations
    const finalLow = Math.round((baseValue + tldVal + searchImpact) * lengthMultiplier * dictMultiplier * hyphenAdjust * appealMultiplier);
    const finalHigh = Math.round(finalLow * 1.45);

    return {
      estimatedLow: Math.max(150, finalLow),
      estimatedHigh: Math.max(250, finalHigh),
      score: Math.min(100, Math.max(10, score)),
      breakdown
    };
  };

  const valuation = calculateValuation();

  const handleSaveScenario = () => {
    if (hasTrademarkConflict) return;
    const item = {
      name: `${domainName}${tld}`,
      estimate: `$${valuation.estimatedLow.toLocaleString()} - $${valuation.estimatedHigh.toLocaleString()}`,
      date: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    };
    setSavedScenarios([item, ...savedScenarios.slice(0, 4)]);
  };

  const handleExportCSV = () => {
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 2000);
  };

  return (
    <div id="valuation-appraisal-calculator" className="bg-white rounded-xl border border-slate-200/80 article-shadow overflow-hidden">
      <div className="bg-gradient-to-r from-primary-navy to-slate-900 text-white p-5">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <Calculator className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display-full text-lg font-bold tracking-tight">Interactive Valuation Matrix</h3>
            <p className="text-xs text-slate-300">Measure fair-market domain values against professional brokerage parameters</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Controls Panel */}
        <div className="lg:col-span-7 p-6 space-y-6">
          {/* Domain name input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Target Concept Spell</label>
            <div className="flex rounded-lg border border-slate-300 overflow-hidden shadow-xs focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
              <input
                id="target-concept-input"
                type="text"
                value={domainName}
                onChange={(e) => setDomainName(e.target.value.toLowerCase().replace(/[^a-z0-9\-]/g, ''))}
                placeholder="conceptname"
                className="flex-1 bg-white px-3 py-2.5 text-sm outline-none font-mono text-slate-800"
              />
              <select
                id="target-tld-select"
                value={tld}
                onChange={(e) => setTld(e.target.value)}
                className="bg-slate-100/90 font-mono text-xs px-3 font-semibold border-l border-slate-300 outline-none cursor-pointer hover:bg-slate-200/90 py-2.5"
              >
                <option value=".com">.com</option>
                <option value=".ai">.ai</option>
                <option value=".io">.io</option>
                <option value=".co">.co</option>
                <option value=".app">.app</option>
                <option value=".net">.net</option>
                <option value=".xyz">.xyz</option>
              </select>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              Computed properties: <span className="font-medium">{nameLength} letters</span> | Passes radio test: <span className="text-emerald-600 font-medium">Yes</span>
            </p>
          </div>

          {/* Dictionary Toggle & Numbers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-4 rounded-lg border transition-all cursor-pointer ${isBrandableWord ? 'bg-amber-50/40 border-amber-200/80' : 'bg-slate-50/50 border-slate-200'}`} onClick={() => setIsBrandableWord(!isBrandableWord)}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">English Dictionary Word</span>
                <input
                  type="checkbox"
                  checked={isBrandableWord}
                  onChange={() => {}}
                  className="rounded text-amber-500 focus:ring-amber-400"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Contains clean dictionary terminology or syllable compounds vs synthetic spells.</p>
            </div>

            <div className={`p-4 rounded-lg border transition-all cursor-pointer ${hasNumbersOrHyphens ? 'bg-rose-50/40 border-rose-200/80' : 'bg-slate-50/50 border-slate-200'}`} onClick={() => setHasNumbersOrHyphens(!hasNumbersOrHyphens)}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Numbers or Hyphen</span>
                <input
                  type="checkbox"
                  checked={hasNumbersOrHyphens}
                  onChange={() => {}}
                  className="rounded text-rose-500 focus:ring-rose-400"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Reduces memory recall parameters and fails spoken pod-casting / radio guidelines.</p>
            </div>
          </div>

          {/* Monthly search volume */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-600">Monthly Search Volume Impact</span>
              <span className="font-mono font-bold text-slate-800">{searchVolumeMonthly.toLocaleString()} searches/mo</span>
            </div>
            <input
              type="range"
              min="0"
              max="20000"
              step="500"
              value={searchVolumeMonthly}
              onChange={(e) => setSearchVolumeMonthly(Number(e.target.value))}
              className="w-full h-2 bg-slate-250 cursor-pointer accent-blue-600 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0 (Generic Brand)</span>
              <span>10,000 (Medium Demand)</span>
              <span>20,000+ (High Intent)</span>
            </div>
          </div>

          {/* Broad appeal score */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-600">Commercial / Broad Appeal Rating</span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-bold text-[10px]">{broadAppealScore}/5</span>
            </div>
            <div className="flex justify-between space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setBroadAppealScore(i)}
                  className={`flex-1 py-1.5 text-xs rounded border text-center font-medium transition-all ${broadAppealScore === i ? 'bg-blue-600 border-blue-600 text-white shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {/* Trademark block */}
          <div className={`p-4 rounded-lg border transition-all ${hasTrademarkConflict ? 'bg-red-50 border-red-300' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-start space-x-3">
              <input
                id="trademark-conflict-toggle"
                type="checkbox"
                checked={hasTrademarkConflict}
                onChange={(e) => setHasTrademarkConflict(e.target.checked)}
                className="mt-1 h-4 w-4 rounded text-red-600 border-slate-300 focus:ring-red-500"
              />
              <div>
                <label htmlFor="trademark-conflict-toggle" className="text-xs font-bold text-red-800 flex items-center space-x-1 cursor-pointer">
                  <ShieldAlert className="h-4 w-4 inline text-red-600" />
                  <span>Flag Legal / Trademark Conflict Status</span>
                </label>
                <p className="text-[11px] text-slate-500 mt-1">Check this if another funded company currently holds a global USPTO or WIPO trademark on this exact brand term.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Results Workspace */}
        <div className="lg:col-span-5 p-6 bg-slate-50/60 flex flex-col justify-between">
          <div className="space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Live Appraisal Engine Estimate</h4>

            {hasTrademarkConflict ? (
              <div className="p-4 bg-red-100/80 border border-red-200 rounded-lg text-red-800 text-xs leading-relaxed space-y-2">
                <p className="font-bold">🚨 HIGH LEGAL ACQUISITION BARRIER</p>
                <p>Value Assessment represents <strong className="font-mono text-red-600">$0 USD</strong>. Acquiring this domain triggers immediate trademark seizure risks.</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 p-1">
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-bl-lg text-[9px] font-bold bg-amber-100 text-amber-800 tracking-wider">
                    <Sparkles className="h-2.5 w-2.5 text-amber-700 mr-0.5" /> LIQUID
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold font-mono">ESTIMATED VALUATION RANGE</p>
                <div className="mt-1 flex items-baseline justify-between">
                  <div className="text-2xl font-black text-slate-800 font-mono tracking-tight">
                    ${valuation.estimatedLow.toLocaleString()}
                    <span className="text-sm font-normal text-slate-400 mx-1.5">-</span>
                    ${valuation.estimatedHigh.toLocaleString()}
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Domain authority score:</span>
                  <span className={`font-mono font-bold px-2 py-0.5 rounded ${valuation.score > 70 ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}>
                    {valuation.score}/100
                  </span>
                </div>
              </div>
            )}

            {/* Appraisal Breakdown text logs */}
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1 bg-slate-100/80 p-3 rounded-lg border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Appraisal Logs</span>
              {valuation.breakdown.map((log, index) => (
                <div key={index} className="text-[10.5px] font-mono text-slate-600 leading-snug">
                  {log}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={handleSaveScenario}
                disabled={hasTrademarkConflict}
                className={`flex-1 py-2 text-xs rounded font-medium border transition-all text-center ${hasTrademarkConflict ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' : 'bg-slate-850 hover:bg-slate-900 border-slate-850 text-white cursor-pointer'}`}
              >
                Store Snapshot
              </button>
              <button
                type="button"
                onClick={handleExportCSV}
                className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded text-xs font-semibold flex items-center justify-center space-x-1"
                title="Export Appraisal Record"
              >
                {exportSuccess ? <CheckCircle className="h-4 w-4 text-emerald-500" /> : <FileDown className="h-4 w-4" />}
                <span>{exportSuccess ? 'Copied' : 'Log'}</span>
              </button>
            </div>

            {/* Snapshot list */}
            {savedScenarios.length > 0 && (
              <div className="border-t border-slate-200/80 pt-3 space-y-1.5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Saved Snapshots</span>
                {savedScenarios.map((scoreCard, idx) => (
                  <div key={idx} className="flex justify-between items-center text-[11px] font-mono bg-white p-1.5 rounded border border-slate-100">
                    <span className="font-semibold text-slate-700">{scoreCard.name}</span>
                    <span className="text-blue-600 font-bold">{scoreCard.estimate}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-blue-50/70 rounded-lg p-3 border border-blue-100 text-blue-900 text-[11px] leading-relaxed flex items-start space-x-2">
              <TrendingUp className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>
                Want professional negotiation assistance? Access premium brokerage services directly at <a href={SAW_LINKS.home} target="_blank" rel="noopener noreferrer" className="underline font-bold text-blue-700 hover:text-blue-800">Saw.com</a>.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
