import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { getMatchingJobs } from '../../data/mockJobs';
import { getLatestCVAnalysis } from '../../utils/cvStorage';
import { fetchLiveExternalJobs } from '../../services/analysisService';
import HotJobsShowcase from '../../components/HotJobsShowcase';

const PROFESSIONS = [
  { id: 'all', label: 'All Professions & Disciplines' },
  { id: 'lecturer', label: '🏛️ Lecturer (College & University)' },
  { id: 'professor', label: '🔬 Professor & Faculty' },
  { id: 'teacher', label: '🎓 Teacher (School & Primary)' },
  { id: 'researcher', label: '🧪 Researcher & Scientist' },
  { id: 'developer', label: '💻 Software Engineer & Developer' },
  { id: 'engineer', label: '⚙️ Engineer (Civil / Electrical / Mechanical)' },
  { id: 'accountant', label: '💰 Accountant & Corporate Tax' },
  { id: 'hr', label: '👥 HR & Talent Acquisition' },
  { id: 'banker', label: '🏦 Banker (MTO / PO / Credit Analyst)' },
  { id: 'govt_officer', label: '🏛️ BCS & Government Cadre' },
  { id: 'marketing', label: '📈 Marketing & Commercial Sales' },
  { id: 'merchandiser', label: '👔 Garments & Textile Merchandiser' },
  { id: 'doctor', label: '💊 Doctor, Nurse & Pharmacist' },
  { id: 'legal', label: '⚖️ Legal Advisor & Magistrate' },
  { id: 'hospitality', label: '🏨 Hospitality, Hotel & Tourism' },
  { id: 'agro', label: '🌾 Agro, Food & Fisheries' },
  { id: 'design', label: '🎨 Design, UI/UX & Multimedia' },
  { id: 'customer_support', label: '🎧 Customer Support & BPO' },
];

const SECTORS = [
  { id: 'all', label: 'All Sectors & Job Nature' },
  { id: 'government', label: '🏛️ Government Jobs (9th Grade)' },
  { id: 'private', label: '💼 Private Enterprise' },
  { id: 'remote', label: '🌍 Remote Worldwide' },
];

const DIVISIONS = [
  { id: 'all', label: '📍 All Bangladesh (Nationwide)' },
  { id: 'dhaka', label: '📍 Dhaka Division' },
  { id: 'chattogram', label: '📍 Chattogram Division' },
  { id: 'sylhet', label: '📍 Sylhet Division' },
  { id: 'khulna', label: '📍 Khulna Division' },
  { id: 'rajshahi', label: '📍 Rajshahi Division' },
  { id: 'barishal', label: '📍 Barishal Division' },
  { id: 'rangpur', label: '📍 Rangpur Division' },
  { id: 'mymensingh', label: '📍 Mymensingh Division' },
  { id: 'remote', label: '🌍 Remote / Overseas' },
];

const EXP_LEVELS = [
  { id: 'all', label: 'All Experience Levels' },
  { id: 'entry', label: '🎓 Fresher / Entry-Level (0-1 yr)' },
  { id: 'junior', label: 'Junior (1-2 yrs)' },
  { id: 'mid', label: 'Mid-Level (2-4 yrs)' },
  { id: 'senior', label: 'Senior / Lead (5+ yrs)' },
];

const JOB_TYPES = [
  { id: 'all', label: 'All Job Types' },
  { id: 'full-time', label: 'Full-Time' },
  { id: 'part-time', label: 'Part-Time' },
  { id: 'contract', label: 'Contractual' },
  { id: 'internship', label: '💼 Internship (Student-Friendly)' },
];

const SALARY_TIERS = [
  { id: 'all', label: 'All Salary Tiers' },
  { id: '30k', label: '৳30,000+ / month', min: 30000 },
  { id: '60k', label: '৳60,000+ / month', min: 60000 },
  { id: '100k', label: '৳100,000+ / month', min: 100000 },
  { id: '150k', label: '৳150,000+ / month', min: 150000 },
];

const ITEMS_PER_PAGE = 10;

export default function JobSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  // Only match against an actually uploaded CV (zero CV suggestions when no CV was uploaded)
  const latestCV = useMemo(() => getLatestCVAnalysis(), []);
  const userSkills = useMemo(() => latestCV?.cv_summary?.extracted_skills || [], [latestCV]);

  // Read initial query params
  const initialSearch = searchParams.get('search') || '';
  const initialSector = searchParams.get('sector') || 'all';
  const initialProfession = searchParams.get('profession') || 'all';
  const initialDivision = searchParams.get('division') || 'all';

  const [search, setSearch] = useState(initialSearch);
  const [sectorFilter, setSectorFilter] = useState(initialSector);
  const [professionFilter, setProfessionFilter] = useState(initialProfession);
  const [divisionFilter, setDivisionFilter] = useState(initialDivision);
  const [expFilter, setExpFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [salaryTier, setSalaryTier] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [liveExternalJobs, setLiveExternalJobs] = useState([]);

  // Sync state whenever URL search params change (including resetting to /jobs)
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setSectorFilter(searchParams.get('sector') || 'all');
    setProfessionFilter(searchParams.get('profession') || 'all');
    setDivisionFilter(searchParams.get('division') || 'all');
  }, [searchParams]);

  // Fetch supplemental live remote job postings asynchronously when backend is online
  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      fetchLiveExternalJobs(search, 12).then((jobs) => {
        if (active && jobs.length > 0) {
          setLiveExternalJobs(jobs);
        }
      });
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  // Reset to page 1 whenever any filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, sectorFilter, professionFilter, divisionFilter, expFilter, typeFilter, salaryTier]);

  // Filter jobs with cohesive AND logic
  const allFilteredJobs = useMemo(() => {
    const filters = {
      search,
      sector: sectorFilter,
      profession: professionFilter,
      division: divisionFilter,
      experience_level: expFilter,
      type: typeFilter,
    };

    let result = getMatchingJobs(userSkills, filters, liveExternalJobs);

    // Apply Salary Tier Filter
    if (salaryTier !== 'all') {
      const tier = SALARY_TIERS.find((t) => t.id === salaryTier);
      if (tier && tier.min) {
        result = result.filter((j) => (j.salary_max || j.salary_min || 0) >= tier.min);
      }
    }

    return result;
  }, [userSkills, liveExternalJobs, search, sectorFilter, professionFilter, divisionFilter, expFilter, typeFilter, salaryTier]);

  // Build external portal search query string
  const portalSearchKeyword = useMemo(() => {
    if (search.trim()) return search.trim();
    if (professionFilter !== 'all') {
      const label = PROFESSIONS.find((p) => p.id === professionFilter)?.label || professionFilter;
      return label.replace(/[^\w\s&/()-]/g, '').trim();
    }
    return 'Bangladesh';
  }, [search, professionFilter]);

  const bdjobsSearchUrl = `https://bdjobs.com/h/jobs/?txtKeyword=${encodeURIComponent(portalSearchKeyword)}`;
  const linkedinSearchUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(portalSearchKeyword)}&location=Bangladesh`;
  const teletalkUrl = 'https://alljobs.teletalk.com.bd/';

  // Pagination calculation
  const totalJobs = allFilteredJobs.length;
  const totalPages = Math.max(1, Math.ceil(totalJobs / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedJobs = allFilteredJobs.slice(startIndex, endIndex);

  const formatSalary = (job) => {
    if (job.salary_label) return job.salary_label;
    if (!job.salary_min && !job.salary_max) return 'Negotiable / Competitive';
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

  const clearAllFilters = () => {
    setSearch('');
    setSectorFilter('all');
    setProfessionFilter('all');
    setDivisionFilter('all');
    setExpFilter('all');
    setTypeFilter('all');
    setSalaryTier('all');
    setCurrentPage(1);
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 200, behavior: 'smooth' });
    }
  };

  const hasActiveFilters = Boolean(
    search ||
    sectorFilter !== 'all' ||
    professionFilter !== 'all' ||
    divisionFilter !== 'all' ||
    expFilter !== 'all' ||
    typeFilter !== 'all' ||
    salaryTier !== 'all'
  );

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[var(--color-bg-primary)]">
      <div className="page-container max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[var(--color-accent-primary)] text-xs font-bold mb-1.5">
                <span>🇧🇩</span> Bangladesh &amp; Global Career Navigator
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                Verified Job Vacancies in Bangladesh
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Showing <span className="font-bold text-slate-800">{totalJobs > 0 ? startIndex + 1 : 0}–{Math.min(endIndex, totalJobs)}</span> of <span className="font-bold text-slate-800">{totalJobs}</span> matching positions
                {userSkills.length > 0 ? ' • Ranked by your CV match score' : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <Button variant="secondary" size="sm" to="/scholarships" className="text-xs sm:text-sm">
                🎓 Study Abroad Scholarships (22)
              </Button>
              <Button variant="primary" size="sm" to="/analyze" className="text-xs sm:text-sm">
                ⚡ Upload CV for Matching
              </Button>
            </div>
          </div>
        </div>

        {/* Clean Unified Dropdowns Filter Card */}
        <Card className="p-4 sm:p-6 border border-slate-200/90 bg-white shadow-xs">
          <div className="space-y-3.5">
            {/* Primary Row: Keyword Search + Profession + Sector */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              {/* Search input */}
              <div className="md:col-span-5 relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
                <input
                  type="text"
                  placeholder="Search by title, role, company or skill (e.g. Lecturer, React, BCS)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:border-[var(--color-accent-primary)] focus:ring-1 focus:ring-[var(--color-accent-primary)] transition-colors"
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

              {/* Profession Dropdown */}
              <div className="md:col-span-4">
                <select
                  value={professionFilter}
                  onChange={(e) => setProfessionFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
                  title="Filter by Profession"
                >
                  {PROFESSIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Single Category / Sector Dropdown (Govt, Private, Remote) */}
              <div className="md:col-span-3">
                <select
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
                  title="Filter by Category / Sector"
                >
                  {SECTORS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Secondary Row: Division Dropdown + Experience + Job Type + Salary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              {/* Division Dropdown (Replaced horizontal pill clutter) */}
              <div>
                <select
                  value={divisionFilter}
                  onChange={(e) => setDivisionFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
                  title="Filter by Division / Location"
                >
                  {DIVISIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Experience Level Dropdown (includes Fresher) */}
              <div>
                <select
                  value={expFilter}
                  onChange={(e) => setExpFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
                  title="Filter by Experience Level"
                >
                  {EXP_LEVELS.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Job Type Dropdown (includes Internship) */}
              <div>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
                  title="Filter by Job Type"
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Salary Range Dropdown */}
              <div>
                <select
                  value={salaryTier}
                  onChange={(e) => setSalaryTier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm focus:border-[var(--color-accent-primary)] transition-colors cursor-pointer"
                  title="Filter by Minimum Monthly Salary"
                >
                  {SALARY_TIERS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filters Summary & Reset */}
            {hasActiveFilters && (
              <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-slate-600">Active Filters:</span>
                  {search && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-bold border border-slate-200">
                      &ldquo;{search}&rdquo;
                    </span>
                  )}
                  {professionFilter !== 'all' && (
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 font-bold border border-indigo-200">
                      Role: {PROFESSIONS.find((p) => p.id === professionFilter)?.label}
                    </span>
                  )}
                  {sectorFilter !== 'all' && (
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 font-bold border border-blue-200">
                      Sector: {SECTORS.find((s) => s.id === sectorFilter)?.label}
                    </span>
                  )}
                  {divisionFilter !== 'all' && (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                      {DIVISIONS.find((d) => d.id === divisionFilter)?.label}
                    </span>
                  )}
                  {expFilter !== 'all' && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-bold border border-amber-200">
                      Exp: {EXP_LEVELS.find((e) => e.id === expFilter)?.label}
                    </span>
                  )}
                  {typeFilter !== 'all' && (
                    <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-900 font-bold border border-purple-200">
                      Type: {JOB_TYPES.find((t) => t.id === typeFilter)?.label}
                    </span>
                  )}
                  {salaryTier !== 'all' && (
                    <span className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-900 font-bold border border-teal-200">
                      Salary: {SALARY_TIERS.find((s) => s.id === salaryTier)?.label}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-rose-600 hover:text-rose-800 font-bold cursor-pointer transition-colors"
                >
                  Reset All Filters ✕
                </button>
              </div>
            )}
          </div>
        </Card>

        {/* Results Counter & Live Portal Aggregator Strip */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1 text-xs sm:text-sm text-slate-500">
          <div>
            Total Matching Jobs: <span className="font-extrabold text-slate-900">{totalJobs}</span>
            {totalPages > 1 && (
              <span className="ml-2 text-slate-400">
                (Page {currentPage} of {totalPages})
              </span>
            )}
            {liveExternalJobs.length > 0 && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">
                +{liveExternalJobs.length} Live Remote Feed
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Live Portal Search:</span>
            <a
              href={bdjobsSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 rounded-lg bg-rose-50 text-[#b71c1c] border border-rose-200 text-[11px] font-bold hover:bg-[#b71c1c] hover:text-white transition-all no-underline"
            >
              BDJobs ↗
            </a>
            <a
              href={linkedinSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 rounded-lg bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/30 text-[11px] font-bold hover:bg-[#0077b5] hover:text-white transition-all no-underline"
            >
              LinkedIn BD ↗
            </a>
            <a
              href={teletalkUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold hover:bg-emerald-600 hover:text-white transition-all no-underline"
            >
              Teletalk AllJobs ↗
            </a>
          </div>
        </div>

        {/* Job Listings Grid */}
        {totalJobs === 0 ? (
          <Card className="p-10 sm:p-12 text-center border border-slate-200 bg-white shadow-xs">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No exact local circular matches this filter combination</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-5 max-w-lg mx-auto">
              Broaden your filters below or search <strong className="text-slate-700">&ldquo;{portalSearchKeyword}&rdquo;</strong> directly across live Bangladesh &amp; international portals:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
              <a
                href={bdjobsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-rose-50 text-[#b71c1c] border border-rose-200 text-xs font-bold hover:bg-[#b71c1c] hover:text-white transition-all no-underline"
              >
                Search on BDJobs ↗
              </a>
              <a
                href={linkedinSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/30 text-xs font-bold hover:bg-[#0077b5] hover:text-white transition-all no-underline"
              >
                Search on LinkedIn BD ↗
              </a>
              <a
                href={teletalkUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all no-underline"
              >
                Visit Teletalk AllJobs ↗
              </a>
            </div>
            <Button variant="secondary" size="sm" onClick={clearAllFilters}>
              Reset All Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {paginatedJobs.map((job) => (
              <Card
                key={job.id}
                hover
                className={`p-6 border bg-white shadow-xs flex flex-col justify-between group transition-all ${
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

                    {job.is_live_external && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
                        Live Feed
                      </span>
                    )}

                    {job.match_score > 0 && (
                      <span className="ml-auto px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-indigo-50 text-[var(--color-accent-primary)] border border-indigo-200">
                        {job.match_score}% CV Match
                      </span>
                    )}
                  </div>

                  {/* Title & Company */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[var(--color-accent-primary)] transition-colors leading-snug">
                    {job.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-0.5">
                    {job.company_name}
                  </p>

                  {/* Location, Salary & Deadline */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-slate-500 mt-2.5">
                    <span className="flex items-center gap-1 font-medium">
                      <span>📍</span> {job.location}
                    </span>
                    {(job.salary_label || job.salary_min || job.salary_max) && (
                      <span className="font-extrabold text-slate-800 flex items-center gap-1">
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
                  <div className="flex items-center gap-2.5">
                    <a
                      href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job.title)}&location=${encodeURIComponent(job.country === 'Bangladesh' ? 'Bangladesh' : 'Worldwide')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#0077b5] hover:underline inline-flex items-center gap-1"
                    >
                      LinkedIn ↗
                    </a>
                    {job.is_government && (
                      <a
                        href="https://alljobs.teletalk.com.bd/"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
                      >
                        Teletalk ↗
                      </a>
                    )}
                  </div>

                  <a
                    href={job.apply_url || `https://bdjobs.com/h/jobs/?txtKeyword=${encodeURIComponent(job.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[var(--color-accent-primary)] hover:opacity-90 transition-opacity no-underline shadow-2xs inline-flex items-center gap-1.5"
                  >
                    <span>Apply via Portal</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination Controls (Issue #4) */}
        {totalPages > 1 && (
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
            <div className="text-xs text-slate-500 font-medium">
              Showing page <span className="font-bold text-slate-800">{currentPage}</span> of <span className="font-bold text-slate-800">{totalPages}</span> ({totalJobs} total jobs)
            </div>

            <div className="flex items-center gap-1.5">
              {/* Previous Button */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
              >
                <span>&larr;</span> Previous
              </button>

              {/* Page Numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // Show first, last, and pages around current page
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  const isActive = page === currentPage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-[#2a5992] text-white border-[#2a5992] shadow-2xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className="px-1 text-slate-400 text-xs">...</span>;
                }
                return null;
              })}

              {/* Next Button */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1"
              >
                Next <span>&rarr;</span>
              </button>
            </div>
          </div>
        )}

        {/* Hot Jobs Showcase Section (Marquee Circulars in Bangladesh) */}
        <div className="pt-6 border-t border-slate-200">
          <HotJobsShowcase />
        </div>
      </div>
    </div>
  );
}
