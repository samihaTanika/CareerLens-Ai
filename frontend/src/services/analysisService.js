/**
 * Analysis Service — API Abstraction Layer for CareerLens AI
 *
 * Connects to the FastAPI cloud backend (https://careerlens-backend-gy5k.onrender.com)
 * for real PDF NLP analysis and live job feed aggregation.
 * Never returns fake/legacy CV mock data if backend is unavailable.
 */

import { getSavedAnalysisHistory, getSavedAnalysisById } from '../utils/cvStorage';

const BACKEND_URL = import.meta.env.VITE_API_URL || 'https://careerlens-backend-gy5k.onrender.com';

function delay(ms = 1500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Ping backend health to check connectivity.
 * @returns {Promise<boolean>}
 */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/health`, { method: 'GET', cache: 'no-store' });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Fetch supplemental live remote job postings from the backend feed.
 * Gracefully returns [] if offline so local BD job search never fails.
 */
export async function fetchLiveExternalJobs(search = '', limit = 12) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const url = `${BACKEND_URL}/api/jobs?search=${encodeURIComponent(search || '')}&limit=${limit}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.jobs) ? data.jobs : [];
  } catch {
    return [];
  }
}

/**
 * Analyze a CV PDF using the CareerLens NLP + Gemini Pipeline.
 *
 * @param {File} resumeFile - The uploaded PDF file
 * @param {Function} onProgress - Callback for progression updates
 * @returns {Promise<Object>} Complete analysis with Top 20 BD job categories
 */
export async function analyzeResume(resumeFile, onProgress = () => { }) {
  if (!resumeFile) throw new Error('A CV or resume PDF is required');

  onProgress('extracting', 'Connecting to CareerLens AI Cloud Engine & uploading PDF...');

  // Start smooth progress ticks in parallel to keep user visually updated
  let isDone = false;
  (async () => {
    await delay(1200);
    if (!isDone) onProgress('nlp_skills', 'Extracting competencies across all 57 Bangladesh industry domains...');
    await delay(1400);
    if (!isDone) onProgress('education_exp', 'Verifying degree level, university pedigree, and experience...');
    await delay(1400);
    if (!isDone) onProgress('matching', 'Scoring profile across 83 BD job sectors (Govt & Private)...');
    await delay(1500);
    if (!isDone) onProgress('ai_roadmap', 'Matching international scholarships & generating live portal links...');
  })();

  const formData = new FormData();
  formData.append('file', resumeFile);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 65000); // 65s timeout for cloud cold start + Gemini

  try {
    const response = await fetch(`${BACKEND_URL}/api/analyze`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    isDone = true;

    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      const detail = errData?.detail || `Server responded with status ${response.status}`;
      throw new Error(detail);
    }

    const data = await response.json();
    return {
      ...data,
      id: `analysis-${Date.now()}`,
      timestamp: new Date().toISOString(),
      resumeName: resumeFile.name,
      resumeSize: resumeFile.size,
    };
  } catch (err) {
    clearTimeout(timeoutId);
    isDone = true;
    if (err.name === 'AbortError') {
      throw new Error('The AI cloud engine took too long to wake up. Please click Analyze again — it is now warmed up!');
    }
    throw new Error(err.message || 'Unable to analyze CV via cloud server. Please check your connection and try again.');
  }
}

export async function getAnalysisHistory() {
  return getSavedAnalysisHistory();
}

export async function getAnalysisById(id) {
  return getSavedAnalysisById(id);
}
