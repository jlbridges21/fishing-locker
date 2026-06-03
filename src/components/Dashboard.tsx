import { Boxes, Heart, PackageSearch, ShieldCheck, ShoppingBag, Waves } from "lucide-react";
import { Combo, GearItem, LockerData, WishlistItem } from "../types";
import { bestNextPurchase, getGaps, readinessScore, recommendCombosForSituation } from "../utils/scoring";
import Badge from "./Badge";
import ComboCard from "./ComboCard";
import StatCard from "./StatCard";

interface DashboardProps {
  data: LockerData;
  situation: string;
  setSituation: (situation: string) => void;
  onEditCombo: (combo: Combo) => void;
  onDeleteCombo: (id: string) => void;
}

const situations = ["Manuel Bayou Bank", "Manuel Bayou Kayak", "Johnson's Beach Surf", "Johnson's Beach Casting", "General Inshore"];

function countGear(gear: GearItem[], category: string) {
  return gear.filter((item) => item.category === category && item.owned).length;
}

function PurchaseCard({ item }: { item?: WishlistItem }) {
  if (!item) return null;
  return (
    <section className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 shadow-glow">
      <div className="flex items-start gap-3">
        <span className="rounded-2xl bg-cyan-300 p-3 text-slate-950">
          <ShoppingBag className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Best Next Purchase</p>
          <h2 className="mt-1 text-2xl font-bold text-white">{item.name}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Best immediate upgrade because it improves both Manuel Bayou artificial fishing and kayak artificial fishing.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge label={item.priority} tone="amber" />
            {item.improvesSetups.map((setup) => (
              <Badge key={setup} label={setup} tone="teal" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Dashboard({ data, situation, setSituation, onEditCombo, onDeleteCombo }: DashboardProps) {
  const gaps = getGaps(data);
  const activeCombos = data.combos.filter((combo) => readinessScore(combo) >= 70).length;
  const missingCount = gaps.missingReels.length + gaps.missingRods.length;
  const recommended = recommendCombosForSituation(situation, data.combos);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Locker overview</p>
          <h1 className="mt-1 text-3xl font-bold text-white md:text-4xl">Ready gear, missing pieces, next best setup.</h1>
        </div>
        <Badge label="LocalStorage saved" tone="green" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Rods" value={countGear(data.gear, "Rod")} detail="Owned sticks in the rack" icon={Boxes} tone="text-teal-200" />
        <StatCard label="Reels" value={countGear(data.gear, "Reel")} detail="Owned reels ready to pair" icon={PackageSearch} tone="text-blue-200" />
        <StatCard label="Ready Combos" value={activeCombos} detail="Active or fishable today" icon={ShieldCheck} tone="text-emerald-200" />
        <StatCard label="Missing Items" value={missingCount} detail="Major pieces blocking setups" icon={Waves} tone="text-rose-200" />
        <StatCard label="Wishlist" value={data.wishlist.length} detail="Recommended upgrades" icon={Heart} tone="text-amber-200" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <PurchaseCard item={bestNextPurchase(data.wishlist)} />
        <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-locker">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">What should I bring?</p>
              <h2 className="mt-1 text-2xl font-bold text-white">{situation}</h2>
            </div>
            <select className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm font-semibold text-white outline-none" value={situation} onChange={(e) => setSituation(e.target.value)}>
              {situations.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="mt-4 grid gap-3">
            {recommended.map((combo) => (
              <div key={combo.id} className="rounded-2xl bg-slate-950/40 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-white">{combo.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{combo.useCase}</p>
                  </div>
                  <Badge label={`${readinessScore(combo)}%`} tone={readinessScore(combo) >= 70 ? "green" : "amber"} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Current setups</p>
            <h2 className="text-2xl font-bold text-white">Fast answer board</h2>
          </div>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {data.combos.slice(0, 4).map((combo) => (
            <ComboCard key={combo.id} combo={combo} onEdit={onEditCombo} onDelete={onDeleteCombo} />
          ))}
        </div>
      </section>
    </div>
  );
}
