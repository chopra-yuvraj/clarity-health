// ═══════════════════════════════════════════════════════
// clArIty — Insights Panel
// Medical knowledge base search & detailed condition view
// ═══════════════════════════════════════════════════════

import React, { useState } from 'react';
import { queryMedicalInsight } from '../engine/intelligenceEngine';
import { MedicalInsight } from '../core/definitions';
import { 
  Search, 
  BookOpen, 
  Activity, 
  AlertCircle, 
  Stethoscope, 
  Pill, 
  ShieldCheck, 
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

const TRENDING_CONDITIONS = [
  "Common Cold", "Influenza (Flu)", "Migraine", "Hypertension", 
  "Type 2 Diabetes", "Asthma", "Gastroenteritis", "Anxiety Disorder"
];

// Inline check icon for prevention list items
const VerifiedIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const InsightsPanel: React.FC = () => {
  const [query, setQuery] = useState('');
  const [insight, setInsight] = useState<MedicalInsight | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const performSearch = async (term: string) => {
    if (!term.trim()) return;
    
    setIsFetching(true);
    setFetchError(null);
    setInsight(null);

    try {
      const data = await queryMedicalInsight(term);
      setInsight(data);
    } catch (err: any) {
      setFetchError("Could not retrieve information. Please try again.");
    } finally {
      setIsFetching(false);
    }
  };

  const onKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      performSearch(query);
    }
  };

  const resetSearch = () => {
    setInsight(null);
    setQuery('');
    setFetchError(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {!insight ? (
        <>
          {/* Search Hero */}
          <div className="glass-card p-8 text-center space-y-6">
            <div className="mx-auto w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mb-4 border border-cyan-500/20">
              <BookOpen size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-200">Medical Insights</h2>
            <p className="text-slate-500 max-w-md mx-auto">
              Search for any medical condition to get comprehensive, AI-curated information on symptoms, treatments, and prevention.
            </p>
            
            <div className="relative max-w-lg mx-auto">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyPress}
                placeholder="Search e.g., 'Bronchitis' or 'Sleep Apnea'"
                className="w-full pl-12 pr-28 py-4 rounded-xl glass-input text-slate-200 placeholder:text-slate-600"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <button 
                onClick={() => performSearch(query)}
                disabled={isFetching || !query.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isFetching ? "Searching..." : "Search"}
              </button>
            </div>
          </div>

          {/* Trending Topics Grid */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 ml-2">Trending Topics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {TRENDING_CONDITIONS.map((condition) => (
                <button
                  key={condition}
                  onClick={() => {
                    setQuery(condition);
                    performSearch(condition);
                  }}
                  className="p-4 glass-card text-left hover:border-cyan-500/30 transition-all group flex items-center justify-between"
                >
                  <span className="font-medium text-slate-400 group-hover:text-cyan-400 transition-colors">{condition}</span>
                  <ChevronRight size={16} className="text-slate-600 group-hover:text-cyan-500" />
                </button>
              ))}
            </div>
          </div>
          
          {fetchError && (
            <div className="p-4 bg-red-500/10 text-red-400 rounded-lg text-center border border-red-500/20">
              {fetchError}
            </div>
          )}
        </>
      ) : (
        /* ═══ DETAILED INSIGHT VIEW ═══ */
        <div className="space-y-6">
          <button 
            onClick={resetSearch}
            className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors font-medium"
          >
            <ArrowLeft size={18} /> Back to Search
          </button>

          <div className="glass-card overflow-hidden">
            {/* Condition Header */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border-b border-white/5 p-8">
              <h1 className="text-3xl font-bold text-slate-100 mb-2">{insight.name}</h1>
              <p className="text-lg text-slate-400 leading-relaxed">{insight.overview}</p>
            </div>

            <div className="p-8 space-y-10">
              
              {/* Symptoms & Causes Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <div className="flex items-center gap-2 mb-4 text-amber-400">
                    <Activity className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Symptoms</h3>
                  </div>
                  <ul className="space-y-3">
                    {insight.symptoms.map((symptom, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-400">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <div className="flex items-center gap-2 mb-4 text-violet-400">
                    <AlertCircle className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Causes & Risk Factors</h3>
                  </div>
                  <ul className="space-y-3">
                    {insight.causes.map((cause, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-400">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                        {cause}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <hr className="border-white/5" />

              {/* Diagnosis */}
              <section>
                <div className="flex items-center gap-2 mb-4 text-indigo-400">
                  <Stethoscope className="w-5 h-5" />
                  <h3 className="text-lg font-bold">Diagnosis</h3>
                </div>
                <p className="text-slate-400 leading-relaxed bg-indigo-500/5 p-4 rounded-lg border border-indigo-500/10">
                  {insight.diagnosis}
                </p>
              </section>

              {/* Treatment & Prevention Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <div className="flex items-center gap-2 mb-4 text-emerald-400">
                    <Pill className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Treatment</h3>
                  </div>
                  <ul className="space-y-3">
                    {insight.treatment.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-400 p-3 bg-white/[0.02] rounded-lg border border-white/5">
                        <span className="font-bold text-emerald-400">{i + 1}.</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <div className="flex items-center gap-2 mb-4 text-blue-400">
                    <ShieldCheck className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Prevention</h3>
                  </div>
                  <ul className="space-y-3">
                    {insight.prevention.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-400">
                        <VerifiedIcon className="w-5 h-5 text-blue-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

            </div>
            
            {/* Educational Disclaimer */}
            <div className="bg-white/[0.02] p-4 text-center border-t border-white/5">
              <p className="text-xs text-slate-600">
                This information is for educational purposes only and generated by AI. Always consult a healthcare professional for medical advice.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Loading Overlay */}
      {isFetching && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin mb-4"></div>
          <p className="text-cyan-400 font-medium">Researching condition...</p>
        </div>
      )}

    </div>
  );
};

export default InsightsPanel;
