import urllib.request
import json
import time

NETLIFY_URL = "https://future-careerlens-ai.netlify.app"
RENDER_URL = "https://careerlens-backend-gy5k.onrender.com"

def check_url(name, url, method="GET", data=None, headers=None):
    if headers is None:
        headers = {"User-Agent": "CareerLens-Verification/1.0"}
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    start = time.time()
    try:
        with urllib.request.urlopen(req, timeout=15) as res:
            elapsed = time.time() - start
            body = res.read().decode("utf-8", errors="ignore")
            status = res.status
            print(f"[SUCCESS] {name} -> {status} OK in {elapsed:.2f}s")
            return status, body
    except Exception as e:
        elapsed = time.time() - start
        print(f"[FAIL] {name} -> {e} in {elapsed:.2f}s")
        return None, str(e)

print("=== 1. Checking Frontend (Netlify) ===")
st_fe, body_fe = check_url("Netlify Frontend", NETLIFY_URL)
if st_fe == 200:
    print(f"  - Title found: {'CareerLens AI' in body_fe}")
    print(f"  - Favicon SVG referenced: {'favicon.svg' in body_fe}")
    print(f"  - Root div found: {'<div id=\"root\">' in body_fe}")

print("\n=== 2. Checking Backend Health (Render) ===")
st_h, body_h = check_url("Render Health", f"{RENDER_URL}/api/health")
if st_h == 200:
    try:
        h_json = json.loads(body_h)
        print(f"  - Status: {h_json.get('status')}")
        print(f"  - DB: {h_json.get('database')}")
        print(f"  - Model: {h_json.get('model')}")
        print(f"  - Categories Loaded: {h_json.get('categories_loaded')}")
        print(f"  - Uptime seconds: {h_json.get('uptime_seconds')}")
    except Exception as e:
        print(f"  - Failed to parse health JSON: {e}")

print("\n=== 3. Checking Categories API ===")
st_cat, body_cat = check_url("Categories", f"{RENDER_URL}/api/categories")
if st_cat == 200:
    try:
        cats = json.loads(body_cat)
        print(f"  - Total categories: {len(cats)}")
        if cats:
            print(f"  - First category: {cats[0].get('title')} ({cats[0].get('cluster')})")
    except Exception as e:
        print(f"  - Failed to parse categories: {e}")

print("\n=== 4. Checking Scholarships API ===")
st_sc, body_sc = check_url("Scholarships", f"{RENDER_URL}/api/scholarships")
if st_sc == 200:
    try:
        scs = json.loads(body_sc)
        print(f"  - Total scholarships: {len(scs)}")
        if scs:
            print(f"  - First scholarship: {scs[0].get('title')} ({scs[0].get('country')})")
    except Exception as e:
        print(f"  - Failed to parse scholarships: {e}")

print("\n=== 5. Checking Chatbot API ===")
chat_payload = json.dumps({"message": "Hello, what jobs are in demand in Bangladesh?", "context": {}}).encode("utf-8")
st_chat, body_chat = check_url("Chatbot API", f"{RENDER_URL}/api/chat", method="POST", data=chat_payload, headers={"Content-Type": "application/json", "User-Agent": "CareerLens-Verification/1.0"})
if st_chat == 200:
    try:
        chat_resp = json.loads(body_chat)
        print(f"  - Chatbot reply length: {len(chat_resp.get('reply', ''))} chars")
        print(f"  - Reply preview: {chat_resp.get('reply', '')[:100]}...")
    except Exception as e:
        print(f"  - Failed to parse chat response: {e}")

print("\n=== Verification Completed ===")
