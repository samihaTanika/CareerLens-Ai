import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { allJobCategories, jobClusters } from '../data/jobCategoriesData';

/**
 * ProfessionDropdown — Inspired by BDJobs.com
 * A comprehensive, searchable mega-dropdown for exploring all 83+ Bangladeshi professions
 * across Government Cadres, IT, Banking, RMG, Healthcare, and Marketing.
 */
export default function ProfessionDropdown({ 
  onSelectProfession = null, 
  variant = 'navbar', // 'navbar' | 'hero' | 'compact'
  buttonLabel = 'Explore Professions',
  className = '' 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCluster, setActiveCluster] = useState('all');
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Focus search input on open
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Filtered categories
  const filteredCategories = useMemo(() => {
    return allJobCategories.filter((cat) => {
      // Cluster filter
      if (activeCluster !== 'all') {
        const clusterObj = jobClusters.find((c) => c.id === activeCluster);
        if (clusterObj && cat.cluster !== clusterObj.name) {
          return false;
        }
      }
      // Text search
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const matchName = cat.name.toLowerCase().includes(q);
      const matchSector = cat.sector.toLowerCase().includes(q);
      const matchSkills = cat.required_skills?.some((s) => s.toLowerCase().includes(q));
      return matchName || matchSector || matchSkills;
    });
  }, [searchQuery, activeCluster]);

  const handleSelect = (category) => {
    setIsOpen(false);
    if (onSelectProfession) {
      onSelectProfession(category);
    } else {
      // Navigate to job search or dashboard prefiltered
      navigate(`/jobs?search=${encodeURIComponent(category.name)}&sector=${category.is_government ? 'government' : 'private'}`);
    }
  };

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      {variant === 'navbar' && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
            isOpen
              ? 'bg-indigo-50 text-[var(--color-accent-primary)] border-indigo-300 ring-2 ring-indigo-500/20'
              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
          }`}
          title="Browse 83+ Bangladesh Professions (Govt & Private)"
        >
          <span className="text-sm">🎯</span>
          <span className="hidden sm:inline">{buttonLabel}</span>
          <span className="sm:hidden">Professions</span>
          <span className="px-1.5 py-0.2 bg-indigo-100 text-[var(--color-accent-primary)] rounded-full text-[10px] font-extrabold">
            83
          </span>
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-500 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}

      {variant === 'hero' && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 text-sm font-semibold hover:border-indigo-400 hover:shadow-xs transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-base">💼</span>
            <span className="text-slate-600">
              {buttonLabel} <span className="text-xs text-indigo-600 font-bold">(83 BD Sectors)</span>
            </span>
          </div>
          <svg
            className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}

      {variant === 'compact' && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:border-indigo-300 transition-all cursor-pointer"
        >
          <span>🎯 Select Profession</span>
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="fixed sm:absolute inset-x-2 sm:inset-x-auto top-20 sm:top-full sm:left-0 sm:mt-2 z-50 w-auto sm:w-[580px] lg:w-[680px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden animate-fade-in flex flex-col max-h-[calc(100vh-100px)] sm:max-h-[520px]">
          {/* Header & Search */}
          <div className="p-3.5 sm:p-4 bg-slate-50/90 border-b border-slate-200/80">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-base">🇧🇩</span>
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
                  Bangladesh Job Market Professions ({allJobCategories.length})
                </h3>
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                Government (15) • Private (68)
              </span>
            </div>

            {/* Search Input inside dropdown */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                🔍
              </span>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role or skill (e.g., BCS Admin, Python, Credit Risk, Merchandiser)..."
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs p-1"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Cluster Tabs */}
            <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto scrollbar-none pb-1 text-xs">
              {jobClusters.map((cluster) => (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setActiveCluster(cluster.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 text-[11px] border ${
                    activeCluster === cluster.id
                      ? 'bg-[var(--color-accent-primary)] text-white border-[var(--color-accent-primary)] shadow-2xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{cluster.icon}</span> {cluster.name} ({cluster.count})
                </button>
              ))}
            </div>
          </div>

          {/* Results List */}
          <div className="overflow-y-auto p-2 sm:p-3 divide-y divide-slate-100 flex-1">
            {filteredCategories.length === 0 ? (
              <div className="text-center py-10 px-4">
                <span className="text-2xl">🔍</span>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-2">
                  No profession found matching &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Try searching for keywords like &ldquo;Software&rdquo;, &ldquo;BCS&rdquo;, &ldquo;Bank&rdquo;, or &ldquo;Engineer&rdquo;
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredCategories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => handleSelect(cat)}
                    className="group p-2.5 rounded-xl border border-transparent hover:border-indigo-100 hover:bg-indigo-50/40 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-1.5 mb-1">
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                          {cat.name}
                        </h4>
                        {cat.is_government ? (
                          <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            🏛️ Govt
                          </span>
                        ) : (
                          <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                            💼 Private
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mb-1.5">
                        <span>{cat.cluster_icon || '💼'}</span>
                        <span className="truncate">{cat.sector}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-100/80">
                      <span className="font-bold text-slate-700 text-[10px]">
                        💰 {cat.avg_salary_bdt}
                      </span>
                      <span className="text-indigo-600 font-bold group-hover:translate-x-0.5 transition-transform text-[10px] inline-flex items-center gap-0.5">
                        View Jobs &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer with BDJobs Link */}
          <div className="p-2.5 px-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
            <span>Showing {filteredCategories.length} of {allJobCategories.length} categories</span>
            <div className="flex items-center gap-2">
              <a
                href="https://bdjobs.com/h/"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-accent-primary)] font-bold hover:underline inline-flex items-center gap-1"
              >
                <span>Live on BDJobs</span>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
