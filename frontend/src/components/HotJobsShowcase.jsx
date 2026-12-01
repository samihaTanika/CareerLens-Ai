import { useNavigate } from 'react-router-dom';

/**
 * HotJobsShowcase — Clean Linear-inspired grid of featured Bangladesh employers & circulars.
 */
export default function HotJobsShowcase({ className = '' }) {
  const navigate = useNavigate();

  const employers = [
    {
      id: 'emp-bpsc',
      name: 'Bangladesh Public Service Commission',
      badge: 'Constitutional Body',
      title: '47th BCS Examination (Admin & Police)',
      deadline: '2026-12-15',
      salary: '৳38,000 – ৳95,000',
      portal: 'http://bpsc.teletalk.com.bd',
      searchQuery: 'BCS',
    },
    {
      id: 'emp-bb',
      name: 'Bangladesh Bank (Central Bank)',
      badge: 'Central Bank',
      title: 'Assistant Director (General & Research)',
      deadline: '2026-11-25',
      salary: '৳42,000 – ৳110,000',
      portal: 'https://erecruitment.bb.org.bd',
      searchQuery: 'Assistant Director',
    },
    {
      id: 'emp-bkash',
      name: 'bKash Limited',
      badge: 'FinTech',
      title: 'Senior Software Engineer (Go / React)',
      deadline: '2026-11-30',
      salary: '৳120,000 – ৳220,000',
      portal: 'https://www.bkash.com/career',
      searchQuery: 'Software Engineer',
    },
    {
      id: 'emp-gp',
      name: 'Grameenphone Ltd. (Telenor)',
      badge: 'Telecom',
      title: 'Cloud & DevOps Solution Architect',
      deadline: '2026-12-05',
      salary: '৳140,000 – ৳260,000',
      portal: 'https://www.grameenphone.com/about/careers',
      searchQuery: 'DevOps',
    },
    {
      id: 'emp-bat',
      name: 'British American Tobacco (BAT BD)',
      badge: 'Multinational',
      title: 'Global Graduate Programme (Supply Chain)',
      deadline: '2026-11-20',
      salary: '৳95,000 – ৳140,000',
      portal: 'https://careers.bat.com',
      searchQuery: 'Supply Chain',
    },
    {
      id: 'emp-brac',
      name: 'BRAC / BRAC Bank',
      badge: 'Banking & NGO',
      title: 'Management Trainee Officer (MTO)',
      deadline: '2026-12-10',
      salary: '৳65,000 – ৳90,000',
      portal: 'https://www.brac.net/careers',
      searchQuery: 'Banking',
    },
  ];

  return (
    <div className={`space-y-5 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono-meta uppercase tracking-wider text-[var(--color-accent-primary)] block mb-1">
            Featured Circulars
          </span>
          <h3 className="text-xl font-semibold text-[var(--color-text-primary)] tracking-tight">
            Active Opportunities at Leading Employers
          </h3>
          <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] mt-0.5">
            Benchmark compensation ranges and direct application portals
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/jobs')}
          className="text-xs font-medium text-[var(--color-accent-primary)] hover:underline self-start sm:self-auto cursor-pointer"
        >
          View all positions &rarr;
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {employers.map((emp) => (
          <div
            key={emp.id}
            className="p-4 sm:p-5 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-card-hover)] shadow-[var(--shadow-card)] transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-meta uppercase tracking-wider bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border border-[var(--color-border-default)]">
                  {emp.badge}
                </span>
                <span className="text-[11px] font-mono-meta text-[var(--color-text-faint)]">
                  Due {emp.deadline}
                </span>
              </div>

              <h4 className="text-[14px] font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)] transition-colors line-clamp-1 leading-snug">
                {emp.title}
              </h4>
              <p className="text-xs text-[var(--color-text-muted)] mt-1 line-clamp-1">
                {emp.name}
              </p>

              <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle)] flex items-center justify-between text-xs">
                <span className="text-[11px] text-[var(--color-text-faint)]">Compensation</span>
                <span className="font-mono-meta font-medium text-[var(--color-text-primary)] text-[12px]">
                  {emp.salary}
                </span>
              </div>
            </div>

            <div className="mt-3.5 pt-3 border-t border-[var(--color-border-subtle)] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate(`/jobs?search=${encodeURIComponent(emp.searchQuery)}`)}
                className="text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
              >
                Explore similar &rarr;
              </button>
              <a
                href={emp.portal}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded-md bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-strong)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] text-xs font-medium transition-colors inline-flex items-center gap-1 no-underline"
              >
                <span>Portal</span>
                <svg className="w-3 h-3 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
