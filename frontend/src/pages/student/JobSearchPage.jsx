import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { getMatchingJobs, mockJobs } from '../../data/mockJobs';
import ProfessionDropdown from '../../components/ProfessionDropdown';
import DivisionFilterBar from '../../components/DivisionFilterBar';
import HotJobsShowcase from '../../components/HotJobsShowcase';

const JOB_TYPES = ['all', 'full-time', 'part-time', 'contract', 'internship'];
const EXP_LEVELS = ['all', 'entry', 'mid', 'senior', 'lead'];
const LOCATION_TYPES = ['all', 'onsite', 'remote', 'hybrid'];
const ORG_TYPES = [
  { id: 'all', label: 'All Organizations' },
  { id: 'govt', label: '🏛️ Government & Autonomous' },
  { id: 'corporate', label: '💼 Private Commercial Corp' },
  { id: 'mnc', label: '🌍 Multinational (MNC)' },
  { id: 'ngo', label: '🤝 NGO & Development' },
  { id: 'fintech', label: '📱 FinTech & Startup' },
];
const SALARY_TIERS = [
  { id: 'all', label: 'All Salary Tiers' },
  { id: '30k', label: '৳30,000+ / month', min: 30000 },
  { id: '60k', label: '৳60,000+ / month', min: 60000 },
  { id: '100k', label: '৳100,000+ / month', min: 100000 },
  { id: '150k', label: '৳150,000+ / month', min: 150000 },
];

export default function JobSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();
  const rawSkills = user?.profile?.skills;
  const userSkills = useMemo(() => rawSkills || [], [rawSkills]);

  // Read URL query params if navigated from ProfessionDropdown or CategoryBrowser
  const initialSearch = searchParams.get('search') || '';
  const initialSector = searchParams.get('sector') || 'all';

  const [search, setSearch] = useState(initialSearch);
  const [sectorFilter, setSectorFilter] = useState(initialSector); // 'all' | 'government' | 'private' | 'remote'
  const [typeFilter, setTypeFilter] = useState('all');
  const [expFilter, setExpFilter] = useState('all');
  const [locFilter, setLocFilter] = useState('all');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [orgTypeFilter, setOrgTypeFilter] = useState('all');
  const [salaryTier, setSalaryTier] = useState('all');
  const [quickBadge, setQuickBadge] = useState('all'); // 'fresher' | 'intern' | 'deadline' | 'govt' | 'all'

  // Sync state if URL changes
  useEffect(() => {
    if (searchParams.get('search')) setSearch(searchParams.get('search'));
    if (searchParams.get('sector')) setSectorFilter(searchParams.get('sector'));
  }, [searchParams]);

  const counts = useMemo(() => {
    return {
      all: mockJobs.length,
      government: mockJobs.filter((j) => j.is_government).length,
      private: mockJobs.filter((j) => !j.is_government && j.location_type !== 'remote').length,
      remote: mockJobs.filter((j) => j.location_type === 'remote').length,
      internship: mockJobs.filter((j) => j.job_type === 'internship').length,
      fresher: mockJobs.filter((j) => j.experience_level === 'entry').length,
    };
  }, []);

  const jobs = useMemo(() => {
    const filters = { search };
    if (sectorFilter !== 'all') filters.sector = sectorFilter;
    if (typeFilter !== 'all') filters.type = typeFilter;
    if (expFilter !== 'all') filters.experience_level = expFilter;
    if (locFilter !== 'all') filters.location_type = locFilter;

    let result = getMatchingJobs(userSkills, filters);

    // Division filter
    if (divisionFilter !== 'all') {
      if (divisionFilter === 'remote') {
        result = result.filter((j) => j.location_type === 'remote');
      } else {
        const divName = divisionFilter.toLowerCase();
        result = result.filter((j) => {
          const loc = (j.location || '').toLowerCase();
          return loc.includes(divName) || loc.includes('nationwide') || loc.includes('all districts');
        });
      }
    }

    // Salary tier filter
    if (salaryTier !== 'all') {
      const tier = SALARY_TIERS.find((t) => t.id === salaryTier);
      if (tier && tier.min) {
        result = result.filter((j) => (j.salary_max || j.salary_min || 0) >= tier.min);
      }
    }

    // Quick badge filter
    if (quickBadge === 'fresher') {
      result = result.filter((j) => j.experience_level === 'entry');
    } else if (quickBadge === 'intern') {
      result = result.filter((j) => j.job_type === 'internship');
    } else if (quickBadge === 'govt') {
      result = result.filter((j) => j.is_government);
    }

    return result;
  }, [userSkills, search, sectorFilter, typeFilter, expFilter, locFilter, divisionFilter, salaryTier, quickBadge]);

  const formatSalary = (job) => {
    const symbol = job.salary_currency === 'USD' ? '$' : '৳';
    const min = job.salary_min?.toLocaleString();
    const max = job.salary_max?.toLocaleString();
    const period = job.salary_currency === 'USD' ? '/yr' : '/mo';
    return `${symbol}${min} - ${symbol}${max}${period}`;
  };

  const getLocationBadge = (type) => {
    const styles = {
      remote: 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold',
      hybrid: 'bg-blue-50 text-blue-800 border-blue-200 font-semibold',
      onsite: 'bg-amber-50 text-amber-900 border-amber-200 font-semibold',
    };
    return styles[type] || styles.onsite;
  };

  const clearFilters = () => {
    setSearch('');
    setSectorFilter('all');
    setTypeFilter('all');
    setExpFilter('all');
    setLocFilter('all');
    setDivisionFilter('all');
    setOrgTypeFilter('all');
    setSalaryTier('all');
    setQuickBadge('all');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[var(--color-bg-primary)]">
      <div className="page-container max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[var(--color-accent-primary)] text-xs font-bold mb-1.5">
                <span>🇧🇩</span> BDJobs-Calibrated Career Vacancies • Government &amp; Private
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Bangladesh Job Market &amp; Vacancy Portal
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {jobs.length} verified positions matching your criteria
                {userSkills.length > 0 ? ' • Ranked by your CV match score' : ''}
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {/* BDJobs Profession Dropdown inside Header */}
              <ProfessionDropdown
                variant="navbar"
                buttonLabel="Browse 83 Professions"
                onSelectProfession={(cat) => {
                  setSearch(cat.name);
                  setSectorFilter(cat.is_government ? 'government' : 'private');
                }}
              />
              <Button variant="secondary" size="sm" to="/jobs/remote" className="text-xs sm:text-sm">
                🌍 Remote Jobs
              </Button>
              <Button variant="secondary" size="sm" to="/scholarships" className="text-xs sm:text-sm">
                🎓 Scholarships
              </Button>
            </div>
          </div>
        </div>

        {/* BDJobs-Style Division Quick Filters */}
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
          <DivisionFilterBar
            selectedDivision={divisionFilter}
            onSelectDivision={(div) => setDivisionFilter(div)}
          />
        </div>

        {/* Sector Quick Tabs (BDJobs Top Filter Style) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All Positions (${counts.all})` },
              { id: 'government', label: `🏛️ Government (9th Grade) (${counts.government})`, highlight: true },
              { id: 'private', label: `💼 Private Enterprise (${counts.private})` },
              { id: 'remote', label: `🌍 Remote Worldwide (${counts.remote})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectorFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  sectorFilter === tab.id
                    ? 'bg-[#2a5992] text-white border-[#2a5992] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Filter Badges */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
            <button
              type="button"
              onClick={() => setQuickBadge(quickBadge === 'fresher' ? 'all' : 'fresher')}
              className={`px-2.5 py-1 rounded-lg font-bold border transition-all cursor-pointer whitespace-nowrap ${
                quickBadge === 'fresher'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              🎓 Fresher ({counts.fresher})
            </button>
            <button
              type="button"
              onClick={() => setQuickBadge(quickBadge === 'intern' ? 'all' : 'intern')}
              className={`px-2.5 py-1 rounded-lg font-bold border transition-all cursor-pointer whitespace-nowrap ${
                quickBadge === 'intern'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
              }`}
            >
              💼 Internship ({counts.internship})
            </button>
          </div>
        </div>

        {/* Detailed Filters Card */}
        <Card className="p-4 sm:p-5 border border-slate-200 bg-white shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search input */}
            <div className="sm:col-span-2 lg:col-span-2 relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search job title, company, or skill (e.g. BCS, React, Banking)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:border-[var(--color-accent-primary)] focus:ring-1 focus:ring-[var(--color-accent-primary)] transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Salary Tier Selector */}
            <select
              value={salaryTier}
              onChange={(e) => setSalaryTier(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
            >
              {SALARY_TIERS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>

            {/* Experience Level */}
            <select
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
            >
              {EXP_LEVELS.map((e) => (
                <option key={e} value={e}>
                  {e === 'all' ? 'All Experience Levels' : e.charAt(0).toUpperCase() + e.slice(1)}
                </option>
              ))}
            </select>

            {/* Work Mode */}
            <select
              value={locFilter}
              onChange={(e) => setLocFilter(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
            >
              {LOCATION_TYPES.map((l) => (
                <option key={l} value={l}>
                  {l === 'all' ? 'All Work Modes' : l.charAt(0).toUpperCase() + l.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {(search || sectorFilter !== 'all' || divisionFilter !== 'all' || salaryTier !== 'all' || quickBadge !== 'all') && (
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span>Active Filters:</span>
                {search && <span className="px-2 py-0.5 rounded bg-slate-100 font-bold">&ldquo;{search}&rdquo;</span>}
                {divisionFilter !== 'all' && <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-bold">📍 {divisionFilter}</span>}
                {salaryTier !== 'all' && <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">💰 {salaryTier}</span>}
              </span>
              <button
                type="button"
                onClick={clearFilters}
                className="text-rose-600 hover:text-rose-800 font-bold cursor-pointer"
              >
                Clear All Filters ✕
              </button>
            </div>
          )}
        </Card>

        {/* Hot Jobs Showcase Section (BDJobs-Style) */}
        <HotJobsShowcase />

        {/* Job Listings Header */}
        <div className="flex items-center justify-between pt-2">
          <h3 className="text-lg font-extrabold text-slate-900">
            Available Positions ({jobs.length})
          </h3>
          <span className="text-xs text-slate-500">
            Directly linked to BDJobs, LinkedIn &amp; Teletalk
          </span>
        </div>

        {/* Job Listings Cards */}
        {jobs.length === 0 ? (
          <Card className="p-14 text-center border border-slate-200 bg-white shadow-xs">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No jobs match your filters</h3>
            <p className="text-sm text-slate-500 mb-4">Try clearing or adjusting your search criteria</p>
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Reset All Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {jobs.map((job) => (
              <Card
                key={job.id}
                hover
                className={`p-6 border bg-white shadow-xs flex flex-col justify-between group ${
                  job.is_government ? 'border-emerald-200/90' : 'border-slate-200'
                }`}
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {job.is_government ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                        <span>🏛️</span> {job.govt_grade || 'Government Job'}
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {job.department || 'Corporate'}
                      </span>
                    )}

                    <span className={`px-2.5 py-0.5 rounded-full text-xs border ${getLocationBadge(job.location_type)}`}>
                      {job.location_type?.toUpperCase()}
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200 capitalize">
                      {job.job_type}
                    </span>

                    {job.match_score > 0 && (
                      <span className="ml-auto px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-indigo-50 text-[var(--color-accent-primary)] border border-indigo-200">
                        {job.match_score}% CV Match
                      </span>
                    )}
                  </div>

                  {/* Title & Company */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[var(--color-accent-primary)] transition-colors leading-snug">
                    {job.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{job.company_name}</p>

                  {/* Location & Salary */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2.5">
                    <span className="flex items-center gap-1 font-medium">
                      <span>📍</span> {job.location}
                    </span>
                    {(job.salary_min || job.salary_max) && (
                      <span className="font-extrabold text-slate-800 flex items-center gap-1 text-xs">
                        <span>💰</span> {formatSalary(job)}
                      </span>
                    )}
                    {job.application_deadline && (
                      <span className="text-rose-600 font-semibold flex items-center gap-1">
                        <span>⏱️</span> Deadline: {job.application_deadline}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  {job.description && (
                    <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>
                  )}

                  {/* Skills */}
                  {job.required_skills && job.required_skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100">
                      {job.required_skills.slice(0, 5).map((skill) => {
                        const isMatch = userSkills.some((s) => s.toLowerCase() === skill.toLowerCase());
                        return (
                          <span
                            key={skill}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                              isMatch
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold'
                                : 'bg-slate-50 text-slate-600 border-slate-200'
                            }`}
                          >
                            {skill}
                          </span>
                        );
                      })}
                      {job.required_skills.length > 5 && (
                        <span className="text-[11px] text-slate-400 self-center">
                          +{job.required_skills.length - 5} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    {job.linkedin_url && (
                      <a
                        href={job.linkedin_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-[#0077b5] hover:underline inline-flex items-center gap-1"
                      >
                        LinkedIn
                      </a>
                    )}
                    {job.is_government && (
                      <a
                        href="http://alljobs.teletalk.com.bd"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
                      >
                        Teletalk AllJobs
                      </a>
                    )}
                  </div>

                  <a
                    href={job.apply_url || `https://jobs.bdjobs.com/jobsearch.asp?txtSearch=${encodeURIComponent(job.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[var(--color-accent-primary)] hover:opacity-90 transition-opacity no-underline shadow-2xs inline-flex items-center gap-1.5"
                  >
                    <span>Apply via Official Portal</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
