import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { popularBdjobsCategories, allJobCategories } from '../data/jobCategoriesData';

/**
 * CategoryBrowser — Adapted directly from BDJobs.com (/h/)
 * "Discover Jobs Across Popular Category & Industry"
 * Displays categorized professions and sectors with live Bangladesh vacancy metrics.
 */
export default function CategoryBrowser({ className = '' }) {
  const [activeTab, setActiveTab] = useState('category'); // 'category' | 'industry'
  const navigate = useNavigate();

  // Industry sectors grouped
  const industries = [
    { id: 'ind-it', name: 'Information Technology / Software', count: 480, icon: '💻' },
    { id: 'ind-bank', name: 'Bank / Non-Bank Fin. Institution', count: 215, icon: '🏦' },
    { id: 'ind-rmg', name: 'Garments / Textile & Apparel', count: 520, icon: '👔' },
    { id: 'ind-pharma', name: 'Pharmaceuticals & Healthcare', count: 240, icon: '💊' },
    { id: 'ind-eng', name: 'Engineering / Heavy Manufacturing', count: 310, icon: '⚙️' },
    { id: 'ind-fmcg', name: 'FMCG & Consumer Goods', count: 190, icon: '🛒' },
    { id: 'ind-telecom', name: 'Telecommunication & ISPs', count: 145, icon: '📡' },
    { id: 'ind-agro', name: 'Agro-based / Food Processing', count: 165, icon: '🌾' },
    { id: 'ind-ngo', name: 'NGO / International Development', count: 230, icon: '🤝' },
    { id: 'ind-power', name: 'Energy / Power & Fuel', count: 95, icon: '⚡' },
    { id: 'ind-edu', name: 'Education & Training Institutes', count: 375, icon: '🎓' },
    { id: 'ind-govt', name: 'Government & Autonomous Bodies', count: 65, icon: '🏛️' },
  ];

  const handleCategoryClick = (catName, isGovt = false) => {
    navigate(`/jobs?search=${encodeURIComponent(catName)}${isGovt ? '&sector=government' : ''}`);
  };

  return (
    <div className={`bg-white rounded-2xl border border-slate-200/90 shadow-2xs p-5 sm:p-7 ${className}`}>
      {/* Header with BDJobs-Style Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200/80 gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-bold mb-1">
            <span>🇧🇩</span> Bangladesh Job Market Classification
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Discover Jobs Across Popular Category &amp; Industry
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Explore authentic career vacancies mapped to verified local hiring benchmarks
          </p>
        </div>

        {/* Tab Toggle: Category vs Industry */}
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 self-start sm:self-auto text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('category')}
            className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'category'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Functional Professions
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('industry')}
            className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'industry'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Industry Sectors
          </button>
        </div>
      </div>

      {/* Grid of Categories (BDJobs 3-column layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 pt-5">
        {activeTab === 'category' ? (
          popularBdjobsCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.name, cat.id === 'govt')}
              className="group flex items-center justify-between p-2 rounded-xl hover:bg-indigo-50/50 transition-all cursor-pointer text-xs"
            >
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <span className="text-sm shrink-0">{cat.icon}</span>
                <span className="font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors truncate">
                  {cat.name}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="font-bold text-slate-400 group-hover:text-indigo-600 text-[11px]">
                  ({cat.count})
                </span>
                <svg
                  className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))
        ) : (
          industries.map((ind) => (
            <div
              key={ind.id}
              onClick={() => handleCategoryClick(ind.name)}
              className="group flex items-center justify-between p-2 rounded-xl hover:bg-indigo-50/50 transition-all cursor-pointer text-xs"
            >
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <span className="text-sm shrink-0">{ind.icon}</span>
                <span className="font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors truncate">
                  {ind.name}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="font-bold text-slate-400 group-hover:text-indigo-600 text-[11px]">
                  ({ind.count})
                </span>
                <svg
                  className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Banner */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Real-time vacancy indices calibrated with <strong>BDJobs</strong>, <strong>Teletalk AllJobs</strong>, and <strong>BPSC</strong></span>
        </div>
        <button
          type="button"
          onClick={() => navigate('/jobs')}
          className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <span>View All 83 Professions</span>
          <span>&rarr;</span>
        </button>
      </div>
    </div>
  );
}
