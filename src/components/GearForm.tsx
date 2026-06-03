import { useEffect, useState } from "react";
import { GearCategory, GearItem, Priority } from "../types";
import { uid } from "../utils/scoring";

const categories: GearCategory[] = ["Rod", "Reel", "Line", "Lure", "Accessory", "Wishlist Item"];
const priorities: Priority[] = ["High", "Medium", "Low"];

interface GearFormProps {
  item?: GearItem | null;
  onSave: (item: GearItem) => void;
  onCancel: () => void;
}

const blank: GearItem = {
  id: "",
  name: "",
  category: "Rod",
  type: "Spinning",
  size: "",
  length: "",
  power: "",
  action: "",
  bestFor: "",
  notes: "",
  owned: true,
  priority: "Medium",
  condition: "Good",
};

export default function GearForm({ item, onSave, onCancel }: GearFormProps) {
  const [draft, setDraft] = useState<GearItem>(item ?? blank);

  useEffect(() => {
    setDraft(item ?? blank);
  }, [item]);

  const update = (field: keyof GearItem, value: string | boolean) => setDraft((current) => ({ ...current, [field]: value }));

  return (
    <div className="rounded-2xl border border-cyan-300/20 bg-slate-950/80 p-4 shadow-glow">
      <h3 className="text-lg font-bold text-white">{draft.id ? "Edit Gear" : "Add Gear"}</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Name</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.name} onChange={(e) => update("name", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Category</span>
          <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.category} onChange={(e) => update("category", e.target.value)}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Type</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.type} onChange={(e) => update("type", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Size / Length</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.length || draft.size || ""} onChange={(e) => (draft.category === "Rod" ? update("length", e.target.value) : update("size", e.target.value))} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Power</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.power ?? ""} onChange={(e) => update("power", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Action</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.action ?? ""} onChange={(e) => update("action", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Condition</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.condition ?? ""} onChange={(e) => update("condition", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Priority</span>
          <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.priority ?? "Medium"} onChange={(e) => update("priority", e.target.value)}>
            {priorities.map((priority) => (
              <option key={priority}>{priority}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1 md:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Best For</span>
          <textarea className="min-h-20 w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.bestFor} onChange={(e) => update("bestFor", e.target.value)} />
        </label>
        <label className="space-y-1 md:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Notes</span>
          <textarea className="min-h-16 w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.notes ?? ""} onChange={(e) => update("notes", e.target.value)} />
        </label>
        <label className="flex items-center gap-3 rounded-xl bg-white/7 px-3 py-2 text-sm font-semibold text-slate-200">
          <input type="checkbox" checked={draft.owned} onChange={(e) => update("owned", e.target.checked)} />
          Owned
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-40"
          disabled={!draft.name.trim()}
          onClick={() => onSave({ ...draft, id: draft.id || uid("gear"), owned: draft.category === "Wishlist Item" ? false : draft.owned })}
        >
          Save Gear
        </button>
        <button className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-slate-200 hover:bg-white/15" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
