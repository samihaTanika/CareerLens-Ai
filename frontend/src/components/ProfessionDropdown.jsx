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
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer border ${
            isOpen
              ? 'bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border-[var(--color-border-strong)]'
              : 'bg-transparent hover:bg-[var(--color-bg-secondary)]/70 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border-transparent'
          }`}
          title="Browse 83 Bangladesh Professions (Govt & Private)"
        >
          <span>{buttonLabel}</span>
          <span className="px-1.5 py-0.2 bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] rounded text-[10px] font-mono-meta border border-[var(--color-border-default)]">
            83
          </span>
          <svg
            className={`w-3.5 h-3.5 transition-transform duration-150 opacity-70 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}

      {variant === 'hero' && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-lg text-[var(--color-text-primary)] text-[13px] font-medium hover:border-[var(--color-border-strong)] transition-colors cursor-pointer"
        >
          <span className="text-[var(--color-text-secondary)]">
            {buttonLabel} <span className="text-[11px] font-mono-meta text-[var(--color-text-muted)] ml-1">(83 Sectors)</span>
          </span>
          <svg
            className={`w-4 h-4 text-[var(--color-text-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}

      {variant === 'compact' && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-lg text-xs font-medium text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer"
        >
          <span>Select Profession</span>
          <svg className="w-3.5 h-3.5 text-[var(--color-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="fixed sm:absolute inset-x-3 sm:inset-x-auto top-16 sm:top-full sm:left-0 sm:mt-2 z-50 w-auto sm:w-[560px] lg:w-[640px] bg-[var(--color-bg-elevated)] rounded-xl shadow-2xl border border-[var(--color-border-strong)] overflow-hidden animate-fade-in flex flex-col max-h-[calc(100dvh-84px)] sm:max-h-[500px]">
          {/* Header & Search */}
          <div className="p-3.5 sm:p-4 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-default)]">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-[13px] font-semibold text-[var(--color-text-primary)] tracking-tight">
                Bangladesh Job Market Sectors ({allJobCategories.length})
              </h3>
              <span className="text-[11px] font-mono-meta text-[var(--color-text-muted)]">
                Govt (15) / Private (68)
              </span>
            </div>

            {/* Search Input inside dropdown */}
            <div className="relative">
              <svg className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="11" cy="11" r="8" strokeWidth="2" />
                <path d="m21 21-4.3-4.3" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role or skill (e.g. BCS Admin, Python, Merchandiser)..."
                className="w-full pl-9 pr-8 py-2 bg-[var(--color-bg-input)] border border-[var(--color-border-default)] rounded-lg text-xs sm:text-[13px] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-border-focus)] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-xs p-1 cursor-pointer"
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
                  className={`px-2.5 py-1 rounded-md font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 text-[11px] border ${
                    activeCluster === cluster.id
                      ? 'bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] border-transparent'
                      : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)] border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]'
                  }`}
                >
                  {cluster.name} <span className="opacity-70 font-mono-meta">({cluster.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results List */}
          <div className="overflow-y-auto p-2 sm:p-3 flex-1 bg-[var(--color-bg-card)]">
            {filteredCategories.length === 0 ? (
              <div className="text-center py-10 px-4">
                <p className="text-xs sm:text-sm font-medium text-[var(--color-text-primary)]">
                  No profession found matching &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  Try searching &ldquo;Software&rdquo;, &ldquo;BCS&rdquo;, &ldquo;Bank&rdquo;, or &ldquo;Engineer&rdquo;
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredCategories.map((cat) => {
                  const salText =
                    cat.avg_salary_bdt && typeof cat.avg_salary_bdt === 'object'
                      ? `৳${Number(cat.avg_salary_bdt.min).toLocaleString()} – ৳${Number(cat.avg_salary_bdt.max).toLocaleString()}`
                      : String(cat.avg_salary_bdt || 'Market Competitive');

                  return (
                    <div
                      key={cat.id}
                      onClick={() => handleSelect(cat)}
                      className="group p-2.5 rounded-lg border border-transparent hover:border-[var(--color-border-default)] hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="text-xs font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)] transition-colors line-clamp-1">
                            {cat.name}
                          </h4>
                          {cat.is_government ? (
                            <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-mono-meta bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                              Govt
                            </span>
                          ) : (
                            <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-mono-meta bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border border-[var(--color-border-default)]">
                              Private
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-[var(--color-text-muted)] mb-1.5 truncate">
                          {cat.sector}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-[var(--color-border-subtle)]">
                        <span className="font-mono-meta text-[var(--color-text-secondary)] text-[10px]">
                          {salText}
                        </span>
                        <span className="text-[var(--color-accent-primary)] font-medium text-[10px] inline-flex items-center gap-0.5">
                          Explore &rarr;
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer with BDJobs Link */}
          <div className="p-2.5 px-4 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-default)] flex items-center justify-between text-[11px] text-[var(--color-text-muted)]">
            <span className="font-mono-meta">{filteredCategories.length} / {allJobCategories.length} sectors</span>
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
