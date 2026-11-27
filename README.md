# CareerLens AI — Intelligent Career Intelligence Platform for Bangladesh

<div align="center">

![CareerLens AI Banner](https://img.shields.io/badge/CareerLens%20AI-Bangladesh%20Career%20Platform-4F46E5?style=for-the-badge&logo=compass&logoColor=white)

[![Live Web Application](https://img.shields.io/badge/Live%20Website-future--careerlens--ai.netlify.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://future-careerlens-ai.netlify.app/)
[![Cloud API Backend](https://img.shields.io/badge/Render%20API-Active%20Cloud%20Engine-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://careerlens-backend-gy5k.onrender.com/api/health)
[![GitHub Repository](https://img.shields.io/badge/GitHub-CareerLens--Ai-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/samihaTanika/CareerLens-Ai)

<br/>

[![React 19](https://img.shields.io/badge/Frontend-React%2019-61dafb.svg?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4.0-38bdf8.svg?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%200.110+-009688.svg?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-blue.svg?style=flat-square&logo=python)](https://python.org/)
[![spaCy](https://img.shields.io/badge/NLP-spaCy%20v3.7+-09A3D5.svg?style=flat-square&logo=spacy)](https://spacy.io/)
[![PyMuPDF](https://img.shields.io/badge/PDF%20Parser-PyMuPDF-FF6F00.svg?style=flat-square)](#)
[![Google Gemini](https://img.shields.io/badge/AI%20Reasoning-Google%20Gemini-8E75C4.svg?style=flat-square&logo=google)](https://deepmind.google/technologies/gemini/)
[![Taxonomy](https://img.shields.io/badge/Skills%20Taxonomy-2%2C526%20Terms-success.svg?style=flat-square)](#)
[![Job Sectors](https://img.shields.io/badge/BD%20Job%20Sectors-83%20Categories-indigo.svg?style=flat-square)](#)

<p align="center">
  <strong>Bridging the gap between academic graduation and the authentic Bangladeshi employment market.</strong><br/>
  Automated CV parsing, Top 20 career sector ranking, skills gap analysis, BDT salary benchmarks, verified BDJobs circulars, and fully-funded higher study scholarships.
</p>

[**Explore Live Website »**](https://future-careerlens-ai.netlify.app/) · [**View Interactive Demo »**](https://future-careerlens-ai.netlify.app/dashboard) · [**Report Issue »**](https://github.com/samihaTanika/CareerLens-Ai/issues)

</div>

---

## 📌 Table of Contents

- [Overview & Problem Statement](#-overview--problem-statement)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Bangladesh Job Market Taxonomy (83 Sectors)](#-bangladesh-job-market-taxonomy-83-sectors)
- [NLP Skills Taxonomy (2,526 Terms)](#-nlp-skills-taxonomy-2526-terms)
- [Live Deployment Links](#-live-deployment-links)
- [REST API Reference](#-rest-api-reference)
- [Local Development Setup](#-local-development-setup)
- [Production Deployment](#-production-deployment)
- [Contributing & License](#-contributing--license)

---

## 🎯 Overview & Problem Statement

Every year, over **500,000 students graduate** from public, private, and national universities across Bangladesh. However, job seekers face a critical information barrier:
1. **Unclear Career Fit**: Candidates do not know whether their specific degree and skills match the Bangladesh Civil Service (BCS), Central Banking, Commercial Banking, IT/Software, RMG Merchandising, Pharmaceuticals, or FMCG.
2. **Hidden Competency Gaps**: Job descriptions use modern industry terms (BNBC, cGMP, PPR, TallyPrime, Docker, Finacle), but students lack concrete roadmaps to acquire missing skills.
3. **Fragmented Application Portals**: Broken links, expired circulars, and disjointed portals (BPSC Teletalk, Bangladesh Bank Recruitment, BDJobs) cause confusion.

**CareerLens AI** solves this by providing a unified, data-driven platform that parses any student CV in PDF format, matches it across **83 comprehensive Bangladeshi job sectors**, calculates ATS market readiness, identifies exact skill deficiencies, generates actionable learning roadmaps, and matches **22+ fully-funded study abroad scholarships**.

---

## ✨ Key Features

### 1. 📄 Multi-Stage Intelligent CV & Resume Analyzer
- **PyMuPDF Parsing**: High-speed binary extraction handling complex multi-column resumes, tables, and academic CVs.
- **spaCy Phrase Matching**: Linguistic tokenization and exact lemma matching against 2,526 curated taxonomy terms.
- **Academic & Experience Verification**: Automatic detection of Bangladeshi institutions (BUET, DU, NSU, BRAC, IUT, RUET, CUET, KUET, SUST, etc.), degree levels (BSc, BBA, BA, MSc, MBA, PhD), and calculated years of professional experience.

### 2. 🏛️ Full Bangladeshi Coverage (83 Job Categories)
- **Constitutional & Civil Service**: 47th BCS General Cadres (Admin, Police, Foreign Affairs), BCS Technical Cadres (Engineering, Health, Agriculture), Bangladesh Judicial Service (BJS).
- **Banking & Financial Institutions**: Bangladesh Bank Assistant Director (AD), Combined 10 Senior Officer/Officer, Tier-1 Private Commercial Banks (BRAC Bank, City Bank, EBL, Eastern Bank), NBFIs, and Microfinance (Grameen Bank, ASA, BRAC).
- **Engineering, Manufacturing & RMG**: Garments Merchandising, Textile Dyeing & Wet Processing, Civil Site Engineering (BNBC Standards), Electrical Substation Engineering (DESCO/BREB), PGCB, and Power Plants.
- **Healthcare & Pharmaceuticals**: Quality Assurance (cGMP Standards), Regulatory Affairs (DGDA guidelines), Clinical Doctors, Nursing, and Medical Promotion.
- **Corporate & Commercial**: Corporate Tax/VAT Accounting, Supply Chain Procurement (PPR 2008), Brand Marketing, and Legal Compliance.
- **IT, Software & Modern Tech**: Full Stack, React Frontend, Python/Node Backend, Cloud DevOps (AWS/Docker), AI/ML, and Cybersecurity.

### 3. 🎯 Top 20 Sector Ranking & Explainable Scoring
- **Initial Top 5 View**: Instant visual overview of your top 5 matched sectors with match percentages.
- **1-Click Expand to Top 20**: Seamlessly inspect all Top 20 ranked sectors with explainable weights (60% Skill Fit, 25% Academic Degree Alignment, 15% Baseline Market Potential).
- **Salary Benchmarks in BDT**: Realistic monthly salary ranges for fresh graduates and experienced professionals (৳35,000 - ৳180,000+).

### 4. ⚡ Missing Skills Gap Checklist & AI Roadmap
- **Employer Priority Classification**: Flags missing skills as **Critical (Required)** or **Important (Preferred)**.
- **Gemini AI Strategic Roadmap**: Step-by-step customized recommendations to prepare for local recruitment tests, technical interviews, and BCS preliminary/written exams.

### 5. 🔗 Direct Verified Application Links (Zero 404s)
- **BDJobs Live Query URLs**: Dynamic, modern search endpoints (`https://bdjobs.com/h/jobs/?txtKeyword={query}`) that never return 404 error pages.
- **Teletalk AllJobs Integration**: Direct links to government recruitment portals (`http://alljobs.teletalk.com.bd`).
- **LinkedIn Bangladesh**: Pre-filtered queries for verified local corporate vacancies.

### 6. 🎓 22+ Verified Fully-Funded Study Abroad Scholarships
- Curated directory for Bangladeshi students seeking Masters & PhD opportunities abroad:
  - **Chevening Scholarship** (United Kingdom) — 100% Tuition, living allowance, flights.
  - **Fulbright Foreign Student Program** (United States) — Full graduate fellowship.
  - **DAAD EPOS** (Germany) — STEM & Development Master's degrees.
  - **Swedish Institute Scholarships (SISGP)** (Sweden) — Leadership & sustainability.
  - **Australia Awards** (Australia) — DFAT fully-funded study awards.
  - **Commonwealth Scholarships**, **MEXT Japan**, **Turkiye Burslari**, **Erasmus Mundus**, and **Chinese Government Scholarship (CSC)**.

### 7. 🤖 Dedicated AI Career Assistant Chatbot
- Integrated directly into the **top Navbar** and mobile drawer with real-time context synchronization.
- Powered by Google Gemini AI with resilient local fallback for instant answers on CV ATS score optimization, BCS preparation strategy, and scholarship SOP advice.

### 8. 🖨️ 1-Click Clean PDF / Print Career Report
- Dedicated `@media print` stylesheets strip web clutter (navbars, chat badges, footers) to generate clean, high-resolution printable PDF career reports for academic submission or portfolio reviews.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A["Uploaded CV / Resume (PDF)"] --> B["PyMuPDF Binary Stream Extraction"]
    B --> C["Regex Cleansing & Contact Extraction"]
    C --> D["spaCy PhraseMatcher (2,526 Skills Taxonomy)"]
    C --> E["Academic Pedigree & Degree Classifier"]
    C --> F["Experience Duration Calculator"]
    
    D --> G["Weighted Scoring Engine"]
    E --> G
    F --> G
    
    H["83 Bangladesh Job Taxonomy Categories"] --> G
    
    G --> I["Top 20 Sector Ranking & Skills Gap Map"]
    I --> J["Google Gemini AI Career Strategist"]
    
    J --> K["Career Intelligence Dashboard"]
    K --> L1["Active BDJobs Listings (No 404s)"]
    K --> L2["Teletalk AllJobs Govt Circulars"]
    K --> L3["Curated Study Abroad Scholarships"]
    K --> L4["1-Click Clean PDF Career Report"]
```

---

## 📊 Bangladesh Job Market Taxonomy (83 Sectors)

The platform categorizes the complete Bangladeshi employment landscape into structured sectors:

| Sector Cluster | Total Categories | Key Disciplines / Roles |
|---|---|---|
| **Government & Public Sector (BCS & Judiciary)** | 14 Categories | 47th BCS Admin, Police, Foreign Affairs, Taxation, Customs, Roads & Highways (RHD), LGED, BJS Judges. |
| **Banking & Financial Institutions** | 12 Categories | Bangladesh Bank AD, Combined 10 Banks Officer, Corporate RM, Credit Risk Grading, Microfinance. |
| **Information Technology & Software** | 16 Categories | Full Stack, Frontend React, Backend Python/Node, DevOps, SQA, Data Science, Cyber Security. |
| **RMG, Textile & Apparel** | 9 Categories | Garments Merchandising, Apparel Production, Textile Dyeing, Fabric Sourcing, Compliance Auditing. |
| **Engineering, Energy & Infrastructure** | 12 Categories | Civil Structural (BNBC), Electrical Substation (DESCO), Mechanical Maintenance, PGCB Power Grid. |
| **Pharmaceuticals & Healthcare** | 8 Categories | Quality Assurance (cGMP), Regulatory Affairs (DGDA), Medical Promotion, Clinical Doctors. |
| **Commercial, FMCG & Business Services** | 12 Categories | FMCG Sales Territory Officer, Corporate VAT/Tax (NBR rules), Supply Chain Procurement (PPR). |

---

## 🌐 Live Deployment Links

| Service | Environment | Provider | URL | Status |
|---|---|---|---|---|
| **Frontend Web App** | Production SPA | Netlify | [future-careerlens-ai.netlify.app](https://future-careerlens-ai.netlify.app/) | ![Live](https://img.shields.io/badge/Status-Online%20(HTTP%20200)-success) |
| **FastAPI Backend** | Production API | Render Cloud | [careerlens-backend-gy5k.onrender.com](https://careerlens-backend-gy5k.onrender.com) | ![Live](https://img.shields.io/badge/Status-Active%20(0.16s%20latency)-success) |
| **API Health Check** | REST Health | Render Cloud | [/api/health](https://careerlens-backend-gy5k.onrender.com/api/health) | `{"status":"healthy","categories_count":83}` |
| **GitHub Repo** | Source Code | GitHub | [samihaTanika/CareerLens-Ai](https://github.com/samihaTanika/CareerLens-Ai) | Main Branch |

---

## 📡 REST API Reference

The backend provides high-performance JSON endpoints:

### `GET /api/health`
Returns system status, active category count, and taxonomy domain count.
```json
{
  "status": "healthy",
  "service": "CareerLens AI Cloud Engine",
  "uptime_seconds": 2486518,
  "categories_count": 83,
  "skills_taxonomy_count": 56
}
```

### `GET /api/categories`
Returns all 83 verified Bangladesh job market categories with required skills, typical employers, and salary ranges.

### `GET /api/scholarships`
Returns 22+ international scholarships with deadlines, benefits, eligibility criteria, and application URLs.

### `POST /api/analyze`
Accepts `multipart/form-data` with a `file` (PDF) parameter.
**Returns:**
- `cv_summary`: Extracted candidate name, email, phone, highest degree, university, total experience, skills list.
- `overall_cv_score`: Quantitative percentage fit (0-100%).
- `overall_summary`: Executive summary of candidate suitability.
- `top_categories`: Ranked Top 20 matched sectors with active jobs, salary ranges, missing skills, and live application links.
- `matched_scholarships`: Curated scholarships ranked by candidate eligibility.

### `POST /api/chat`
Answers career queries with CV context synchronization.
```json
// Request Body:
{
  "message": "What are the eligibility criteria for Bangladesh Bank Assistant Director?",
  "history": [],
  "context": { "cv_summary": { ... }, "top_categories": [ ... ] }
}
```

---

## 💻 Local Development Setup

### Prerequisites
- **Node.js** (v18.0 or later)
- **Python** (v3.10, v3.11, or v3.12)
- **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/samihaTanika/CareerLens-Ai.git
cd CareerLens-Ai
```

### 2. Set Up the Backend
```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment (optional but recommended)
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install required dependencies
pip install -r requirements.txt

# Run the FastAPI server
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
The backend will be running at `http://127.0.0.1:8000`. You can test endpoints via Swagger UI at `http://127.0.0.1:8000/docs`.

### 3. Set Up the Frontend
```bash
# Open a new terminal in the project root
cd frontend

# Install npm packages
npm install

# Start Vite dev server
npm run dev
```
The frontend will be running at `http://127.0.0.1:5173`.

---

## 🚀 Production Deployment

### Netlify (Frontend)
1. Link your GitHub repository to [Netlify](https://www.netlify.com/).
2. Set **Base directory**: `frontend`
3. Set **Build command**: `npm run build`
4. Set **Publish directory**: `frontend/dist`
5. In **Site configuration > Environment variables**, add:
   - `VITE_API_URL` = `https://careerlens-backend-gy5k.onrender.com`
6. SPA routing is managed via `frontend/public/_redirects` (`/*  /index.html  200`).

### Render (Backend)
1. Create a new **Web Service** on [Render](https://render.com/).
2. Set **Runtime**: `Python`
3. Set **Build command**: `pip install -r requirements.txt`
4. Set **Start command**: `uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT`
5. Optionally configure `GEMINI_API_KEY` for real-time generative AI career recommendations.

---

## 👥 Authors & Acknowledgments

- **Developed by**: [Samiha Tanika](https://github.com/samihaTanika)
- **Project**: CareerLens AI — 3-2 Academic Project & Practical Employment Platform for Bangladesh
- **Data Sources**: Official public notifications from Bangladesh Public Service Commission (BPSC), Bangladesh Bank, Teletalk AllJobs, National Pay Scale Gazettes, and Foreign Government Scholarship Secretariats.

---

<div align="center">
  <sub>Built with ❤️ for university students and job seekers across Bangladesh.</sub>
</div>
