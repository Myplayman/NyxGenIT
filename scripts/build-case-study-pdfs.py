"""
Builds the redesigned, anonymized case study PDFs from the case study data (no original PDF is read).

  python scripts/build-case-study-pdfs.py

1. node scripts/case-studies/render.mjs renders one HTML page set per study (website public data +
   server report data).
2. Headless Chromium prints each to a tagged US Letter PDF with embedded fonts.
3. PyMuPDF replaces every metadata field (no Chromium producer, no dates beyond the build), drops XMP.
4. Writes artifacts/api-server/private/case-studies/nyxgen-<slug>-case-study.pdf (served only through the
   gated /api/case-studies/:slug/pdf) and artifacts/nyxgenit-website/src/lib/caseStudyFiles.json
   (file name, page count, size: public).
5. Fails if any PDF contains a word from case-studies-source/forbidden.txt (client names and places, gitignored).

Needs: pip install playwright pymupdf && python -m playwright install chromium
"""
import json, os, subprocess, sys, tempfile
import pymupdf
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "artifacts", "api-server", "private", "case-studies")
MANIFEST = os.path.join(ROOT, "artifacts", "nyxgenit-website", "src", "lib", "caseStudyFiles.json")
FORBIDDEN = os.path.join(ROOT, "case-studies-source", "forbidden.txt")

work = tempfile.mkdtemp(prefix="nyx-cs-")
subprocess.run(["node", os.path.join(ROOT, "scripts", "case-studies", "render.mjs"), work], check=True)
index = json.load(open(os.path.join(work, "index.json"), encoding="utf-8"))
os.makedirs(OUT, exist_ok=True)
forbidden = []
if os.path.exists(FORBIDDEN):
    forbidden = [w.strip().lower() for w in open(FORBIDDEN, encoding="utf-8") if w.strip() and not w.startswith("#")]

manifest = {}
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    for item in index:
        page.goto("file:///" + item["html"].replace("\\", "/"))
        page.evaluate("document.fonts.ready")
        raw = os.path.join(work, item["slug"] + ".pdf")
        page.pdf(path=raw, width="8.5in", height="11in", print_background=True, prefer_css_page_size=True, tagged=True, outline=True)
        name = f"nyxgen-{item['slug']}-case-study.pdf"
        doc = pymupdf.open(raw)
        doc.set_metadata({
            "title": item["title"], "author": "Nyxgen IT", "subject": item["subject"],
            "keywords": "Google Ads, PPC, case study, Nyxgen IT", "creator": "Nyxgen IT", "producer": "Nyxgen IT",
            "creationDate": "", "modDate": "", "trapped": "",
        })
        doc.del_xml_metadata()
        dest = os.path.join(OUT, name)
        doc.save(dest, garbage=4, deflate=True, clean=True)
        doc.close()
        check = pymupdf.open(dest)
        text = " ".join(pg.get_text() for pg in check).lower() + json.dumps(check.metadata).lower()
        pages = check.page_count
        embedded = check.embfile_count()
        check.close()
        hits = [w for w in forbidden if w in text]
        if hits or embedded:
            sys.exit(f"{name}: confidential text found {hits} or {embedded} embedded files")
        manifest[item["slug"]] = {"file": name, "pages": pages, "bytes": os.path.getsize(dest)}
        print(f"{name}: {pages} pages, {os.path.getsize(dest) // 1000} KB")
    browser.close()

json.dump(manifest, open(MANIFEST, "w", encoding="utf-8"), indent=2)
open(MANIFEST, "a", encoding="utf-8").write("\n")
print("Checked against", len(forbidden), "confidential terms")
