import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { getLatestCVAnalysis } from '../utils/cvStorage';

export default function ChatBot() {
  const { user } = useAuth();
  const { isOpen, openChat, closeChat } = useChat();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Load current real CV analysis context (null if no CV uploaded)
  const getContext = () => getLatestCVAnalysis();

  const initialGreeting = {
    role: 'assistant',
    text: `Hello! 👋 I'm **CareerLens AI Assistant**, your personal career strategist for Bangladesh.

I can help you explore **Government & Private jobs**, **Higher Study Scholarships abroad**, and personalized advice once you upload your CV.

How can I help you today? You can choose a quick question below or ask anything!`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const [messages, setMessages] = useState(() => [initialGreeting]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const quickPrompts = [
    '🏛️ What government jobs match my profile?',
    '📄 How can I increase my ATS score?',
    '🎓 Which scholarships abroad am I eligible for?',
    '⚡ What skills am I missing for my top match?',
    '💰 What is the expected salary in Dhaka?',
    '❓ Give me 5 mock interview questions',
  ];

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg = {
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const context = getContext();

    try {
      // Attempt backend API first
      const apiUrl = import.meta.env.VITE_API_URL || 'https://careerlens-backend-gy5k.onrender.com';
      const res = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-4),
          context: context
            ? {
                cv_summary: context.cv_summary,
                overall_cv_score: context.overall_cv_score,
                top_categories: context.top_categories?.slice(0, 5),
              }
            : null,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setLoading(false);
        return;
      }
    } catch {
      // Backend not running, smoothly transition to local intelligent engine
    }

    // Local Intelligent Career Response Engine
    setTimeout(() => {
      const reply = generateLocalAnswer(query, context, user);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setLoading(false);
    }, 600);
  };

  const generateLocalAnswer = (query, context, currentUser) => {
    const q = query.toLowerCase();
    const hasCV = Boolean(context && context.cv_summary);
    const candidateName = context?.cv_summary?.name || currentUser?.profile?.full_name || 'Job Seeker';
    const topRole = context?.top_categories?.[0]?.category_name || 'your target career sector';
    const topScore = context?.overall_cv_score || null;
    const extractedSkills = context?.cv_summary?.extracted_skills || [];
    const missingSkills = context?.top_categories?.[0]?.missing_skills || [];
    const degree = context?.cv_summary?.education || 'a recognized Bachelor / Master degree';

    // 1. Government Jobs
    if (q.includes('govt') || q.includes('government') || q.includes('bcs') || q.includes('bank') || q.includes('সরকারি') || q.includes('চাকরি')) {
      return `🏛️ **Government Job Opportunities in Bangladesh:**

With ${degree}, graduates are eligible for 9th & 10th grade statutory positions across Bangladesh:

1. **47th BCS Examination (General & Education Cadres):**
   - **Grade:** 9th Grade National Pay Scale (৳38,000 - ৳95,000/mo + housing & allowances)
   - **Positions:** Admin, Police, Foreign Affairs, Government College Lecturer.
   - **Apply Portal:** [BPSC Teletalk](https://alljobs.teletalk.com.bd)

2. **Bangladesh Bank Assistant Director (General & Research):**
   - **Grade:** 9th Grade + Central Bank Special Allowance (৳42,000 - ৳110,000/mo)
   - **Apply Portal:** [BB eRecruitment](https://erecruitment.bb.org.bd)

3. **Combined State-Owned Banks & Statutory Bodies:**
   - Sonali, Janata, Agrani, Rupali Banks, DoICT, PWD, PGCB, and Bangladesh Railways.

👉 *Visit the **Job Search** page and choose **"Government Jobs (9th Grade)"** in the sector dropdown!*`;
    }

    // 2. Scholarships
    if (q.includes('scholarship') || q.includes('study abroad') || q.includes('higher study') || q.includes('masters') || q.includes('phd') || q.includes('ielts') || q.includes('gre')) {
      return `🎓 **Top Study Abroad Scholarships for Bangladeshi Students:**

1. **Chevening Scholarship (United Kingdom):**
   - **Funding:** 100% Tuition Fees + £1,400 Monthly Living Stipend + Flight Tickets
   - **Eligibility:** Bachelor's degree + 2+ years work experience.${hasCV && context?.cv_summary?.experience_years !== undefined ? ` *(Your CV shows ${context.cv_summary.experience_years} yrs)*` : ''}

2. **Fulbright Foreign Student Program (USA):**
   - **Funding:** Full Tuition + $2,200 Monthly Stipend + Health Insurance

3. **DAAD EPOS (Germany):**
   - **Funding:** Tuition-Free at top German public universities + €934/month.

4. **Australia Awards (Australia) & MEXT (Japan):**
   - **Funding:** Complete tuition coverage, airfare, and monthly living allowance.

👉 *Check out our **Scholarships** tab to filter all 22+ programs by country and degree level!*`;
    }

    // 3. ATS Score & Resume Improvement
    if (q.includes('ats') || q.includes('score') || q.includes('improve') || q.includes('resume') || q.includes('cv')) {
      return `📄 **Action Plan to Boost Your Resume & ATS Readiness${topScore ? ` (Current: ${topScore}%)` : ''}:**

1. **Add Quantifiable Impact:**
   - Replace generic duties with concrete metrics (e.g., *"Reduced API latency by 35%"*, *"Supervised 120+ undergraduate students"*, or *"Improved production line efficiency by 18%"*).
${hasCV && missingSkills.length > 0 ? `2. **Close Missing Skill Gaps for ${topRole}:**\n   - Employers commonly seek: ${missingSkills.slice(0, 3).map((s) => `**${typeof s === 'string' ? s : s.skill}**`).join(', ')}.\n` : '2. **Tailor Keywords:** Mirror exact skills from the target job circular in your Skills section.\n'}3. **ATS-Friendly Formatting:**
   - Use standard headings (*Summary, Experience, Education, Skills, Projects*) in a clean single-column PDF layout.
4. **Local & Global Certifications:**
   - Add relevant credentials (e.g., JAIBB for banking, AWS/Azure for tech, IEB for engineering, B.Ed for teaching).`;
    }

    // 4. Missing Skills & Roadmap
    if (q.includes('skill') || q.includes('missing') || q.includes('learn') || q.includes('gap') || q.includes('roadmap')) {
      if (!hasCV) {
        return `📄 **No CV Uploaded Yet!**

Upload your CV on the **Upload CV** page so I can analyze your exact competencies against all 83 Bangladesh career sectors and show your missing skills and personalized roadmap.`;
      }
      const missingList = missingSkills.map((s) => `• ${typeof s === 'string' ? s : s.skill}`).join('\n') || '• Advanced Domain Workflows';
      return `⚡ **Skills Breakdown for Your Top Match (${topRole}):**

**Skills Identified from Your CV:**
${extractedSkills.length > 0 ? extractedSkills.slice(0, 8).map((s) => `✓ ${s}`).join(', ') : 'No domain skills extracted yet'}

**High-Priority Skills to Acquire:**
${missingList}

**Recommended Steps:**
1. Build practical proficiency in the missing critical skills above.
2. Add measurable project outcomes to your CV.
3. Apply directly via Job Search & official BDJobs/Teletalk links.`;
    }

    // 5. Salary Benchmarks
    if (q.includes('salary') || q.includes('pay') || q.includes('bdt') || q.includes('money') || q.includes('বেতন') || q.includes('টাকা')) {
      return `💰 **Salary Benchmarks in the Bangladesh Job Market:**

- **Software Engineering & IT:** ৳30,000 – ৳65,000/mo (Entry) | ৳80,000 – ৳250,000+/mo (Mid to Senior)
- **Government Civil Service (9th Grade):** Basic ৳22,000 + allowances = ৳38,000 – ৳55,000/mo + pension benefits
- **University Lecturer / Academia:** ৳50,000 – ৳110,000/mo across leading universities
- **Commercial Banking (MTO / PO):** ৳45,000 – ৳85,000/mo (Probation) → ৳90,000 – ৳140,000/mo
- **Garments / RMG Merchandising & IE:** ৳35,000 – ৳130,000/mo
- **Global Remote Roles:** $40,000 – $120,000/year (Paid in USD)`;
    }

    // 6. Interview Questions
    if (q.includes('interview') || q.includes('question') || q.includes('viva') || q.includes('prep')) {
      return `❓ **Top 5 Common Interview Questions${hasCV ? ` for ${topRole}` : ' in Bangladesh'}:**

1. *"Walk us through your academic thesis, final project, or most significant work achievement."*
2. *"How do you keep your technical and industry knowledge up to date?"*
3. *"Describe a challenge where you solved a complex problem under a tight deadline."*
4. *"What value can you contribute to our team within your first 90 days?"*
5. *"Why do you want to build your career with our organization?"*

💡 *Tip:* Structure answers using the **STAR** method (Situation → Task → Action → Result).`;
    }

    // Default Fallback
    if (!hasCV) {
      return `Hello **${candidateName}**! I understand you're asking about **"${query}"**.

No CV is uploaded yet, so I'm answering in general Bangladesh career mode. You can:
- 📄 **Upload Your CV** for personalized career matching and skill gap roadmaps.
- 💼 **Search Jobs** across 100+ curated & live openings (BDJobs, Teletalk, LinkedIn, Remote).
- 🎓 **Explore 22+ Scholarships** for Master's & PhD study abroad.

Try asking: *"What government jobs are available?"*, *"What is the salary range in Dhaka?"*, or *"Best scholarships abroad?"*`;
    }

    return `I understand you're asking about **"${query}"**!

Here is your current CareerLens summary for **${candidateName}**:
- Top matched sector: **${topRole}** (${topScore}% fit)
- Verified skills extracted: **${extractedSkills.length}**

Feel free to ask about government jobs, missing skills, interview prep, or study abroad scholarships!`;
  };

  const renderFormattedText = (text) => {
    // Simple markdown-style bold and bullet formatter
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const elements = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
          return <em key={pIdx} className="italic text-slate-700">{part.slice(1, -1)}</em>;
        }
        return part;
      });

      if (line.startsWith('- ') || line.startsWith('• ')) {
        return (
          <li key={idx} className="ml-4 list-disc text-xs sm:text-sm text-slate-700 leading-relaxed my-1">
            {elements}
          </li>
        );
      }
      if (/^\d+\.\s/.test(line)) {
        return (
          <div key={idx} className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed my-1 pl-1">
            {elements}
          </div>
        );
      }
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }
      return (
        <p key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed my-0.5">
          {elements}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Launcher Button — Elevated above Netlify badge */}
      {!isOpen && (
        <div className="fixed bottom-24 sm:bottom-24 right-4 sm:right-6 z-40 flex items-center gap-3 animate-fade-in">
          <div className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full shadow-lg border border-indigo-100 text-xs font-bold text-slate-700 animate-bounce">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Chat with Career AI</span>
          </div>
          <button
            type="button"
            onClick={openChat}
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full gradient-bg text-white shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white/80"
            aria-label="Open CareerLens AI Assistant"
            id="chatbot-launcher"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <circle cx="9" cy="10" r="1" fill="currentColor" />
              <circle cx="15" cy="10" r="1" fill="currentColor" />
            </svg>
          </button>
        </div>
      )}

      {/* Expanded Chat Drawer / Window — Responsive Mobile-First & Desktop */}
      {isOpen && (
        <>
          {/* Backdrop on mobile */}
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 sm:hidden animate-fade-in"
            onClick={closeChat}
            aria-hidden="true"
          />

          <div className="fixed inset-x-2 bottom-2 top-16 sm:inset-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-[440px] h-[calc(100dvh-72px)] sm:h-[600px] max-h-[94dvh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fade-in-up">
            {/* Header */}
            <div className="gradient-bg p-3.5 sm:p-4 flex items-center justify-between text-white shrink-0 shadow-xs">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-lg font-extrabold border border-white/20 shadow-2xs">
                  🤖
                </div>
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base leading-snug">CareerLens AI</h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-indigo-100 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Online • Context Synced</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages([initialGreeting])}
                  className="px-2 py-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-xs font-semibold"
                  title="Clear conversation"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Minimize chat"
                  aria-label="Close chat"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

          {/* Quick Context Pill */}
          {(() => {
            const activeCtx = getContext();
            return (
              <div className="bg-indigo-50/70 border-b border-indigo-100/80 px-4 py-2 flex items-center justify-between text-[11px] text-slate-600 font-medium shrink-0">
                <span>
                  CV Context:{' '}
                  <strong className="text-slate-800">
                    {activeCtx?.cv_summary?.name || 'No CV Uploaded'}
                  </strong>
                </span>
                <span className="text-[var(--color-accent-primary)] font-bold">
                  {activeCtx ? `${activeCtx.overall_cv_score || 0}% Match` : 'General Mode'}
                </span>
              </div>
            );
          })()}

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
            {messages.map((msg, index) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={index}
                  className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 text-[var(--color-accent-primary)] font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs mt-1">
                      AI
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm shadow-2xs ${
                      isUser
                        ? 'gradient-bg text-white rounded-tr-xs font-medium'
                        : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-xs'
                    }`}
                  >
                    {isUser ? (
                      <p className="leading-relaxed">{msg.text}</p>
                    ) : (
                      <div>{renderFormattedText(msg.text)}</div>
                    )}
                    <div className={`text-[10px] mt-1.5 font-medium ${isUser ? 'text-indigo-200 text-right' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-2.5 justify-start animate-fade-in">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-[var(--color-accent-primary)] font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">
                  AI
                </div>
                <div className="bg-white border border-slate-200/90 p-3.5 rounded-2xl rounded-tl-xs flex items-center gap-2 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-accent-primary)] animate-ping" />
                  <span className="text-xs text-slate-500 font-semibold">Consulting career intelligence...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Prompts */}
          <div className="p-2.5 bg-white border-t border-slate-100 overflow-x-auto flex items-center gap-1.5 shrink-0 scrollbar-none">
            {quickPrompts.map((prompt, pi) => (
              <button
                key={pi}
                type="button"
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-[var(--color-accent-primary)] text-slate-600 text-[11px] font-semibold whitespace-nowrap transition-colors border border-slate-200/60 cursor-pointer shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200/80 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your CV, jobs, scholarships..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-base sm:text-sm placeholder:text-slate-400 focus:border-[var(--color-accent-primary)] focus:bg-white focus:ring-1 focus:ring-[var(--color-accent-primary)] transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 rounded-xl gradient-bg text-white shadow-xs hover:opacity-95 disabled:opacity-40 transition-all cursor-pointer border-0"
              aria-label="Send message"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      </>
    )}
  </>
);
}

