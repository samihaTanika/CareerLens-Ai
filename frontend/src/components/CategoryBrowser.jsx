import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { popularBdjobsCategories } from '../data/jobCategoriesData';

/**
 * CategoryBrowser — Clean Linear-inspired directory of Bangladesh job categories & industries.
 */
export default function CategoryBrowser({ className = '' }) {
  const [activeTab, setActiveTab] = useState('category'); // 'category' | 'industry'
  const navigate = useNavigate();

  const industries = [
    { id: 'ind-it', name: 'Information Technology / Software', count: 480 },
    { id: 'ind-bank', name: 'Bank / Non-Bank Fin. Institution', count: 215 },
    { id: 'ind-rmg', name: 'Garments / Textile & Apparel', count: 520 },
    { id: 'ind-pharma', name: 'Pharmaceuticals & Healthcare', count: 240 },
    { id: 'ind-eng', name: 'Engineering / Heavy Manufacturing', count: 310 },
    { id: 'ind-fmcg', name: 'FMCG & Consumer Goods', count: 190 },
    { id: 'ind-telecom', name: 'Telecommunication & ISPs', count: 145 },
    { id: 'ind-agro', name: 'Agro-based / Food Processing', count: 165 },
    { id: 'ind-ngo', name: 'NGO / International Development', count: 230 },
    { id: 'ind-power', name: 'Energy / Power & Fuel', count: 95 },
    { id: 'ind-edu', name: 'Education & Training Institutes', count: 375 },
    { id: 'ind-govt', name: 'Government & Autonomous Bodies', count: 65 },
  ];

  const handleCategoryClick = (catName, isGovt = false) => {
    navigate(`/jobs?search=${encodeURIComponent(catName)}${isGovt ? '&sector=government' : ''}`);
  };

  return (
    <div className={`linear-surface rounded-xl p-5 sm:p-7 ${className}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[var(--color-border-default)] gap-3">
        <div>
          <span className="text-[11px] font-mono-meta uppercase tracking-wider text-[var(--color-accent-primary)] block mb-1">
            Directory
          </span>
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--color-text-primary)] tracking-tight">
            Browse by Functional Role &amp; Industry
          </h2>
          <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] mt-0.5">
            Direct filtering calibrated with Bangladesh public and private sector classifications
          </p>
        </div>

        {/* Segmented Control */}
        <div className="inline-flex rounded-lg bg-[var(--color-bg-secondary)] p-0.5 border border-[var(--color-border-default)] self-start sm:self-auto text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('category')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              activeTab === 'category'
                ? 'bg-[var(--color-bg-card)] text-[var(--color-text-primary)] shadow-2xs border border-[var(--color-border-default)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border border-transparent'
            }`}
          >
            Functional Roles
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('industry')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              activeTab === 'industry'
                ? 'bg-[var(--color-bg-card)] text-[var(--color-text-primary)] shadow-2xs border border-[var(--color-border-default)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border border-transparent'
            }`}
          >
            Industries
          </button>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 pt-4">
        {activeTab === 'category'
          ? popularBdjobsCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.name, cat.id === 'govt')}
                className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer text-left w-full border border-transparent hover:border-[var(--color-border-default)]"
              >
                <span className="text-[13px] font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors truncate pr-2">
                  {cat.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono-meta text-[var(--color-text-faint)] group-hover:text-[var(--color-text-muted)] text-[11px]">
                    {cat.count}
                  </span>
                  <svg
                    className="w-3.5 h-3.5 text-[var(--color-text-faint)] group-hover:text-[var(--color-accent-primary)] group-hover:translate-x-0.5 transition-all"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))
          : industries.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => handleCategoryClick(ind.name)}
                className="group flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer text-left w-full border border-transparent hover:border-[var(--color-border-default)]"
              >
                <span className="text-[13px] font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors truncate pr-2">
                  {ind.name}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono-meta text-[var(--color-text-faint)] group-hover:text-[var(--color-text-muted)] text-[11px]">
                    {ind.count}
                  </span>
                  <svg
                    className="w-3.5 h-3.5 text-[var(--color-text-faint)] group-hover:text-[var(--color-accent-primary)] group-hover:translate-x-0.5 transition-all"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
      </div>

      {/* Footer Strip */}
      <div className="mt-5 pt-4 border-t border-[var(--color-border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--color-text-muted)]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Indexed across BDJobs, Teletalk AllJobs, and LinkedIn Bangladesh</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('/jobs')}
          className="font-medium text-[var(--color-accent-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          <span>View all open positions</span>
          <span>&rarr;</span>
        </button>
      </div>
    </div>
  );
}
