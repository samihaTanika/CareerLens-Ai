"""
CareerLens AI — Complete NLP & Machine Learning Engine
Handles PDF text extraction, spaCy linguistic skill extraction,
Bangladesh job market matching, and Gemini AI career assessment.
"""

import os
import re
import json
import time
import urllib.parse
from typing import Dict, Any, List

# Try imports with graceful fallback for testing/demo
try:
    import fitz  # PyMuPDF
except ImportError:
    fitz = None

try:
    import spacy
    from spacy.matcher import PhraseMatcher
    nlp = spacy.load("en_core_web_sm")
except Exception:
    nlp = None
    PhraseMatcher = None

try:
    from google import genai
    from google.genai import types
    from google.genai.errors import ServerError, ClientError
except ImportError:
    genai = None

# Paths to taxonomy files
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAXONOMY_PATH = os.path.join(BASE_DIR, "..", "nlp_export", "skills_taxonomy.json")
JOBS_PATH = os.path.join(BASE_DIR, "..", "nlp_export", "job_categories.json")

def load_json(filepath, default):
    if os.path.exists(filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            return json.load(f)
    return default

skills_taxonomy = load_json(TAXONOMY_PATH, {})
job_categories = load_json(JOBS_PATH, [])

# Inverted mapping: skill_lower -> (canonical_name, category)
skill_to_category = {}
canonical_skill_map = {}
for category, skills in skills_taxonomy.items():
    for skill in skills:
        sl = skill.lower()
        skill_to_category[sl] = category
        canonical_skill_map[sl] = skill

# Also index core skills from all 83 BD job categories for full generalization
for cat_item in job_categories:
    cid = cat_item.get("id", "general")
    for s in (cat_item.get("required_skills", []) + cat_item.get("preferred_skills", [])):
        sl = s.lower()
        if sl not in canonical_skill_map:
            canonical_skill_map[sl] = s
            skill_to_category[sl] = cid

AMBIGUOUS_SHORT_SKILLS = {"go", "c", "r", "ai", "ml", "hr", "pr", "ie", "ca", "qa", "ui", "ux", "gc", "bi", "it"}

# Initialize spaCy PhraseMatcher if available
matcher = None
if nlp and PhraseMatcher:
    matcher = PhraseMatcher(nlp.vocab, attr="LOWER")
    for category, skills in skills_taxonomy.items():
        patterns = [nlp.make_doc(skill) for skill in skills if len(skill) > 1]
        matcher.add(category, patterns)


def extract_text_from_pdf(pdf_stream_or_path) -> Dict[str, Any]:
    """Extracts text content from a PDF file using PyMuPDF, or accepts raw text."""
    if isinstance(pdf_stream_or_path, str) and ("\n" in pdf_stream_or_path or len(pdf_stream_or_path) > 300) and not os.path.exists(pdf_stream_or_path):
        return {"success": True, "text": pdf_stream_or_path, "pages": 1}

    if not fitz:
        return {"success": False, "error": "PyMuPDF (fitz) is not installed."}
    try:
        if isinstance(pdf_stream_or_path, str):
            doc = fitz.open(pdf_stream_or_path)
        else:
            doc = fitz.open(stream=pdf_stream_or_path, filetype="pdf")

        full_text = ""
        for page in doc:
            full_text += page.get_text() + "\n"

        return {"success": True, "text": full_text, "pages": len(doc)}
    except Exception as e:
        return {"success": False, "error": str(e)}


def clean_cv_text(text: str) -> Dict[str, Any]:
    """Cleans raw CV text and extracts contact details."""
    emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', text)
    phones = re.findall(r'(\+?880\s?1[3-9]\d{8}|\+?1?\(?\d{3}\)?[\s\.-]?\d{3}[\s\.-]?\d{4})', text)
    cleaned_text = re.sub(r'[\r\t]+', ' ', text)
    cleaned_text = re.sub(r'\n{3,}', '\n\n', cleaned_text)
    return {
        "cleaned_text": cleaned_text.strip(),
        "emails": emails,
        "phones": phones
    }


def extract_skills(text: str) -> List[Dict[str, Any]]:
    """Extracts skills matching our generalized Bangladesh taxonomy across all industries."""
    found_skills = {}
    text_lower = text.lower()

    def register_skill(raw_lower: str, cat: str):
        if raw_lower in found_skills:
            return
        canonical = canonical_skill_map.get(raw_lower, raw_lower.title())
        found_skills[raw_lower] = {
            "skill": canonical,
            "category": cat
        }

    # 1. Match using spaCy PhraseMatcher if available
    if nlp and matcher:
        doc = nlp(text)
        matches = matcher(doc)
        for match_id, start, end in matches:
            span = doc[start:end]
            skill_text = span.text.strip()
            skill_lower = skill_text.lower()
            cat = nlp.vocab.strings[match_id]
            # Avoid false positive "Less" unless in a tech context
            if skill_lower == "less" and "css" not in text_lower:
                continue
            # Require capitalized form for short ambiguous tokens (e.g. "Go", "HR", "AI", "IT")
            if skill_lower in AMBIGUOUS_SHORT_SKILLS and skill_text.islower():
                continue
            register_skill(skill_lower, cat)

    # 2. Word-boundary matching across canonical map (taxonomy + 83 BD job sectors)
    for skill_lower, canonical in canonical_skill_map.items():
        if skill_lower in found_skills:
            continue
        if len(skill_lower) <= 2:
            if skill_lower in AMBIGUOUS_SHORT_SKILLS:
                if re.search(r'(?<![A-Za-z0-9])' + re.escape(canonical) + r'(?![A-Za-z0-9])', text):
                    register_skill(skill_lower, skill_to_category.get(skill_lower, "general"))
            continue
        if skill_lower == "less" and "css" not in text_lower:
            continue
        pattern = r'\b' + re.escape(skill_lower) + r'\b'
        if re.search(pattern, text_lower):
            register_skill(skill_lower, skill_to_category.get(skill_lower, "general"))

    return list(found_skills.values())


def extract_education(text: str) -> Dict[str, Any]:
    """Extracts degrees, university, and field of study."""
    degrees = []
    degree_patterns = [
        (r'\b(Ph\.?D|Doctorate|Doctor of Philosophy|M\.?Phil)\b[\s\.]*(?:in|of)?\s*([A-Za-z\s&]+?)(?:\n|,|\(|\d{4}|$)', 'phd'),
        (r'\b(Master(?:\'s)?|M\.?Sc|MSc|M\.?S(?![\s\.]*Office)|MS(?![\s\.]*Office)|MBA|M\.?Tech)\b[\s\.]*(?:in|of)?\s*([A-Za-z\s&]+?)(?:\n|,|\(|\d{4}|$)', 'masters'),
        (r'\b(Bachelor(?:\'s)?|B\.?Sc|BSc|B\.?S|BS|B\.?A|BA|BBA|B\.?Tech|B\.?Eng)\b[\s\.]*(?:in|of)?\s*([A-Za-z\s&]+?)(?:\n|,|\(|\d{4}|$)', 'bachelors'),
    ]

    for pat, d_type in degree_patterns:
        for match in re.finditer(pat, text, re.IGNORECASE):
            d_name = match.group(1).strip()
            field = match.group(2).strip() if len(match.groups()) > 1 and match.group(2) else ""
            degrees.append({"degree": d_name, "field": field, "type": d_type})

    highest = "Bachelor's Degree"
    types_found = [d["type"] for d in degrees]
    if "phd" in types_found:
        highest = "Doctorate (PhD)"
    elif "masters" in types_found:
        highest = "Master's Degree"
    elif "bachelors" in types_found:
        highest = "Bachelor's Degree"

    # Match common BD/international institutions
    universities = []
    uni_pattern = r'\b([A-Z][A-Za-z\s&,\.\-]+?(?:University|College|Institute|School of [A-Za-z]+))\b'
    for u in re.findall(uni_pattern, text):
        clean_u = u.strip(" ,.-")
        if len(clean_u.split()) >= 2 and clean_u not in universities:
            universities.append(clean_u)

    return {
        "degrees": degrees,
        "highest_level": highest,
        "universities": universities[:2]
    }


def extract_experience(text: str) -> Dict[str, Any]:
    """Estimates years of work experience from CV, supporting 0 for freshers."""
    exp_matches = re.findall(r'(\d{1,2})\+?\s*(?:years?|yrs?)\s*(?:of\s*)?(?:work\s*|industry\s*|teaching\s*|relevant\s*)?experience', text, re.IGNORECASE)
    years = 0
    if exp_matches:
        years = min(25, max([int(m) for m in exp_matches]))
    else:
        # Look for experience section specifically instead of confusing education years
        exp_sec = re.search(r'(?:experience|employment|career history)(.*?)(?:education|skills|projects|references|$)', text, re.IGNORECASE | re.DOTALL)
        if exp_sec:
            years_found = [int(y) for y in re.findall(r'\b(19\d{2}|20\d{2})\b', exp_sec.group(1))]
            if len(years_found) >= 2:
                years = min(15, max(years_found) - min(years_found))

    return {"total_years": max(0, years)}


def _skill_matches_user(cat_skill: str, user_skills: set, user_tokens: set) -> bool:
    """Checks exact or strong meaningful token overlap between category skill and CV skills."""
    cs_lower = cat_skill.lower()
    if cs_lower in user_skills:
        return True
    # Substring check for compound skill descriptions (e.g. 'Curriculum Design' in 'Curriculum Design & Mapping')
    for us in user_skills:
        if len(us) >= 4 and (us in cs_lower or cs_lower in us):
            return True
    # Meaningful multi-token overlap (>= 2 shared meaningful tokens)
    stop = {"and", "the", "for", "with", "of", "in", "to", "a", "an", "systems", "management", "analysis", "fundamentals"}
    cs_toks = {t for t in re.findall(r'[a-z0-9\+\#]+', cs_lower) if len(t) > 2 and t not in stop}
    if len(cs_toks) >= 2 and len(cs_toks & user_tokens) >= 2:
        return True
    return False


def match_cv_to_categories(profile: Dict[str, Any], categories: List[Dict[str, Any]], top_n: int = 20) -> List[Dict[str, Any]]:
    """Calculates generalized match scores across all 83 Bangladesh job sectors."""
    user_skills = set(s["skill"].lower() for s in profile.get("skills", []))
    user_tokens = set()
    for us in user_skills:
        user_tokens.update(re.findall(r'[a-z0-9\+\#]+', us))

    edu_text = (
        profile.get("education", {}).get("highest_level", "").lower() + " " +
        " ".join([f"{d.get('degree', '')} {d.get('field', '')}" for d in profile.get("education", {}).get("degrees", [])]) + " " +
        " ".join(profile.get("education", {}).get("universities", []))
    ).lower()

    scored = []

    for cat in categories:
        cat_id = cat.get("id", "").lower()
        cat_name_lower = cat.get("name", "").lower()
        cat_sector_lower = cat.get("sector", "").lower()
        req_skills = cat.get("required_skills", [])
        pref_skills = cat.get("preferred_skills", [])

        matched_req = [s for s in req_skills if _skill_matches_user(s, user_skills, user_tokens)]
        matched_pref = [s for s in pref_skills if _skill_matches_user(s, user_skills, user_tokens)]
        all_matched = matched_req + matched_pref

        missing_req = [{"skill": s, "priority": "critical"} for s in req_skills if s not in matched_req]
        missing_pref = [{"skill": s, "priority": "important"} for s in pref_skills if s not in matched_pref]

        # Skill match score (0-100)
        total_cat_skills = len(req_skills) + (0.5 * len(pref_skills))
        matched_pts = len(matched_req) + (0.5 * len(matched_pref))
        skill_score = (matched_pts / total_cat_skills * 100) if total_cat_skills > 0 else 45

        # Generalized Education Fit across all Bangladesh sectors
        edu_score = 55
        if any(k in cat_id or k in cat_name_lower for k in ["software", "developer", "data", "ai", "cyber", "cloud", "network", "ict"]):
            if any(k in edu_text for k in ["cse", "computer", "software", "it", "data", "ict", "eee"]):
                edu_score = 95
            elif "engineering" in edu_text:
                edu_score = 75
        elif any(k in cat_id or k in cat_name_lower for k in ["civil", "electrical", "mechanical", "architect", "engineering", "power"]):
            if "civil" in cat_id or "civil" in cat_name_lower or "structural" in cat_name_lower:
                edu_score = 98 if any(k in edu_text for k in ["civil", "structural", "construction"]) else (68 if "engineering" in edu_text else 25)
            elif "electrical" in cat_id or "power" in cat_name_lower or "electrical" in cat_name_lower:
                edu_score = 98 if any(k in edu_text for k in ["electrical", "eee", "power", "electronic"]) else (68 if "engineering" in edu_text else 25)
            elif "mechanical" in cat_id or "mechanical" in cat_name_lower:
                edu_score = 98 if any(k in edu_text for k in ["mechanical", "ipe", "industrial", "automotive"]) else (68 if "engineering" in edu_text else 25)
            elif "architect" in cat_id or "architect" in cat_name_lower:
                edu_score = 98 if "architect" in edu_text else (65 if "civil" in edu_text else 25)
            elif any(k in edu_text for k in ["engineering", "civil", "electrical", "mechanical", "eee", "ipe", "architect"]):
                edu_score = 90
            else:
                edu_score = 25
        elif any(k in cat_id or k in cat_name_lower for k in ["lecturer", "professor", "teacher", "education", "research", "academic"]):
            if any(k in edu_text for k in ["master", "msc", "ma", "phd", "mphil", "education", "english", "bangla", "math", "physics", "chemistry", "economics", "b.ed"]):
                edu_score = 92
        elif any(k in cat_id or k in cat_name_lower for k in ["banking", "accounting", "sales", "finance", "audit", "tax", "marketing", "hr"]):
            if any(k in edu_text for k in ["business", "bba", "mba", "finance", "accounting", "economics", "marketing", "management", "hrm"]):
                edu_score = 95
        elif any(k in cat_id or k in cat_name_lower for k in ["pharma", "medical", "doctor", "nurse", "health", "hospital"]):
            if any(k in edu_text for k in ["mbbs", "pharma", "medical", "nursing", "public health", "biochemistry", "microbiology", "biology"]):
                edu_score = 95
            else:
                edu_score = 25
        elif any(k in cat_id or k in cat_name_lower for k in ["legal", "law", "judge", "advocate"]):
            if any(k in edu_text for k in ["llb", "llm", "law", "legal"]):
                edu_score = 95
            else:
                edu_score = 25
        elif any(k in cat_id or k in cat_name_lower for k in ["textile", "garment", "merchandis", "apparel"]):
            if any(k in edu_text for k in ["textile", "apparel", "fashion", "ipe", "bba", "industrial"]):
                edu_score = 92
        elif any(k in cat_id or k in cat_name_lower for k in ["agro", "agricult", "food", "fisheries"]):
            if any(k in edu_text for k in ["agricult", "agronomy", "food", "nutrition", "fisheries", "livestock"]):
                edu_score = 95
        elif any(k in cat_id or k in cat_name_lower or k in cat_sector_lower for k in ["bcs", "cadre", "govt", "ngo", "development"]):
            # BCS and General NGO roles accept graduates from any recognized discipline
            edu_score = 80 if ("master" in edu_text or "bachelor" in edu_text) else 65

        # Weighted match percentage
        final_score = int(round((skill_score * 0.65) + (edu_score * 0.25) + 10))
        final_score = max(20, min(96, final_score))

        status = "Strong Fit" if final_score >= 80 else ("Good Fit" if final_score >= 65 else "Fair Match")

        search_query = urllib.parse.quote(cat.get("name", ""))
        bdjobs_url = f"https://bdjobs.com/h/jobs/?txtKeyword={search_query}"
        linkedin_url = f"https://www.linkedin.com/jobs/search/?keywords={search_query}&location=Bangladesh"
        teletalk_url = "https://alljobs.teletalk.com.bd/" if "govt" in cat_id or "cadre" in cat_id or "bank" in cat_id else None

        employers = cat.get("typical_employers", [])
        emp1 = employers[0] if employers else "Leading Organization in Bangladesh"
        emp2 = employers[1] if len(employers) > 1 else "Reputed Enterprise in Dhaka"
        salary_min = cat.get("avg_salary_bdt", {}).get("min", 35000)
        salary_max = cat.get("avg_salary_bdt", {}).get("max", 90000)
        is_govt = cat.get("is_government", False) or "cadre" in cat_id or "govt" in cat_id

        active_jobs = [
            {
                "id": f"job-{cat_id}-01",
                "title": f"Officer / Executive — {cat.get('name')}",
                "company": emp1,
                "location": "Dhaka, Bangladesh",
                "type": "Full-time",
                "salary": f"৳{salary_min:,} - ৳{salary_max:,} / month",
                "deadline": "Rolling Applications",
                "description": f"Lead functional initiatives and operations at {emp1}. Requires competencies in {', '.join(req_skills[:3]) if req_skills else 'core domain practices'}.",
                "apply_url": teletalk_url if is_govt and teletalk_url else bdjobs_url
            },
            {
                "id": f"job-{cat_id}-02",
                "title": f"Specialist / Assistant Manager — {cat.get('name')}",
                "company": emp2,
                "location": "Dhaka / Division Headquarters",
                "type": "Full-time",
                "salary": f"৳{int(salary_min * 1.15):,} - ৳{int(salary_max * 1.2):,} / month",
                "deadline": "30 Days from Publication",
                "description": f"Strategic opportunity at {emp2} focusing on industry execution and compliance.",
                "apply_url": bdjobs_url
            }
        ]

        scored.append({
            "category_id": cat_id,
            "category_name": cat.get("name", ""),
            "sector": cat.get("sector", "Government & Public Sector" if is_govt else "Private Sector"),
            "is_government": is_govt,
            "match_percentage": final_score,
            "status": status,
            "matched_skills": all_matched,
            "missing_skills": missing_req + missing_pref,
            "salary_range": cat.get("avg_salary_bdt", {"min": 35000, "max": 120000}),
            "demand_level": cat.get("demand_level", "high"),
            "why_good_fit": f"Your background aligns well with {cat.get('name')}.",
            "learning_roadmap": [
                f"Acquire hands-on proficiency in {missing_req[0]['skill'] if missing_req else 'advanced workflows'}.",
                "Pursue recognized Bangladesh industry certifications."
            ],
            "market_outlook_bd": f"Consistent hiring demand across leading organizations in Bangladesh for {cat.get('name')}.",
            "application_links": {
                "bdjobs": bdjobs_url,
                "linkedin_bd": linkedin_url,
                "govt_portal": teletalk_url
            },
            "active_jobs": active_jobs
        })

    # Sort and rank top N (up to 20)
    scored.sort(key=lambda x: x["match_percentage"], reverse=True)
    top_matches = scored[:top_n]
    for idx, item in enumerate(top_matches):
        item["rank"] = idx + 1

    return top_matches


# Load full curated scholarships database
SCHOLARSHIPS_DATA_PATH = os.path.join(os.path.dirname(__file__), "scholarships_data.json")
curated_scholarships_db: List[Dict[str, Any]] = []
if os.path.exists(SCHOLARSHIPS_DATA_PATH):
    try:
        with open(SCHOLARSHIPS_DATA_PATH, "r", encoding="utf-8") as _f:
            curated_scholarships_db = json.load(_f)
    except Exception:
        curated_scholarships_db = []


def match_cv_to_scholarships(profile: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Matches CV profile to top international scholarships for Bangladeshi students."""
    curated_scholarships = [
        {
            "id": "sch-001",
            "name": "Chevening Scholarship (UK)",
            "country": "United Kingdom",
            "degree_level": "Masters",
            "funding_type": "Fully Funded",
            "application_deadline": "2026-11-05",
            "min_exp_years": 2,
            "min_gpa": 3.0,
            "benefits": ["100% Tuition Fees", "£1,400 Monthly Living Allowance", "Return Flights", "Visa Costs"],
            "why_matched": "UK Government flagship scholarship valuing leadership and professional accomplishments.",
            "application_url": "https://www.chevening.org/scholarships/"
        },
        {
            "id": "sch-003",
            "name": "Fulbright Foreign Student Program",
            "country": "United States",
            "degree_level": "Masters / PhD",
            "funding_type": "Fully Funded",
            "application_deadline": "2027-02-15",
            "min_exp_years": 2,
            "min_gpa": 3.2,
            "benefits": ["Full Tuition & Fees", "$2,200 Monthly Stipend", "Health Insurance", "International Travel"],
            "why_matched": "Prestige US graduate fellowship covering tuition, living expenses, and international flights.",
            "application_url": "https://foreign.fulbrightonline.org/"
        },
        {
            "id": "sch-002",
            "name": "DAAD EPOS Scholarship (Germany)",
            "country": "Germany",
            "degree_level": "Masters / PhD",
            "funding_type": "Fully Funded",
            "application_deadline": "2026-10-31",
            "min_exp_years": 2,
            "min_gpa": 3.0,
            "benefits": ["Zero Tuition", "€934 Monthly Allowance", "Flight Allowance", "German Language Training"],
            "why_matched": "Tuition-free STEM, economic, and engineering Master degrees across German public universities.",
            "application_url": "https://www.daad.de/en/study-and-research-in-germany/scholarships/"
        },
        {
            "id": "sch-008",
            "name": "Swedish Institute Scholarships (SISGP)",
            "country": "Sweden",
            "degree_level": "Masters",
            "funding_type": "Fully Funded",
            "application_deadline": "2027-02-15",
            "min_exp_years": 3,
            "min_gpa": 3.0,
            "benefits": ["Full Tuition Covered", "SEK 12,000/Month Stipend", "SEK 15,000 Travel Grant"],
            "why_matched": "Targets professionals with leadership and work history for sustainability leadership in Sweden.",
            "application_url": "https://si.se/en/apply/scholarships/"
        },
        {
            "id": "sch-005",
            "name": "Australia Awards Scholarship",
            "country": "Australia",
            "degree_level": "Masters",
            "funding_type": "Fully Funded",
            "application_deadline": "2027-04-30",
            "min_exp_years": 2,
            "min_gpa": 3.0,
            "benefits": ["Full Tuition", "AUD $35,000/Yr Living Allowance", "Establishment Grant AUD $5,000", "Return Airfare"],
            "why_matched": "DFAT Australia fully-funded scholarship for Bangladeshi emerging development leaders.",
            "application_url": "https://www.dfat.gov.au/people-to-people/australia-awards/"
        }
    ]

    # If full scholarship database is available, convert it
    items_to_match = []
    if curated_scholarships_db:
        for sch in curated_scholarships_db:
            deg = sch.get("degree_level", ["Masters"])
            deg_str = " / ".join(deg) if isinstance(deg, list) else str(deg)
            items_to_match.append({
                "id": sch.get("id"),
                "name": sch.get("name"),
                "country": sch.get("country"),
                "degree_level": deg_str,
                "funding_type": "Fully Funded" if sch.get("funding_type") == "full" else "Partially Funded",
                "application_deadline": sch.get("application_deadline", "2026-12-31"),
                "min_exp_years": sch.get("eligibility", {}).get("work_experience_years", 0),
                "min_gpa": sch.get("eligibility", {}).get("min_gpa", 3.0),
                "benefits": sch.get("benefits", [])[:4],
                "why_matched": sch.get("description", f"Curated fellowship for Bangladeshi students in {sch.get('country')}."),
                "application_url": sch.get("application_url", "https://scholarships.org")
            })
    else:
        items_to_match = curated_scholarships

    exp_years = profile.get("experience", {}).get("total_years") or 0
    matched = []
    for sch in items_to_match:
        score = 65
        if exp_years >= sch["min_exp_years"]:
            score += 20
        else:
            score += 5
        score = min(96, score)
        item = dict(sch)
        item["match_score"] = score
        matched.append(item)

    matched.sort(key=lambda x: x["match_score"], reverse=True)
    return matched


def generate_ai_analysis(profile: Dict[str, Any], top5: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Generates structured Gemini AI career assessment with model fallback."""
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key or not genai:
        return {"success": False, "error": "Gemini API key not configured"}

    client = genai.Client(api_key=api_key)
    candidate_models = [
        "gemini-3.6-flash",
        "gemini-3.5-flash-lite",
        "gemini-3.8-flash",
        "gemini-flash-latest"
    ]

    prompt = f"""You are CareerLens AI, technical recruiter and career strategist for the Bangladesh job market.
Analyze this candidate against their top 5 matched job categories:
Candidate CV Profile:
{json.dumps(profile, indent=2)}

Top 5 Categories:
{json.dumps(top5, indent=2)}

Return strict JSON:
{{
  "overall_summary": "2-3 sentences on candidate suitability for Bangladesh corporate/tech market",
  "category_insights": [
    {{
      "category": "Category Name",
      "why_good_fit": "Why candidate matches",
      "key_missing_areas": ["Key area 1", "Key area 2"],
      "learning_roadmap": ["Action 1", "Action 2"],
      "market_outlook_bd": "Demand in Bangladesh"
    }}
  ],
  "top_recommendations": ["Recommendation 1", "Recommendation 2"]
}}
"""

    config = types.GenerateContentConfig(temperature=0.2, response_mime_type="application/json")

    for model_name in candidate_models:
        try:
            resp = client.models.generate_content(model=model_name, contents=prompt, config=config)
            if resp.text:
                return {"success": True, "data": json.loads(resp.text)}
        except Exception:
            continue

    return {"success": False, "error": "AI models temporarily unavailable"}


def analyze_cv_complete(pdf_path_or_bytes) -> Dict[str, Any]:
    """Main pipeline combining all steps."""
    extracted = extract_text_from_pdf(pdf_path_or_bytes)
    if not extracted.get("success"):
        return {"error": extracted.get("error", "Failed to parse PDF")}

    cleaned = clean_cv_text(extracted["text"])
    skills = extract_skills(cleaned["cleaned_text"])
    education = extract_education(cleaned["cleaned_text"])
    experience = extract_experience(cleaned["cleaned_text"])

    raw_lines = [l.strip() for l in cleaned["cleaned_text"].split("\n") if l.strip()]
    candidate_name = "Candidate"
    for line in raw_lines[:4]:
        if not any(h in line.lower() for h in ["cv", "resume", "curriculum vitae", "page"]):
            candidate_name = line
            break

    profile = {
        "name": candidate_name,
        "email": cleaned["emails"][0] if cleaned.get("emails") else None,
        "phone": cleaned["phones"][0] if cleaned.get("phones") else None,
        "education": education,
        "experience": experience,
        "skills": skills,
        "total_skills_found": len(skills)
    }

    top_categories = match_cv_to_categories(profile, job_categories, top_n=20)
    matched_scholarships = match_cv_to_scholarships(profile)

    ai_res = generate_ai_analysis(profile, top_categories[:5])
    ai_data = ai_res.get("data", {}) if ai_res.get("success") else {}

    # Merge AI insights if available
    insights_map = {c.get("category", "").lower(): c for c in ai_data.get("category_insights", [])}
    for match in top_categories:
        c_name = match["category_name"].lower()
        if c_name in insights_map:
            info = insights_map[c_name]
            match["why_good_fit"] = info.get("why_good_fit", match["why_good_fit"])
            match["learning_roadmap"] = info.get("learning_roadmap", match["learning_roadmap"])
            match["market_outlook_bd"] = info.get("market_outlook_bd", match["market_outlook_bd"])

    return {
        "cv_summary": {
            "name": profile["name"],
            "email": profile["email"],
            "phone": profile["phone"],
            "education": education.get("highest_level"),
            "universities": education.get("universities", []),
            "experience_years": experience.get("total_years"),
            "total_skills_found": len(skills),
            "extracted_skills": [s["skill"] for s in skills]
        },
        "overall_cv_score": top_categories[0]["match_percentage"] if top_categories else 80,
        "overall_summary": ai_data.get("overall_summary", "Candidate demonstrates relevant capabilities for Bangladesh industry opportunities."),
        "top_recommendations": ai_data.get("top_recommendations", [
            "Tailor project accomplishments to highlight quantifiable business impact.",
            "Complete recognized professional certifications to boost hiring readiness.",
            "Explore matching government civil service cadres and fully-funded higher study scholarships."
        ]),
        "top_categories": top_categories,
        "matched_scholarships": matched_scholarships
    }


def generate_chat_response(message: str, history: List[Dict[str, str]] = None, context: Dict[str, Any] = None) -> str:
    """
    Answers user career, CV, job, and scholarship questions using Gemini AI or context-based fallback.
    """
    api_key = os.environ.get("GEMINI_API_KEY")
    cv_info = ""
    has_cv = bool(context and context.get("cv_summary") and context["cv_summary"].get("extracted_skills"))
    if has_cv:
        cv_summary = context.get("cv_summary", {})
        cv_info = f"""
Candidate Name: {cv_summary.get('name', 'Candidate')}
Education: {cv_summary.get('education', 'N/A')}
Extracted Skills: {', '.join(cv_summary.get('extracted_skills', []))}
Overall CV Score: {context.get('overall_cv_score', 'N/A')}%
Top Matched Job Sectors: {', '.join([c.get('category_name', '') for c in context.get('top_categories', [])[:5]])}
"""
    else:
        cv_info = "\nNote: The user has NOT uploaded a CV yet. Do NOT assume or invent CV details. Give helpful general Bangladesh career, job, and scholarship guidance."

    if api_key and genai:
        try:
            client = genai.Client(api_key=api_key)
            system_instruction = f"""You are the CareerLens AI Assistant, a friendly and expert career advisor for the Bangladesh job market and international study opportunities.
Help the user with CV optimization, interview preparation, government jobs (BCS, Bangladesh Bank, Combined 10 Banks), private corporate jobs, and study abroad scholarships (Chevening, DAAD, Fulbright).
Keep responses clear, actionable, polite, and encouraging with bullet points.
{cv_info}"""
            config = types.GenerateContentConfig(
                temperature=0.7,
                system_instruction=system_instruction
            )
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=message,
                config=config
            )
            if response.text:
                return response.text
        except Exception:
            pass

    # Intelligent local fallback engine
    msg_lower = message.lower()
    
    # 1. Government Jobs
    if any(k in msg_lower for k in ["govt", "government", "bcs", "bangladesh bank", "sorkari", "সরকারি"]):
        return """🏛️ **Government Career Options in Bangladesh:**
1. **47th BCS (Administration / Police / Foreign / Education Cadre):** Open to all graduates. Emphasize Bengali/English composition, Bangladesh affairs, and general science.
2. **Bangladesh Bank Assistant Director (AD):** Prestigious central bank role (9th Grade). High demand for candidates with analytical, economic, finance, and CS backgrounds.
3. **Combined 10 State-Owned Commercial Banks (Senior Officer):** Regular recruitment by Bankers Selection Committee (BSCC) for Sonali, Janata, Agrani, and Rupali banks.
4. **Government ICT Division / DoICT & Public Universities:** Assistant Programmer, Assistant Engineer (PWD/PGCB/LGED), and Lecturer positions via Teletalk.

💡 *Tip:* Visit the **Job Search** page and select **"Government Jobs (9th Grade)"** in the sector dropdown for circulars!"""

    # 2. Scholarships
    if any(k in msg_lower for k in ["scholarship", "study abroad", "higher study", "ielts", "gre", "masters", "phd"]):
        return """🎓 **Top Study Abroad Scholarships for Bangladeshi Students:**
- **Chevening Scholarship (UK):** 100% fully-funded Master's in the UK (covers full tuition, £1,400/month stipend, return flights). Requires 2+ years work experience.
- **DAAD EPOS (Germany):** Tuition-free Master's and PhD at top German universities with €934/month living stipend.
- **Fulbright Foreign Student Program (USA):** Full tuition, monthly living allowance ($2,200/mo), and airfare for graduate study in America.
- **Australia Awards (Australia):** Fully covers tuition, health cover (OSHC), and AUD $35,000/year living allowance.
- **MEXT (Japan):** Full tuition exemption + ¥144,000/month stipend.

👉 *Visit the **Scholarships** tab in the navigation bar to filter by destination country and degree level!*"""

    # 3. CV / Resume Improvement & ATS Score
    if any(k in msg_lower for k in ["improve", "cv", "resume", "ats", "score", "format"]):
        return """📄 **How to Boost Your Resume & ATS Readiness Score:**
1. **Quantify Achievements:** Replace generic tasks with metrics (e.g., *"Optimized API latency by 35%"*, *"Taught 120+ undergraduate students"*, or *"Reduced garment production defects by 18%"*).
2. **Align Keywords with Job Descriptions:** Ensure relevant domain keywords appear naturally in your Skills and Experience sections.
3. **Standard Section Headers:** Use clear headings like *Summary, Experience, Education, Technical Competencies, Projects*.
4. **Clean Single-Column Formatting:** Avoid complex tables, multi-column text boxes, or graphics that confuse ATS parsers.
5. **Certifications Matter:** Add recognized credentials (e.g. JAIBB for banking, AWS/Azure for tech, IEB for engineering, B.Ed for teaching)."""

    # 4. Salary Inquiries
    if any(k in msg_lower for k in ["salary", "pay", "bdt", "income", "compensation", "টাকা", "বেতন"]):
        return """💰 **Current Salary Ranges in the Bangladesh Job Market:**
- **Software Engineering / Tech:**
  - Entry Level: ৳30,000 – ৳60,000 / month
  - Mid Level (2-4 yrs): ৳70,000 – ৳130,000 / month
  - Senior / Lead (5+ yrs): ৳140,000 – ৳250,000+ / month
- **Government (9th Grade National Pay Scale):**
  - Starting basic ৳22,000 + House rent (40-60%) + Medical + Allowances = Total gross ৳38,000 – ৳55,000 / month + pension/gratuity.
- **University Lecturer / Academia:**
  - Private Universities (NSU, BRACU, IUB, UIU): ৳55,000 – ৳110,000 / month
- **Commercial Banking (MTO / PO):**
  - Private Commercial Banks: ৳45,000 – ৳80,000 / month (Probation) → ৳80,000 – ৳120,000 upon confirmation."""

    # 5. Interview Questions
    if any(k in msg_lower for k in ["interview", "question", "viva", "prepare"]):
        return """❓ **Top 5 Common Interview Questions in Bangladesh:**
1. *"Walk us through your final year thesis, project, or most impactful accomplishment."*
2. *"How do you stay updated with current trends and regulations in your field?"*
3. *"Describe a situation where a team member or stakeholder disagreed with you. How did you handle it?"*
4. *"What specific value can you bring to our organization in the first 90 days?"*
5. *"Why are you interested in this specific role and organization in Bangladesh?"*

💡 *Tip:* Use the **STAR method** (Situation, Task, Action, Result) to structure your answers."""

    # Default general response
    return """Hello! I'm your **CareerLens AI Career Navigator**. 🎯

I can answer questions regarding:
- 📄 **CV Analysis & ATS Tips:** Upload your CV to unlock personalized sector rankings and skill gap roadmaps.
- 💼 **Bangladesh Job Vacancies:** Private tech, academia, engineering, RMG, banking, and government jobs (BCS, Bangladesh Bank, Teletalk).
- 🎓 **Study Abroad Scholarships:** Fully-funded Master's & PhD opportunities (Chevening, DAAD, Fulbright, MEXT).
- ❓ **Interview Preparation & Salary Benchmarks:** Realistic compensation data across Bangladesh.

How can I help advance your career today?"""


_LIVE_JOBS_CACHE: Dict[str, Any] = {}


def fetch_live_jobs_feed(search: str = "", limit: int = 15) -> List[Dict[str, Any]]:
    """
    Fetches live remote job listings from Remotive's public API with an in-memory cache
    so CareerLens AI provides fresh external job offers alongside the curated BD dataset.
    """
    cache_key = f"{search.strip().lower()}:{limit}"
    now = time.time()
    cached = _LIVE_JOBS_CACHE.get(cache_key)
    if cached and (now - cached["ts"] < 600):
        return cached["jobs"]

    try:
        q = urllib.parse.quote(search.strip()) if search.strip() else ""
        api_url = f"https://remotive.com/api/remote-jobs?limit={min(max(limit, 5), 25)}"
        if q:
            api_url += f"&search={q}"

        req = urllib.request.Request(
            api_url,
            headers={"User-Agent": "CareerLens-AI-JobAggregator/1.0"}
        )
        with urllib.request.urlopen(req, timeout=6) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            raw_jobs = payload.get("jobs", [])

        formatted: List[Dict[str, Any]] = []
        for item in raw_jobs[:limit]:
            tags = item.get("tags") or []
            desc_plain = re.sub(r"<[^>]+>", " ", item.get("description") or "")
            desc_plain = re.sub(r"\s+", " ", desc_plain).strip()[:280]
            pub_date = (item.get("publication_date") or "")[:10]

            formatted.append({
                "id": f"live-remotive-{item.get('id')}",
                "title": item.get("title", "Remote Role"),
                "company_name": item.get("company_name", "Global Employer"),
                "department": item.get("category", "Remote Global"),
                "profession": (item.get("category") or "developer").lower(),
                "job_type": "full-time" if "full" in (item.get("job_type") or "").lower() else "contract",
                "location_type": "remote",
                "location": item.get("candidate_required_location") or "Worldwide (Remote from Bangladesh)",
                "country": "Remote Worldwide",
                "salary_min": 0,
                "salary_max": 0,
                "salary_label": item.get("salary") or "Competitive Global Pay",
                "salary_currency": "USD",
                "experience_level": "mid",
                "description": desc_plain,
                "required_skills": tags[:6] if tags else ["Remote Collaboration"],
                "preferred_skills": [],
                "application_deadline": "Open Now",
                "apply_url": item.get("url"),
                "status": "active",
                "source": "Live Portal Feed (Remotive)",
                "posted_at": pub_date or "2026-11-30",
                "is_government": False,
                "sector": "remote",
                "is_live_external": True,
            })

        _LIVE_JOBS_CACHE[cache_key] = {"ts": now, "jobs": formatted}
        return formatted
    except Exception:
        return cached["jobs"] if cached else []

