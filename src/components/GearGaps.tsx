import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { LockerData } from "../types";
import { getGaps } from "../utils/scoring";
import Badge from "./Badge";

export default function GearGaps({ data }: { data: LockerData }) {
  const gaps = getGaps(data);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Gear Gaps</p>
        <h1 className="mt-1 text-3xl font-bold text-white">What is blocking each setup?</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-2xl border border-rose-300/20 bg-rose-400/8 p-5">
          <AlertTriangle className="h-6 w-6 text-rose-200" />
          <h2 className="mt-3 text-xl font-bold text-white">Missing Rods</h2>
          <div className="mt-4 space-y-3">
            {gaps.missingRods.map((combo) => (
              <div key={combo.id} className="rounded-xl bg-slate-950/35 p-3">
                <p className="font-semibold text-white">{combo.name}</p>
                <p className="mt-1 text-sm text-slate-400">{combo.rodName}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-amber-300/20 bg-amber-400/8 p-5">
          <AlertTriangle className="h-6 w-6 text-amber-200" />
          <h2 className="mt-3 text-xl font-bold text-white">Missing Reels</h2>
          <div className="mt-4 space-y-3">
            {gaps.missingReels.map((combo) => (
              <div key={combo.id} className="rounded-xl bg-slate-950/35 p-3">
                <p className="font-semibold text-white">{combo.name}</p>
                <p className="mt-1 text-sm text-slate-400">{combo.reelName}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-cyan-300/20 bg-cyan-400/8 p-5">
          <CheckCircle2 className="h-6 w-6 text-cyan-200" />
          <h2 className="mt-3 text-xl font-bold text-white">Needs Upgrade</h2>
          <div className="mt-4 space-y-3">
            {gaps.upgrades.map((combo) => (
              <div key={combo.id} className="rounded-xl bg-slate-950/35 p-3">
                <p className="font-semibold text-white">{combo.name}</p>
                <p className="mt-1 text-sm text-slate-400">{combo.notes}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-locker">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Recommended Purchase Order</p>
            <h2 className="text-2xl font-bold text-white">Highest impact first</h2>
          </div>
          <Badge label={`${data.purchaseOrder.length} planned buys`} tone="amber" />
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {data.purchaseOrder.map((item, index) => (
            <article key={item.id} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-400 text-lg font-black text-slate-950">{index + 1}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-white">{item.name}</h3>
                    <Badge label={item.priority} tone={item.priority === "High" ? "amber" : "blue"} />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.why}</p>
                  <p className="mt-3 text-sm text-slate-400">{item.role}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.improvesSetups.map((setup) => (
                      <span key={setup} className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-1 text-xs font-semibold text-slate-200">
                        <ArrowRight className="h-3 w-3" />
                        {setup}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
