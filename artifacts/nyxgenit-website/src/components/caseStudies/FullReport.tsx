import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Report } from "@/lib/caseStudyApi";

/** The unlocked report, rendered from the server's response (never bundled). */
export function FullReport({ report: r, band, onDownload, meta, busy }: { report: Report; band: string; onDownload: () => void; meta: string | null; busy: boolean }) {
  return (
    <article id="report" className="scroll-mt-24">
      <section className="surface-paper py-20 text-[#0b0b0f]">
        <div className="nyx-wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="nyx-display-md">Executive summary</h2>
            <p className="mt-6 text-[0.875rem] text-black/60">{r.period} · compared with {r.comparison.toLowerCase()} · {r.channel}</p>
            <Button variant="primary" size="lg" className="mt-8" onClick={onDownload} disabled={busy} aria-busy={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <Download />} Download PDF
            </Button>
            {meta && <p className="mt-2 text-[0.8125rem] text-black/55">{meta}</p>}
          </div>
          <div className="space-y-5 md:col-span-7">
            {r.summary.map((p, i) => <p key={i} className={i === 0 ? "nyx-lede" : "nyx-body"}>{p}</p>)}
            <p className="nyx-body border-t border-black/15 pt-5 text-black/75">{r.context}</p>
          </div>
        </div>
      </section>

      <section className="nyx-wrap py-20">
        <h2 className="nyx-display-md">Account results</h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {r.kpis.map((k) => (
            <div key={k.label} className="border-t border-white/15 pt-4">
              <dt className="text-[0.875rem] text-white/60">{k.label}</dt>
              <dd className="mt-2 font-display text-[1.9rem] font-extrabold leading-none">{k.value}</dd>
              <dd className={`mt-2 text-[0.8125rem] font-semibold ${k.good === undefined ? "text-white/60" : k.good ? "text-[#9fd36a]" : "text-[#f08a8c]"}`}>{k.change ?? "No comparison reported"}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="nyx-wrap grid gap-14 pb-20 md:grid-cols-3">
        {r.charts.map((c) => {
          const max = Math.max(...c.bars.map((b) => b.value));
          return (
            <figure key={c.title}>
              <figcaption className="font-semibold">{c.title}</figcaption>
              <ul className="mt-5 space-y-3">
                {c.bars.map((b, i) => (
                  <li key={b.label} className="text-[0.875rem]">
                    <div className="flex justify-between text-white/70"><span>{b.label}</span><span className="font-semibold text-white">{b.display}</span></div>
                    <div className="mt-1.5 h-2.5 bg-white/8">
                      <div className="h-full" style={{ width: `${Math.max(2, (b.value / max) * 100)}%`, background: i === c.bars.length - 1 ? band : "rgba(255,255,255,0.35)" }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.75rem] text-white/50">{c.note}</p>
            </figure>
          );
        })}
      </section>

      <section className="surface-paper py-20 text-[#0b0b0f]">
        <div className="nyx-wrap space-y-14">
          <h2 className="nyx-display-md">Campaign by campaign</h2>
          {r.tables.map((t) => (
            <div key={t.title} className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-[0.875rem] tabular-nums">
                <caption className="pb-3 text-left font-semibold">{t.title}</caption>
                <thead>
                  <tr>{t.columns.map((c, i) => <th key={c} scope="col" className={`border-b-2 border-black py-2 pr-3 text-[0.75rem] font-semibold uppercase tracking-[0.03em] text-black/65 ${i ? "text-right" : "text-left"}`}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {t.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-black/12">
                      {row.map((v, i) => (i === 0 ? <th key={i} scope="row" className="py-2.5 pr-3 text-left font-semibold">{v}</th> : <td key={i} className="py-2.5 pr-3 text-right">{v}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {t.note && <p className="mt-2 text-[0.75rem] text-black/55">{t.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="nyx-wrap py-20">
        <h2 className="nyx-display-md">Key findings</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {r.findings.map((f) => (
            <div key={f.title} className="border-t-2 pt-5" style={{ borderColor: band }}>
              <h3 className="text-[1.25rem] font-semibold">{f.title}</h3>
              <p className="mt-3 text-white/75">{f.body}</p>
            </div>
          ))}
        </div>
        <h2 className="nyx-display-md mt-24">The plan for next month</h2>
        <ol className="mt-8 max-w-[52rem] list-decimal space-y-4 pl-6 marker:font-semibold marker:text-white/50">
          {r.nextSteps.map((s) => <li key={s} className="pl-2 text-[1.0625rem]">{s}</li>)}
        </ol>
        <div className="mt-16 max-w-[52rem] border-t border-white/15 pt-6 text-[0.875rem] text-white/60">
          <h3 className="font-semibold text-white/80">About the data</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          <p className="mt-3">Anonymized: client names, brand keywords, locations and account details have been removed. Campaign work by the Nyxgen IT team.</p>
        </div>
      </section>
    </article>
  );
}
