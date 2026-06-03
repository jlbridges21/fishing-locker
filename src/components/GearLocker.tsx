import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { GearItem } from "../types";
import GearCard from "./GearCard";
import GearForm from "./GearForm";

interface GearLockerProps {
  gear: GearItem[];
  onSave: (item: GearItem) => void;
  onDelete: (id: string) => void;
}

const filters = ["All", "Rod", "Reel", "Line", "Lure", "Accessory", "Wishlist"];

export default function GearLocker({ gear, onSave, onDelete }: GearLockerProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [editing, setEditing] = useState<GearItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  const visible = useMemo(() => {
    return gear.filter((item) => {
      const text = `${item.name} ${item.category} ${item.type} ${item.bestFor} ${item.notes ?? ""}`.toLowerCase();
      const matchesSearch = text.includes(query.toLowerCase());
      const matchesFilter = filter === "All" || item.category === filter || (filter === "Wishlist" && !item.owned);
      return matchesSearch && matchesFilter;
    });
  }, [gear, query, filter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Fishing Locker</p>
          <h1 className="mt-1 text-3xl font-bold text-white">Rods, reels, line, lures, and gear cards.</h1>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 font-bold text-slate-950 hover:bg-cyan-300" onClick={() => { setEditing(null); setShowForm(true); }}>
          <Plus className="h-4 w-4" />
          Add Gear
        </button>
      </div>

      {showForm && (
        <GearForm
          item={editing}
          onSave={(item) => {
            onSave(item);
            setShowForm(false);
            setEditing(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2 pl-9 pr-3 text-white outline-none focus:border-cyan-300" placeholder="Search gear, use cases, notes..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="scrollbar-soft flex gap-2 overflow-x-auto">
            {filters.map((item) => (
              <button key={item} className={`shrink-0 rounded-full px-3 py-2 text-sm font-semibold ${filter === item ? "bg-cyan-400 text-slate-950" : "bg-white/8 text-slate-300"}`} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((item) => (
          <GearCard
            key={item.id}
            item={item}
            onEdit={(gearItem) => {
              setEditing(gearItem);
              setShowForm(true);
            }}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
