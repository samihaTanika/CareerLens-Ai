import { useNavigate } from 'react-router-dom';

/**
 * HotJobsShowcase — Adapted from BDJobs.com Top Employers & Hot Circulars
 * Displays active hiring drives from top domestic and multinational employers in Bangladesh.
 */
export default function HotJobsShowcase({ className = '' }) {
  const navigate = useNavigate();

  const employers = [
    {
      id: 'emp-bpsc',
      name: 'Bangladesh Public Service Commission',
      badge: '🏛️ Constitutional Body',
      title: '47th BCS Examination (Admin & Police)',
      deadline: '2026-12-15',
      salary: '৳38,000 - ৳95,000 / mo',
      grade: '9th Grade Cadre',
      portal: 'http://bpsc.teletalk.com.bd',
      searchQuery: 'BCS',
      icon: '🏛️',
      color: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'emp-bb',
      name: 'Bangladesh Bank (Central Bank)',
      badge: '🏦 Central Bank',
      title: 'Assistant Director (General & Research)',
      deadline: '2026-11-25',
      salary: '৳42,000 - ৳110,000 / mo',
      grade: '9th Grade + Spl Allowance',
      portal: 'https://erecruitment.bb.org.bd',
      searchQuery: 'Assistant Director',
      icon: '🏦',
      color: 'bg-indigo-50 text-indigo-800 border-indigo-200'
    },
    {
      id: 'emp-bkash',
      name: 'bKash Limited',
      badge: '🦄 FinTech Unicorn',
      title: 'Senior Software Engineer (Go / React)',
      deadline: '2026-11-30',
      salary: '৳120,000 - ৳220,000 / mo',
      grade: 'Private FinTech',
      portal: 'https://www.bkash.com/career',
      searchQuery: 'Software Engineer',
      icon: '📱',
      color: 'bg-pink-50 text-pink-800 border-pink-200'
    },
    {
      id: 'emp-gp',
      name: 'Grameenphone Ltd. (Telenor)',
      badge: '📡 Telecom Leader',
      title: 'Cloud & DevOps Solution Architect',
      deadline: '2026-12-05',
      salary: '৳140,000 - ৳260,000 / mo',
      grade: 'MNC Telecom',
      portal: 'https://www.grameenphone.com/about/careers',
      searchQuery: 'DevOps',
      icon: '🌐',
      color: 'bg-blue-50 text-blue-800 border-blue-200'
    },
    {
      id: 'emp-bat',
      name: 'British American Tobacco (BAT BD)',
      badge: '🌍 Global FMCG',
      title: 'Global Graduate Programme (Supply Chain)',
      deadline: '2026-11-20',
      salary: '৳95,000 - ৳140,000 / mo',
      grade: 'Fast-Track Management',
      portal: 'https://careers.bat.com',
      searchQuery: 'Supply Chain',
      icon: '📦',
      color: 'bg-amber-50 text-amber-900 border-amber-200'
    },
    {
      id: 'emp-brac',
      name: 'BRAC / BRAC Bank',
      badge: '🤝 Premier Global NGO',
      title: 'Management Trainee Officer (MTO)',
      deadline: '2026-12-10',
      salary: '৳65,000 - ৳90,000 / mo',
      grade: 'Corporate Banking',
      portal: 'https://www.brac.net/careers',
      searchQuery: 'Banking',
      icon: '🌱',
      color: 'bg-teal-50 text-teal-900 border-teal-200'
    }
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold mb-1">
            <span>🔥</span> High-Demand In Bangladesh
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Hot Job Circulars &amp; Top Employers
          </h3>
          <p className="text-xs text-slate-500">
            Current active recruitment circulars with verified compensation benchmarks
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/jobs')}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 self-start sm:self-auto cursor-pointer"
        >
          View All Positions &rarr;
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employers.map((emp) => (
          <div
            key={emp.id}
            className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-2xl p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform">
                  {emp.icon}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${emp.color}`}>
                  {emp.badge}
                </span>
              </div>

              <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                {emp.title}
              </h4>
              <p className="text-xs font-medium text-slate-600 mt-0.5 line-clamp-1">
                {emp.name}
              </p>

              <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-600">
                  <span className="text-[11px] text-slate-400">Salary:</span>
                  <span className="font-bold text-slate-800 text-[11px]">{emp.salary}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="text-[11px] text-slate-400">Deadline:</span>
                  <span className="font-semibold text-rose-600 text-[11px]">{emp.deadline}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate(`/jobs?search=${encodeURIComponent(emp.searchQuery)}`)}
                className="text-xs font-bold text-slate-700 hover:text-indigo-600 cursor-pointer"
              >
                Match CV &rarr;
              </button>
              <a
                href={emp.portal}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-colors inline-flex items-center gap-1"
              >
                <span>Apply Portal</span>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
