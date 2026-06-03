import { Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Combo, GearItem } from "../types";
import ComboCard from "./ComboCard";
import ComboForm from "./ComboForm";

interface ComboBuilderProps {
  combos: Combo[];
  gear: GearItem[];
  initialEdit?: Combo | null;
  onInitialEditHandled?: () => void;
  onSave: (combo: Combo) => void;
  onDelete: (id: string) => void;
}

const tabs = ["All", "Manuel Bayou", "Johnson's Beach", "Kayak", "Surf", "Artificial Lures", "Popping Cork / Bait", "Missing Gear"];

export default function ComboBuilder({ combos, gear, initialEdit, onInitialEditHandled, onSave, onDelete }: ComboBuilderProps) {
  const [tab, setTab] = useState("All");
  const [editing, setEditing] = useState<Combo | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (initialEdit) {
      setEditing(initialEdit);
      setShowForm(true);
      onInitialEditHandled?.();
    }
  }, [initialEdit, onInitialEditHandled]);

  const visible = useMemo(() => {
    return combos.filter((combo) => {
      const text = `${combo.name} ${combo.environment} ${combo.technique} ${combo.status}`.toLowerCase();
      if (tab === "All") return true;
      if (tab === "Missing Gear") return combo.status.includes("Missing");
      if (tab === "Surf") return combo.environment === "Surf";
      return text.includes(tab.toLowerCase());
    });
  }, [combos, tab]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Combo Builder</p>
          <h1 className="mt-1 text-3xl font-bold text-white">Pair rods, reels, line, leader, and use cases.</h1>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 font-bold text-slate-950 hover:bg-cyan-300" onClick={() => { setEditing(null); setShowForm(true); }}>
          <Plus className="h-4 w-4" />
          Add Combo
        </button>
      </div>

      {showForm && (
        <ComboForm
          combo={editing}
          gear={gear}
          onSave={(combo) => {
            onSave(combo);
            setShowForm(false);
            setEditing(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="scrollbar-soft flex gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.05] p-3">
        {tabs.map((item) => (
          <button key={item} className={`shrink-0 rounded-full px-3 py-2 text-sm font-semibold ${tab === item ? "bg-cyan-400 text-slate-950" : "bg-white/8 text-slate-300"}`} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {visible.map((combo) => (
          <ComboCard
            key={combo.id}
            combo={combo}
            onEdit={(item) => {
              setEditing(item);
              setShowForm(true);
            }}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
