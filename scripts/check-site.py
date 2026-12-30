"""
Cross-browser, cross-device check of the built NyxGen site, run before every push.

Runs Chromium, Firefox and WebKit (Safari's engine) on a phone, a tablet, a
budget laptop and a Mac-sized desktop, and on each page: page errors, failed
requests, sideways overflow, heading and WhatsApp button visible, layout shift,
scroll smoothness (home page), and the SEO audit popup opening, closing and
coming back fresh (on phones the button opens the audit page instead). A screenshot of every first screen goes to the output folder.

Needs: pip install playwright && python -m playwright install chromium firefox webkit
and the production server running (see the addi skill):
  NODE_ENV=production PORT=5055 node artifacts/api-server/dist/index.mjs

Usage:
  python scripts/check-site.py [base_url] [--out DIR] [--quick]
--quick checks only the home page. Exit code 1 when anything FAILs.
A page that crashes is tried once more: that is usually this computer running out of memory, not the site.
"""

import asyncio
import ctypes
import json
import os
import sys

from playwright.async_api import async_playwright

BASE = next((a for a in sys.argv[1:] if a.startswith("http")), "http://127.0.0.1:5055").rstrip("/")
OUT = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else os.path.join(os.getcwd(), "check-out")
QUICK = "--quick" in sys.argv
LIMIT = 120 if QUICK else 360  # seconds for one device: a crashed page can leave a call waiting forever
PAGES = ["/"] if QUICK else ["/", "/contact", "/seo-audit", "/markets/india", "/work"]

MAC_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15"
IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
ANDROID_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36"

# name, viewport, pixel ratio, touch phone/tablet, CPU threads, GB memory, CPU slowdown (Chromium only), platform
DEVICES = [
    ("phone", (390, 844), 3, True, 6, 4, 4, None),
    ("tablet", (820, 1180), 2, True, 8, 4, 1, None),
    ("budget-laptop", (1366, 768), 1, False, 4, 4, 4, None),
    ("mac", (1440, 900), 2, False, 8, 8, 1, "MacIntel"),
]
BROWSERS = ["chromium", "firefox", "webkit"]
IGNORE_REQ = ("googletagmanager", "google-analytics", "doubleclick", "calendly", "clarity.ms", "facebook", "_fbp")  # _fbp: Meta cannot set its cookie on a bare IP address

# The first line is Google's own off switch, so test visits never reach the real GA4 numbers.
OBSERVE = """
window['ga-disable-G-9SZBRXL9R0'] = window['ga-disable-G-6SDKB2CSSN'] = true;
window.__cls = 0; window.__lcp = 0;
try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({type: 'layout-shift', buffered: true}); } catch (e) {}
try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({type: 'largest-contentful-paint', buffered: true}); } catch (e) {}
"""

SCROLL = """async () => {
  const f = []; let last = performance.now(), run = true;
  const tick = t => { f.push(t - last); last = t; if (run) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  const H = Math.min(document.documentElement.scrollHeight, 30000);
  for (let y = 0; y < H; y += 160) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 32)); }
  await new Promise(r => setTimeout(r, 400)); run = false;
  const ff = f.slice(2), s = ff.reduce((a, b) => a + b, 0) / 1000, so = [...ff].sort((a, b) => a - b);
  window.scrollTo(0, 0);
  return { fps: Math.round(ff.length / s), p95: Math.round(so[Math.floor(so.length * 0.95)] || 0), long: ff.filter(x => x > 100).length };
}"""

PAGE_INFO = """() => {
  const vis = el => { if (!el) return false; const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && +s.opacity > 0.05; };
  const boot = document.getElementById('nyx-boot');
  return { tier: document.documentElement.dataset.perf, overflowX: document.documentElement.scrollWidth - innerWidth,
           h1: vis(document.querySelector('h1')), whatsapp: [...document.querySelectorAll('a[aria-label^="Chat with us on WhatsApp"]')].some(vis),
           boot: !!boot && !boot.classList.contains('done') };
}"""

# No test may make a sound. Volume, not muted: muted changes autoplay rules and would hide real autoplay bugs.
MUTE = {"chromium": {"args": ["--mute-audio"]}, "firefox": {"firefox_user_prefs": {"media.volume_scale": "0.0"}}}
SILENT = """{ const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { this.volume = 0; return play.call(this); };
document.addEventListener('play', e => { e.target.volume = 0; }, true); }
"""


def free_gb():
    """Memory Windows can still hand out (RAM plus page file), in GB; None on other systems."""
    if sys.platform != "win32":
        return None
    # MEMORYSTATUSEX as eight 64-bit numbers: [0] is its size and the load, [4] the free RAM plus page file
    m = (ctypes.c_ulonglong * 8)(64)
    return round(m[4] / 2**30, 1) if ctypes.windll.kernel32.GlobalMemoryStatusEx(m) else None


async def check_twice(browser_name, dev, results):
    """Checks one device, and once more from a fresh browser if a page crashed or stopped answering."""
    for last in (False, True):
        rows, died = [], ""
        try:
            async with async_playwright() as p:  # its own Playwright each time: leaving it also ends a stuck browser
                await asyncio.wait_for(check(p, browser_name, dev, rows), LIMIT)
        except asyncio.TimeoutError:
            died = f"stuck for over {LIMIT} s (page crashed?)"
        except Exception as e:  # the whole browser went down
            died = "browser crashed: " + (str(e).splitlines() or [repr(e)])[0][:160]
        if died:
            rows.append({"browser": browser_name, "device": dev[0], "page": "-", "warn": [], "fail": ["could not run: " + died]})
        if last:
            rows[0]["warn"].append(f"a page crashed, so this ran twice ({free} GB memory was free after the crash: under about 3 GB, suspect this computer)")
            break
        if not any(f.startswith("could not run") and ("crash" in f or "closed" in f) for r in rows for f in r["fail"]):
            break
        free = free_gb()
    results += rows


async def check(p, browser_name, dev, results):
    name, (w, h), scale, mobile, cores, mem, cpu, platform = dev
    try:
        b = await getattr(p, browser_name).launch(**MUTE.get(browser_name, {}))
    except Exception as e:
        if "Executable doesn't exist" not in str(e):  # installed but failed to start: a failure, not a skip
            raise
        results.append({"browser": browser_name, "device": name, "page": "-", "skip": True, "fail": [], "warn": [
            f"NOT CHECKED: {browser_name} is not installed (python -m playwright install {browser_name})"]})
        return
    opts = {"viewport": {"width": w, "height": h}, "device_scale_factor": scale}
    if browser_name != "firefox":  # Firefox has no mobile emulation
        opts.update(is_mobile=mobile, has_touch=mobile)
    if mobile:
        opts["user_agent"] = IPHONE_UA if browser_name == "webkit" else ANDROID_UA
    elif platform == "MacIntel":
        opts["user_agent"] = MAC_UA
    ctx = await b.new_context(**opts)
    init = SILENT + OBSERVE + f"Object.defineProperty(navigator,'hardwareConcurrency',{{get:()=>{cores}}});"
    init += f"Object.defineProperty(navigator,'deviceMemory',{{get:()=>{mem}}});"
    if platform:
        init += f"Object.defineProperty(navigator,'platform',{{get:()=>'{platform}'}});"
    await ctx.add_init_script(init)
    # Same for the Meta Pixel: it loads, but its events stop here.
    await ctx.route("**://www.facebook.com/**", lambda r: r.fulfill(status=204))

    for path in PAGES:
        row = {"browser": browser_name, "device": name, "page": path, "fail": [], "warn": []}
        pg = await ctx.new_page()
        errs, bad = [], []
        # Calendly's own frame raises a cross-origin error in WebKit and CSP report-only notices in Firefox
        # (report-only never blocks anything); neither is ours to fix.
        noise = lambda t: any(x in t for x in IGNORE_REQ) or "(Report-Only policy)" in t
        pg.on("pageerror", lambda e: noise(str(e)) or errs.append(str(e)[:160]))
        pg.on("console", lambda m: m.type == "error" and not noise(m.text) and errs.append("console: " + m.text[:160]))
        pg.on("response", lambda r: r.status >= 400 and not any(x in r.url for x in IGNORE_REQ) and bad.append(f"{r.status} {r.url.replace(BASE, '')}"))
        if cpu > 1 and browser_name == "chromium":
            cdp = await ctx.new_cdp_session(pg)
            await cdp.send("Emulation.setCPUThrottlingRate", {"rate": cpu})
        try:
            await pg.goto(BASE + path, wait_until="load", timeout=60000)
            await pg.wait_for_timeout(3500)
            info = await pg.evaluate(PAGE_INFO)
            row["tier"] = info["tier"]
            shot = f"{browser_name}-{name}-{path.strip('/').replace('/', '_') or 'home'}.png"
            await pg.screenshot(path=os.path.join(OUT, shot))
            if info["overflowX"] > 2:
                row["fail"].append(f"page scrolls sideways by {info['overflowX']}px")
            if not info["h1"]:
                row["fail"].append("main heading not visible")
            if not info["whatsapp"]:
                row["fail"].append("WhatsApp button not visible")
            if info["boot"]:
                row["fail"].append("loading screen still up after 3.5 s")
            lcp = await pg.evaluate("window.__lcp")  # before scrolling, which keeps moving it
            if lcp:
                row["lcp_ms"] = int(lcp)
            if path == "/":
                sc = await pg.evaluate(SCROLL)
                row["scroll"] = sc
                floor = 20 if cpu > 1 and browser_name == "chromium" else 30
                if sc["fps"] < floor and browser_name == "webkit" and sys.platform == "win32":
                    # WebKit on Windows draws without the graphics card, so its fps says nothing about real Safari.
                    row["warn"].append(f"scroll {sc['fps']} fps (WebKit on Windows, software drawing: check on a real Mac)")
                elif sc["fps"] < floor:
                    row["fail"].append(f"scroll {sc['fps']} fps (under {floor})")
                elif sc["long"] > 3:
                    row["warn"].append(f"{sc['long']} frames over 100 ms while scrolling")
                # SEO audit: locked behind the contact form until it is sent (sessionStorage flag set on success).
                await pg.evaluate("window.dispatchEvent(new Event('nyx:open-seo-audit'))")
                await pg.wait_for_timeout(1500)
                if await pg.get_by_text("then run the audit").count() == 0:
                    row["fail"].append("SEO audit opened without the contact form first")
                await pg.keyboard.press("Escape")
                if w < 768:
                    await pg.go_back()
                await pg.wait_for_timeout(700)
                await pg.evaluate("sessionStorage.setItem('nyx-audit-ok', '1')")
                # Unlocked: phones go to the full page; bigger screens get a popup that opens, closes, comes back fresh.
                await pg.evaluate("window.dispatchEvent(new Event('nyx:open-seo-audit'))")
                await pg.wait_for_timeout(1500)
                inp = pg.locator("[role=dialog] input[inputmode=url]")
                if w < 768:
                    if not pg.url.rstrip("/").endswith("/seo-audit") or not await pg.locator("main input[inputmode=url]").first.is_visible():
                        row["fail"].append("SEO audit button did not open the audit page on a phone")
                elif await inp.count() == 0 or not await inp.is_visible():
                    row["fail"].append("SEO audit popup did not open")
                else:
                    await inp.fill("typed.example")
                    await pg.keyboard.press("Escape")
                    await pg.wait_for_timeout(700)
                    await pg.evaluate("window.dispatchEvent(new Event('nyx:open-seo-audit'))")
                    await pg.wait_for_timeout(1200)
                    if await inp.count() and await inp.input_value() != "":
                        row["fail"].append("SEO audit popup kept the old address after closing")
                    await pg.keyboard.press("Escape")
            row["cls"] = round(await pg.evaluate("window.__cls"), 3)
            if row["cls"] > 0.1:
                row["fail"].append(f"layout shift {row['cls']} (over 0.1)")
        except Exception as e:  # a crash or timeout is a failure, not a stop
            row["fail"].append("could not run: " + str(e).splitlines()[0][:160])
        row["fail"] += [f"error: {x}" for x in dict.fromkeys(errs)][:5]
        row["fail"] += [f"request failed: {x}" for x in dict.fromkeys(bad)][:5]
        results.append(row)
        await pg.close()
    await b.close()


async def main():
    os.makedirs(OUT, exist_ok=True)
    results = []
    if (gb := free_gb()) is not None:
        print(f"{gb} GB memory free" + (": low, pages may crash or run slow. Close other apps and test browsers first." if gb < 3 else ""), flush=True)
    for br in BROWSERS:
        for dev in DEVICES:
            await check_twice(br, dev, results)
    failed = [r for r in results if r["fail"]]
    for r in results:
        mark = "FAIL" if r["fail"] else ("SKIP" if r.get("skip") else "warn" if r["warn"] else "ok  ")
        extra = f"tier={r.get('tier')} " + (f"scroll={r['scroll']['fps']}fps " if "scroll" in r else "")
        extra += (f"lcp={r['lcp_ms']}ms " if "lcp_ms" in r else "") + f"cls={r.get('cls')}"
        print(f"{mark} {r['browser']:8} {r['device']:13} {r['page']:16} {extra}")
        for f in r["fail"] + r["warn"]:
            print(f"       - {f}")
    with open(os.path.join(OUT, "results.json"), "w") as fh:
        json.dump(results, fh, indent=1)
    skipped = sorted({r["browser"] for r in results if r.get("skip")})
    ran = [r for r in results if not r.get("skip")]
    print(f"\n{len(ran) - len(failed)}/{len(ran)} passed. Screenshots and results.json in {OUT}")
    if skipped:
        print("NOT CHECKED (browser missing): " + ", ".join(skipped))
    sys.exit(1 if failed else 0)


asyncio.run(main())
