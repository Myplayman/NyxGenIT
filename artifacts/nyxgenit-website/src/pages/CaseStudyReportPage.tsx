import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowUpRight, Download, Loader2, Lock } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { Button } from "@/components/ui/button";
import { ReportCover } from "@/components/caseStudies/ReportCover";
import { UnlockDialog } from "@/components/caseStudies/UnlockDialog";
import { FullReport } from "@/components/caseStudies/FullReport";
import { DISCIPLINES, caseStudyFile, findCaseStudyCard, formatBytes, relatedTo } from "@/lib/caseStudies";
import { track } from "@/lib/analytics";
import { downloadPdf, fetchReport, type ReportState } from "@/lib/caseStudyApi";
import { webPageJsonLd } from "@/lib/seo";
import NotFound from "@/pages/not-found";

export default function CaseStudyReportPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const cs = findCaseStudyCard(slug);
  const file = caseStudyFile(slug);
  const [state, setState] = useState<ReportState | { status: "loading" }>({ status: "loading" });
  const [dialog, setDialog] = useState<null | "view" | "download">(null);
  const [dl, setDl] = useState<{ busy: boolean; error?: string }>({ busy: false });

  useEffect(() => {
    if (!cs) return;
    track("case_study_preview", { case_study: slug });
    fetchReport(slug).then((s) => {
      setState(s);
      if (s.status !== "unlocked") setDialog("view");
    });
  }, [slug, cs]);

  const download = useCallback(async () => {
    if (!file) return;
    setDl({ busy: true });
    const error = await downloadPdf(slug, file.file);
    setDl({ busy: false, error: error ?? undefined });
    if (error?.includes("expired")) setState({ status: "expired" });
  }, [slug, file]);

  if (!cs) return <NotFound />;
  const unlocked = state.status === "unlocked";

  const ask = (why: "view" | "download") => {
    track(why === "view" ? "case_study_view_click" : "case_study_download_click", { case_study: slug });
    if (unlocked) return why === "download" ? void download() : document.getElementById("report")?.scrollIntoView({ behavior: "smooth" });
    setDialog(why);
  };

  const onUnlocked = async () => {
    const why = dialog;
    setDialog(null);
    const next = await fetchReport(slug);
    setState(next);
    if (next.status !== "unlocked") return;
    // Download starts only when that's what the visitor asked for.
    if (why === "download") void download();
    else requestAnimationFrame(() => document.getElementById("report")?.scrollIntoView({ behavior: "smooth" }));
  };

  const path = `/case-studies/${cs.slug}`;
  const meta = file ? `PDF · ${file.pages} pages · ${formatBytes(file.bytes)}` : null;

  return (
    <main id="main" className="bg-[#0b0b0f] text-white">
      <SeoHead title={`${cs.name}: ${DISCIPLINES.find((d) => d.key === cs.disciplines[0])?.long ?? ""} case study | Nyxgen IT`} description={cs.summary} path={path} breadcrumbName={cs.name} jsonLd={webPageJsonLd({ path, name: `${cs.name}: case study`, description: cs.summary })} />

      <section className="nyx-wrap grid gap-12 pb-20 pt-32 md:grid-cols-12 md:gap-16 md:pt-40">
        <div className="md:col-span-5">
          <ReportCover cs={cs} className="mx-auto w-[78%] max-w-[380px] md:w-full" />
        </div>
        <div className="md:col-span-7">
          <p className="text-[0.875rem] text-white/60">
            <Link href="/case-studies" className="nyx-link">Case studies</Link> / {cs.industry}
          </p>
          <h1 className="nyx-display-lg mt-4">{cs.name}</h1>
          <p className="nyx-lede mt-6 max-w-[38rem] text-white/80">{cs.summary}</p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {cs.figures.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold leading-none" style={{ color: cs.cover.band }}>{f.value}</dd>
                <dd className="mt-2 text-[0.875rem] leading-snug text-white/70">{f.label}</dd>
                {f.change && <dd className="mt-1 text-[0.8125rem] font-semibold">{f.change} vs previous period</dd>}
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[0.8125rem] text-white/55">{cs.period} · {cs.market} · {cs.service}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="xl" onClick={() => ask("view")} disabled={state.status === "loading"}>
              {unlocked ? "Read the full report" : "Unlock the full report"} {unlocked ? <ArrowUpRight /> : <Lock />}
            </Button>
            <Button variant="outline" size="xl" onClick={() => ask("download")} disabled={dl.busy || state.status === "loading"} aria-busy={dl.busy}>
              {dl.busy ? <Loader2 className="animate-spin" /> : <Download />} {dl.busy ? "Preparing PDF" : "Download PDF"}
            </Button>
          </div>
          {meta && <p className="mt-3 text-[0.8125rem] text-white/55">{meta}</p>}
          {dl.error && <p role="alert" className="mt-3 text-[0.875rem] text-[hsl(var(--destructive))]">{dl.error}</p>}
        </div>
      </section>

      {unlocked ? (
        <FullReport report={state.report} band={cs.cover.band} onDownload={download} meta={meta} busy={dl.busy} />
      ) : (
        <section className="surface-paper py-20 text-[#0b0b0f]">
          <div className="nyx-wrap grid gap-10 md:grid-cols-12">
            <h2 className="nyx-display-md md:col-span-5">What's in the full report</h2>
            <div className="md:col-span-7">
              <ul className="divide-y divide-black/15 border-y border-black/15">
                {cs.contents.map((c) => <li key={c} className="py-4 text-[1.0625rem]">{c}</li>)}
              </ul>
              <p className="mt-6 text-[0.875rem] text-black/60">Anonymized: client names, brand keywords and locations are removed. Figures are as the account reported them.</p>
            </div>
          </div>
        </section>
      )}

      <section className="nyx-wrap py-24" aria-labelledby="cs-more">
        <h2 id="cs-more" className="nyx-display-md">More case studies</h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          {relatedTo(cs.slug).map((r) => (
            <Link key={r.slug} href={`/case-studies/${r.slug}`} className="group block">
              <ReportCover cs={r} stack={false} className="transition-transform duration-500 group-hover:-translate-y-2" />
              <p className="mt-5 font-semibold group-hover:text-[var(--orange)]">{r.name}</p>
              <p className="mt-1 text-[0.875rem] text-white/60">{r.headline}</p>
            </Link>
          ))}
        </div>
      </section>

      <UnlockDialog cs={cs} open={dialog !== null} onClose={() => setDialog(null)} onUnlocked={onUnlocked} expired={state.status === "expired"} />
    </main>
  );
}
