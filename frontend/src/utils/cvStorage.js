/**
 * Centralized CV Analysis Storage Helpers.
 * Guarantees NO fake/legacy Richard Williams CV is returned when no CV has been uploaded,
 * and cleans up any legacy Richard Williams entries cached in localStorage.
 */

const LATEST_CV_KEY = 'careerlens_latest_analysis';
const CV_HISTORY_KEY = 'careerlens_analysis_history';

/**
 * Detect legacy hardcoded Richard Williams mock CV payloads so they are purged automatically.
 */
export function isLegacyTestCV(data) {
  if (!data || typeof data !== 'object') return false;
  const resume = (data.resumeName || data.fileName || '').toLowerCase();
  const name = (data.cv_summary?.name || data.candidateName || '').toLowerCase();
  const email = (data.cv_summary?.email || '').toLowerCase();
  const unis = (data.cv_summary?.universities || []).join(' ').toLowerCase();
  const summary = (data.overall_summary || '').toLowerCase();

  return (
    resume.includes('richard_williams') ||
    name.includes('richard williams') ||
    email.includes('richardwilliams') ||
    unis.includes('louisiana state university') ||
    summary.includes('$190m aum') ||
    data.id === 'analysis-bd-001'
  );
}

/**
 * Retrieve the latest real CV analysis uploaded by the user, or null if none exists.
 */
export function getLatestCVAnalysis() {
  try {
    const raw = localStorage.getItem(LATEST_CV_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || isLegacyTestCV(parsed)) {
      localStorage.removeItem(LATEST_CV_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Save a real analyzed CV as the active session CV and prepend it to analysis history.
 */
export function saveLatestCVAnalysis(result) {
  if (!result || isLegacyTestCV(result)) return;
  try {
    localStorage.setItem(LATEST_CV_KEY, JSON.stringify(result));
  } catch {
    // storage quota guard
  }

  try {
    const history = getSavedAnalysisHistory();
    const record = {
      id: result.id || `analysis-${Date.now()}`,
      date: result.timestamp || new Date().toISOString(),
      candidateName: result.cv_summary?.name || 'Candidate',
      resumeName: result.resumeName || 'Uploaded_CV.pdf',
      topCategory: result.top_categories?.[0]?.category_name || 'Bangladesh Career Sector',
      overallScore: result.overall_cv_score || 0,
      topMatchScore: result.top_categories?.[0]?.match_percentage || 0,
      analysis: result,
    };
    const filtered = history.filter((item) => item.id !== record.id);
    const updated = [record, ...filtered].slice(0, 15);
    localStorage.setItem(CV_HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // storage quota guard
  }
}

/**
 * Clear active CV analysis from localStorage so zero CV suggestions are shown.
 */
export function clearLatestCVAnalysis() {
  try {
    localStorage.removeItem(LATEST_CV_KEY);
  } catch {
    // ignore
  }
}

/**
 * Retrieve list of real CV analyses uploaded by the user.
 */
export function getSavedAnalysisHistory() {
  try {
    const raw = localStorage.getItem(CV_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const cleaned = parsed.filter((item) => !isLegacyTestCV(item) && !isLegacyTestCV(item.analysis));
    if (cleaned.length !== parsed.length) {
      localStorage.setItem(CV_HISTORY_KEY, JSON.stringify(cleaned));
    }
    return cleaned;
  } catch {
    return [];
  }
}

/**
 * Look up a previously saved CV analysis by ID.
 */
export function getSavedAnalysisById(id) {
  const history = getSavedAnalysisHistory();
  const found = history.find((item) => item.id === id);
  return found?.analysis || null;
}
