"""
Regenerates artifacts/api-server/src/lib/seoContent.ts from the rendered website.

Each page's <SeoHead> (title + description) is the single source of truth; this
script reads them from the live page, plus the full text of <main> as plain HTML and
the page's schema, so the server can send crawlers the same information.

Run after changing page copy or metadata:
  1. pnpm --filter @workspace/nyxgenit-website run build
  2. cd artifacts/nyxgenit-website && npx vite preview --port 4173   (leave running)
  3. pip install playwright && python -m playwright install chromium
  4. python scripts/generate-seo-content.py
"""
import asyncio, json, os, re, sys
from playwright.async_api import async_playwright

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

# <main> as plain HTML: headings, paragraphs, lists, tables and links, without styling, pictures or controls.
EXTRACT = r"""()=>{
  const KEEP=new Set(['H1','H2','H3','H4','H5','H6','P','UL','OL','LI','DL','DT','DD','TABLE','THEAD','TBODY','TR','TH','TD','BLOCKQUOTE','A']);
  const SKIP=new Set(['SCRIPT','STYLE','SVG','IMG','PICTURE','VIDEO','AUDIO','IFRAME','NOSCRIPT','FORM','INPUT','SELECT','TEXTAREA','CANVAS']);
  const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const tidy=t=>t.replace(/\s+/g,' ').trim();
  const BLOCK=/<(h[1-6]|p|ul|ol|li|dl|dt|dd|table|thead|tbody|tr|th|td|blockquote)>/;
  // `flat`: inside a heading or paragraph, where only text and links are allowed.
  const walk=(el,flat)=>{
    let out='', run='';
    const flush=()=>{ const t=tidy(run); run=''; if(t) out+=flat||!out&&!hasBlock?t+' ':`<p>${t}</p>`; };
    const parts=[];
    for(const n of el.childNodes){
      if(n.nodeType===3){ parts.push([esc(n.data),false]); continue; }
      if(n.nodeType!==1) continue;
      const tag=n.tagName.toUpperCase();
      if(SKIP.has(tag)||n.getAttribute('aria-hidden')==='true') continue;
      const cs=getComputedStyle(n);
      if(cs.display==='none') continue;
      // Controls ("Next", "Download PDF") say nothing about the business; FAQ questions sit in buttons inside headings.
      if(tag==='BUTTON'&&!flat) continue;
      // Decorative numbering: "01".
      if(/^0\d$/.test(tidy(n.textContent))&&!n.children.length) continue;
      const keep=KEEP.has(tag)&&(!flat||tag==='A');
      const inner=walk(n,flat||/^(H[1-6]|P)$/.test(tag)).trim();
      if(!inner) continue;
      if(!keep){ const inl=cs.display.startsWith('inline')&&cs.display!=='inline-grid'; parts.push([BLOCK.test(inner)?inner:inl?inner:` ${inner} `,BLOCK.test(inner)]);
        if(!inl&&!flat&&!BLOCK.test(inner)) parts[parts.length-1]=[`<p>${inner}</p>`,true]; continue; }
      if(tag==='A'){
        const h=n.getAttribute('href')||'';
        const a=/^(\/|https?:|mailto:|tel:)/.test(h)?`<a href="${esc(h)}">${inner}</a>`:inner;
        parts.push([a,BLOCK.test(inner)]); continue;
      }
      const t=tag.toLowerCase(); parts.push([`<${t}>${inner}</${t}>`,true]);
    }
    const hasBlock=parts.some(p=>p[1]);
    for(const [t,b] of parts){ if(b){ flush(); out+=t; } else run+=t; }
    flush();
    return out;
  };
  const main=document.querySelector('main')||document.body;
  const own=new Set(['ProfessionalService','WebSite']); // already in index.html (vite.config.ts)
  const jsonLd=[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)).filter(o=>!own.has(o['@type']));
  return {title:document.title.trim(), description:document.querySelector('meta[name=description]')?.content||'', html:walk(main,false).trim(), jsonLd};
}"""

MUTE = """
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { this.volume = 0; return play.call(this); };
"""
# What the blog page shows with no posts. The server puts the current posts in its place (seoMeta.ts).
NO_POSTS = "<p>First issue coming soon, subscribe below to be notified.</p>"


async def local_only(route):
    """Only the local site, without media: no analytics hits from this script, and no sound."""
    url = route.request.url
    if "/api/blog" in url:
        await route.fulfill(json={"blogPosts": []})
    elif url.startswith((BASE, "data:", "blob:")) and route.request.resource_type not in ("image", "media"):
        await route.continue_()
    else:
        await route.abort()


async def collect():
    data, queue = {}, list(dict.fromkeys(ROUTES))
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--mute-audio"])
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        await ctx.add_init_script(MUTE)
        await ctx.route("**/*", local_only)

        async def worker():
            pg = await ctx.new_page()
            while queue:
                r = queue.pop(0)
                await pg.goto(BASE + r + "?perf=lite", wait_until="networkidle")
                await pg.wait_for_selector("main h1")
                await pg.wait_for_timeout(1200 if r.count("/") < 2 and "-in-" not in r and "agency-" not in r else 300)
                data[r] = await pg.evaluate(EXTRACT)
                if "<h1>" not in data[r]["html"]:
                    sys.exit(f"No H1 rendered on {r}, is the preview server running?")

        await asyncio.gather(*(worker() for _ in range(6)))
        await b.close()
    return {r: data[r] for r in dict.fromkeys(ROUTES)}


def main():
    data = asyncio.run(collect())
    if NO_POSTS not in data["/blog"]["html"]:
        sys.exit("The blog page's empty message changed: update NO_POSTS here")
    data["/blog"]["html"] = data["/blog"]["html"].replace(NO_POSTS, "<!--posts-->")
    j = lambda x: json.dumps(x, ensure_ascii=False)
    out = ["/**", " * Per-route SEO metadata, page text and schema.", " *",
           " * Injected into <div id=\"root\"> by the server so crawlers that don't run",
           " * JavaScript still get the whole page: FAQ answers, prices, results and schema.",
           " * React replaces it on load, so visitors never see it.", " *",
           " * GENERATED by scripts/generate-seo-content.py — do not edit by hand.", " */",
           "export type RouteContent = {", "  title: string;", "  description: string;",
           "  /** The page's <main>, already escaped. */", "  html: string;", "  /** JSON text of each schema block. */", "  jsonLd: string[];", "};", "",
           f"export const NAV_LINKS: [string, string][] = {j(NAV)};", "",
           "export const ROUTE_CONTENT: Record<string, RouteContent> = {"]
    for r, d in data.items():
        d["jsonLd"] = [j(o) for o in d["jsonLd"]]
        out.append(f"  {j(r)}: {{")
        for k in ("title", "description", "html", "jsonLd"):
            out.append(f"    {k}: {j(d[k])},")
        out.append("  },")
    out.append("};")
    open(OUT, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"Wrote {OUT} ({len(data)} routes)")


if __name__ == "__main__":
    main()
