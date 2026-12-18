"""
Regenerates artifacts/api-server/src/lib/seoContent.ts from the rendered website.

Each page's <SeoHead> (title + description) is the single source of truth; this
script reads them from the live page, plus its H1, summary, section headings and
internal links, so the server can send crawlers the same information.

Run after changing page copy or metadata:
  1. pnpm --filter @workspace/nyxgenit-website run build
  2. cd artifacts/nyxgenit-website && npx vite preview --port 4173   (leave running)
  3. pip install playwright && python -m playwright install chromium
  4. python scripts/generate-seo-content.py
"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get("SITE", "http://127.0.0.1:4173")
OUT = os.path.join(os.path.dirname(__file__), "..", "artifacts", "api-server", "src", "lib", "seoContent.ts")
ROUTES = ["/", "/services", "/digital-marketing", "/web-software", "/hubspot-crm", "/ai-integration",
          "/lead-closing", "/customer-support", "/about", "/tech-stack", "/blog", "/contact", "/seo-audit",
          "/privacy-policy", "/terms-of-service", "/refund-policy", "/cookie-policy", "/industries"]

# Every catalogue page (src/lib/catalog.ts): services under /services/<slug>,
# industries under /industries/<slug>.
CATALOG = os.path.join(os.path.dirname(__file__), "..", "artifacts", "nyxgenit-website", "src", "lib", "catalog.ts")
_src = open(CATALOG, encoding="utf-8").read()
_split = _src.index("export const INDUSTRIES")
ROUTES += ["/services/" + m for m in re.findall(r's\("([a-z0-9-]+)"', _src[:_split])]
ROUTES += ["/industries/" + m for m in re.findall(r's\("([a-z0-9-]+)"', _src[_split:])]
# Case studies (src/lib/work.ts): /work and /work/<slug>.
WORK = os.path.join(os.path.dirname(__file__), "..", "artifacts", "nyxgenit-website", "src", "lib", "work.ts")
ROUTES += ["/case-studies/" + m for m in re.findall(r'slug: "([a-z0-9-]+)"', open(WORK, encoding="utf-8").read())]
# Gated case studies (src/lib/caseStudies.ts): only the public preview is crawled.
CS = os.path.join(os.path.dirname(__file__), "..", "artifacts", "nyxgenit-website", "src", "lib", "caseStudies.ts")
ROUTES += ["/case-studies"] + ["/case-studies/" + m for m in re.findall(r'^    slug: "([a-z0-9-]+)"', open(CS, encoding="utf-8").read(), re.M)]
# Markets (src/components/home/Markets.tsx): /markets/<slug>, India first, then the tuple list.
MARKETS = os.path.join(os.path.dirname(__file__), "..", "artifacts", "nyxgenit-website", "src", "components", "home", "Markets.tsx")
_m = open(MARKETS, encoding="utf-8").read()
ROUTES += ["/markets/" + m for m in re.findall(r'slug: "([a-z0-9-]+)"', _m) + re.findall(r'^\s*\["([a-z0-9-]+)", "[A-Z]', _m, re.M)]
# Location pages (src/lib/locations.ts): /<service>-in-<place>, the footer's "Locations we serve".
LOC = open(os.path.join(os.path.dirname(__file__), "..", "artifacts", "nyxgenit-website", "src", "lib", "locations.ts"), encoding="utf-8").read()
_kebab = lambda t: re.sub(r"\s+", "-", t.lower())
# Comments are stripped first: a quoted phrase in one (e.g. "What we do") is not a place.
_places = re.findall(r'"([A-Z][A-Za-z ]+)"', re.sub(r"/\*.*?\*/|//[^\n]*", "", LOC[LOC.index("TARGET_LOCATIONS"):LOC.index("LOCATION_SERVICES")], flags=re.S))
_labels = re.findall(r'label: "([^"]+)"', LOC[LOC.index("LOCATION_SERVICES"):LOC.index("US_LOCATIONS")])
ROUTES += ["/" + _kebab(l) + "-in-" + _kebab(p) for p in _places for l in _labels]
# US pages: /digital-marketing-agency-<state> and -<city>-<state>, plus /seo-outsourcing-company-in-<state>.
for _state, _cities in re.findall(r'\["([A-Za-z ]+)", \[([^\]]*)\]\]', LOC):
    for _p in [_state] + [c + " " + _state for c in re.findall(r'"([^"]+)"', _cities)]:
        ROUTES.append("/digital-marketing-agency-" + _kebab(_p))
    ROUTES.append("/seo-outsourcing-company-in-" + _kebab(_state))
NAV = [["/", "Home"], ["/services", "Services"], ["/digital-marketing", "Digital marketing"],
       ["/web-software", "Web & software development"], ["/hubspot-crm", "HubSpot, Salesforce & Marketo"],
       ["/ai-integration", "AI integration"], ["/lead-closing", "Lead closing"], ["/customer-support", "Customer support"],
       ["/industries", "Industries"], ["/about", "About"], ["/tech-stack", "Tech stack"], ["/blog", "Blog"], ["/seo-audit", "Free SEO audit"],
       ["/contact", "Contact"]]

EXTRACT = """()=>{
  const clean=t=>(t||'').replace(/\\s+/g,' ').trim();
  const main=document.querySelector('main')||document.body;
  const title=clean(document.title).replace(/\\s+—\\s+Nyxgen IT$/,'');
  const description=document.querySelector('meta[name=description]')?.content||'';
  const h1=clean(document.querySelector('h1')?.innerText);
  const lede=[...main.querySelectorAll('p')].map(p=>clean(p.innerText)).find(t=>t.length>60)||'';
  const sections=[...main.querySelectorAll('h2')].map(h=>{
    const sec=h.closest('section')||h.parentElement;
    const items=[...(sec?sec.querySelectorAll('h3'):[])].map(x=>clean(x.innerText))
      .filter(t=>t&&!/^\\d+$/.test(t)&&t!=='Drop us a line').slice(0,10);
    return {h:clean(h.innerText), items};
  }).filter(s=>s.h);
  const seen=new Set();
  const links=[...main.querySelectorAll('a[href^="/"]')].map(a=>[a.getAttribute('href'),clean(a.innerText)])
    .filter(([h,t])=>t&&t.length<70&&!seen.has(h)&&seen.add(h)).slice(0,20);
  return {title,description,h1,lede,sections,links};
}"""

def main():
    data = {}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None)
        pg = b.new_page(viewport={"width": 1440, "height": 900})
        for r in ROUTES:
            pg.goto(BASE + r + "?perf=lite", wait_until="networkidle")
            pg.wait_for_timeout(1200 if r.count("/") < 2 else 500)
            data[r] = pg.evaluate(EXTRACT)
            if not data[r]["h1"]:
                sys.exit(f"No H1 rendered on {r} — is the preview server running?")
        b.close()
    j = lambda x: json.dumps(x, ensure_ascii=False)
    out = ["/**", " * Per-route SEO metadata and a plain-HTML outline of each page.", " *",
           " * Injected into <div id=\"root\"> by the server so crawlers that don't run",
           " * JavaScript still see each page's heading, summary, sections and links.",
           " * React replaces it on load, so visitors never see it.", " *",
           " * GENERATED by scripts/generate-seo-content.py — do not edit by hand.", " */",
           "export type RouteContent = {", "  title: string;", "  description: string;", "  h1: string;",
           "  lede: string;", "  sections: { h: string; items: string[] }[];", "  links: [string, string][];", "};", "",
           f"export const NAV_LINKS: [string, string][] = {j(NAV)};", "",
           "export const ROUTE_CONTENT: Record<string, RouteContent> = {"]
    for r, d in data.items():
        out.append(f"  {j(r)}: {{")
        for k in ("title", "description", "h1", "lede", "sections", "links"):
            out.append(f"    {k}: {j(d[k])},")
        out.append("  },")
    out.append("};")
    open(OUT, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"Wrote {OUT} ({len(data)} routes)")

if __name__ == "__main__":
    main()
