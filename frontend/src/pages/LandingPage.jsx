import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import CategoryBrowser from '../components/CategoryBrowser';
import HotJobsShowcase from '../components/HotJobsShowcase';

const capabilities = [
  {
    tag: 'COVERAGE',
    title: 'Complete Bangladesh Market',
    description: 'Evaluates your profile across 83 sectors including BCS Civil Service, Bangladesh Bank, IT, RMG, FMCG, Pharma, and NGOs.',
  },
  {
    tag: 'RANKING',
    title: 'Top 20 Explained Matches',
    description: 'Inspect your top 5 fits upfront or expand to your complete Top 20 career matches with clear skill alignment breakdowns.',
  },
  {
    tag: 'NLP ENGINE',
    title: 'Multi-Industry Skill Parsing',
    description: 'Extracts technical and domain competencies across 57 Bangladesh domains covering engineering, teaching, banking, and healthcare.',
  },
  {
    tag: 'ADVISORY',
    title: 'Interactive Career Assistant',
    description: 'Ask context-aware questions about resume improvements, BCS eligibility, compensation benchmarks, and interview prep.',
  },
  {
    tag: 'SCHOLARSHIPS',
    title: '22+ International Fellowships',
    description: 'Curated database of fully-funded Master’s and PhD awards including Chevening, Fulbright, DAAD, Commonwealth, and MEXT.',
  },
  {
    tag: 'PORTALS',
    title: 'Unified Job Search & Portals',
    description: 'Aggregate curated Bangladesh circulars, live remote roles, and one-click filtered searches on BDJobs, LinkedIn, and Teletalk.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Upload CV in PDF',
    desc: 'Drop your resume PDF. Our NLP parser extracts degrees, universities, experience years, and domain competencies cleanly.',
  },
  {
    num: '02',
    title: 'Cross-Sector Evaluation',
    desc: 'Compare your competencies across 83 public, private, and international remote career categories with ATS readiness metrics.',
  },
  {
    num: '03',
    title: 'Close Gaps & Apply Direct',
    desc: 'Follow tailored skill roadmaps, browse matched positions with transparent pay scales, and apply directly through verified portals.',
  },
];

export default function LandingPage() {
  const [heroSearch, setHeroSearch] = useState('');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      {/* Hero Section */}
      <section className="pt-24 pb-14 sm:pt-32 sm:pb-20 relative overflow-hidden">
        {/* Subtle Linear Top Radial Glow */}
        <div
          className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 75% 55% at 50% -10%, var(--color-hero-glow), transparent)',
          }}
        />

        <div className="page-container text-center relative z-10">
          {/* Minimal Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-bg-card)] border border-[var(--color-border-default)] text-[11px] font-mono-meta text-[var(--color-text-muted)] mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-primary)]" />
            <span>83 Bangladesh Sectors &middot; Govt, Private &amp; Remote</span>
          </div>

          {/* Display Headline */}
          <h1 className="text-[32px] sm:text-[48px] lg:text-[58px] font-semibold tracking-[-0.035em] leading-[1.08] max-w-3xl mx-auto mb-5 animate-fade-in linear-hero-headline">
            Career intelligence built for Bangladeshi graduates
          </h1>

          {/* Subheading */}
          <p className="text-[15px] sm:text-[17px] text-[var(--color-text-muted)] max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in font-normal">
            Upload your CV to evaluate your top 20 career matches, identify critical skill gaps, search 90+ curated &amp; live vacancies, and explore fully-funded scholarships.
          </p>

          {/* Clean Hairline Search Bar */}
          <div className="max-w-xl mx-auto mb-7 p-1.5 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] shadow-[var(--shadow-card)] text-left animate-fade-in">
            <div className="flex flex-col sm:flex-row items-stretch gap-1.5">
              <div className="relative flex-1 flex items-center">
                <svg className="w-4 h-4 text-[var(--color-text-faint)] absolute left-3 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="11" cy="11" r="8" strokeWidth="1.8" />
                  <path d="m21 21-4.3-4.3" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && heroSearch.trim()) {
                      navigate(`/jobs?search=${encodeURIComponent(heroSearch.trim())}`);
                    }
                  }}
                  placeholder="Search role, company, or skill (e.g. Lecturer, React, BCS)..."
                  className="w-full pl-9 pr-3 py-2.5 bg-transparent rounded-lg text-[13px] text-[var(--color-text-primary)] placeholder-[var(--color-text-faint)] outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => navigate(`/jobs?search=${encodeURIComponent(heroSearch.trim())}`)}
                className="px-4 py-2.5 linear-cta text-[13px] rounded-lg shrink-0 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Search jobs</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 animate-fade-in">
            <Button size="lg" to="/analyze" className="w-full sm:w-auto">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              Upload CV &amp; Analyze
            </Button>
            <Button variant="secondary" size="lg" to="/jobs" className="w-full sm:w-auto">
              <span>Browse all openings &rarr;</span>
            </Button>
          </div>

          {/* Precision Metrics Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 border border-[var(--color-border-default)] rounded-xl bg-[var(--color-bg-card)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border-default)] max-w-3xl mx-auto text-left overflow-hidden shadow-[var(--shadow-card)]">
            <div className="p-4 sm:p-5">
              <div className="text-2xl font-semibold text-[var(--color-text-primary)] font-mono-meta">83</div>
              <div className="text-[13px] text-[var(--color-text-secondary)] font-medium mt-1">BD Job Sectors</div>
              <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Public Cadres &amp; Private Enterprise</div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-2xl font-semibold text-[var(--color-text-primary)] font-mono-meta">Top 20</div>
              <div className="text-[13px] text-[var(--color-text-secondary)] font-medium mt-1">Career Matches</div>
              <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Ranked with Actionable Roadmaps</div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-2xl font-semibold text-[var(--color-text-primary)] font-mono-meta">22+</div>
              <div className="text-[13px] text-[var(--color-text-secondary)] font-medium mt-1">Global Scholarships</div>
              <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Chevening, DAAD, Fulbright &amp; MEXT</div>
            </div>
          </div>
        </div>
      </section>

      {/* BDJobs Role & Industry Directory */}
      <section className="py-10 sm:py-12 border-t border-[var(--color-border-subtle)]">
        <div className="page-container">
          <CategoryBrowser />
        </div>
      </section>

      {/* Featured Circulars & Top Employers */}
      <section className="py-10 sm:py-12 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/50">
        <div className="page-container">
          <HotJobsShowcase />
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section className="py-14 sm:py-20 border-t border-[var(--color-border-subtle)]">
        <div className="page-container">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-[11px] font-mono-meta uppercase tracking-wider text-[var(--color-accent-primary)] mb-1.5 block">
              Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-2.5">
              From raw resume to verified applications
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed">
              Engineered to translate academic credentials and project history into structured Bangladeshi career insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--color-border-default)] rounded-xl bg-[var(--color-bg-card)] divide-y md:divide-y-0 md:divide-x divide-[var(--color-border-default)] overflow-hidden shadow-[var(--shadow-card)]">
            {steps.map((st) => (
              <div key={st.num} className="p-6 sm:p-7">
                <div className="text-xs font-mono-meta text-[var(--color-accent-primary)] mb-4">
                  STEP {st.num}
                </div>
                <h3 className="text-[15px] font-semibold text-[var(--color-text-primary)] mb-2">{st.title}</h3>
                <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Capabilities Grid */}
      <section className="py-14 sm:py-20 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]/40">
        <div className="page-container">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-[11px] font-mono-meta uppercase tracking-wider text-[var(--color-accent-primary)] mb-1.5 block">
              Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-2.5">
              Purpose-built for the Bangladesh job market
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed">
              Transparent BDT compensation ranges, authentic 9th-13th grade public pay scales, and direct portal filtering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {capabilities.map((feat) => (
              <div
                key={feat.title}
                className="p-6 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] hover:border-[var(--color-border-strong)] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono-meta uppercase tracking-wider text-[var(--color-accent-primary)] mb-3">
                    {feat.tag}
                  </span>
                  <h3 className="text-[15px] font-semibold text-[var(--color-text-primary)] mb-2 leading-snug">
                    {feat.title}
                  </h3>
                  <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways Hub */}
      <section className="py-14 sm:py-16 border-t border-[var(--color-border-subtle)]">
        <div className="page-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono-meta text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-2">
                  Public Sector
                </span>
                <h3 className="text-[16px] font-semibold text-[var(--color-text-primary)] mb-2">
                  Government Circulars &amp; BCS
                </h3>
                <p className="text-[13px] text-[var(--color-text-muted)] mb-5 leading-relaxed">
                  47th BCS, Bangladesh Bank AD, State Commercial Banks, DoICT, DESCO, PWD, and Primary Teacher circulars.
                </p>
              </div>
              <Button variant="secondary" size="sm" to="/jobs?sector=government" className="w-full">
                View government circulars &rarr;
              </Button>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono-meta text-[var(--color-accent-primary)] uppercase tracking-wider block mb-2">
                  Higher Education
                </span>
                <h3 className="text-[16px] font-semibold text-[var(--color-text-primary)] mb-2">
                  Fully-Funded Scholarships
                </h3>
                <p className="text-[13px] text-[var(--color-text-muted)] mb-5 leading-relaxed">
                  Chevening, Fulbright, DAAD, Commonwealth, MEXT, and Australia Awards with GPA and deadline filtering.
                </p>
              </div>
              <Button variant="secondary" size="sm" to="/scholarships" className="w-full">
                Explore scholarships &rarr;
              </Button>
            </div>

            <div className="p-6 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono-meta text-sky-600 dark:text-sky-400 uppercase tracking-wider block mb-2">
                  Remote Worldwide
                </span>
                <h3 className="text-[16px] font-semibold text-[var(--color-text-primary)] mb-2">
                  Global Remote Roles
                </h3>
                <p className="text-[13px] text-[var(--color-text-muted)] mb-5 leading-relaxed">
                  International engineering, design, and analytics roles paying in USD/EUR open to candidates in Bangladesh.
                </p>
              </div>
              <Button variant="secondary" size="sm" to="/jobs?sector=remote" className="w-full">
                Browse remote roles &rarr;
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural CTA Banner */}
      <section className="py-14 sm:py-20 border-t border-[var(--color-border-subtle)]">
        <div className="page-container">
          <div className="p-8 sm:p-14 rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] text-center relative overflow-hidden shadow-[var(--shadow-card)]">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 65% 60% at 50% 0%, var(--color-hero-glow), transparent)',
              }}
            />
            <div className="max-w-xl mx-auto relative z-10">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--color-text-primary)] mb-3 tracking-tight">
                Start with your actual CV
              </h2>
              <p className="text-[var(--color-text-muted)] text-sm sm:text-[15px] mb-7 leading-relaxed">
                Upload a PDF resume to unlock personalized career rankings, missing skill checklists, and AI guidance.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <Button size="lg" to="/analyze" className="w-full sm:w-auto">
                  Upload CV now
                </Button>
                <Button variant="secondary" size="lg" to="/jobs" className="w-full sm:w-auto">
                  Browse job openings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
