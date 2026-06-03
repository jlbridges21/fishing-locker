import { useEffect, useState } from "react";
import { Combo, ComboStatus, Environment, GearItem } from "../types";
import { uid } from "../utils/scoring";

const statuses: ComboStatus[] = ["Active", "Missing Rod", "Missing Reel", "Needs Upgrade", "Wishlist"];
const environments: Environment[] = ["Bay", "Beach", "Kayak", "Surf"];

interface ComboFormProps {
  combo?: Combo | null;
  gear: GearItem[];
  onSave: (combo: Combo) => void;
  onCancel: () => void;
}

const blank: Combo = {
  id: "",
  name: "",
  rodName: "",
  reelName: "",
  line: "",
  leader: "",
  useCase: "",
  environment: "Bay",
  technique: "Artificial Lures",
  status: "Active",
  notes: "",
};

export default function ComboForm({ combo, gear, onSave, onCancel }: ComboFormProps) {
  const [draft, setDraft] = useState<Combo>(combo ?? blank);
  const rods = gear.filter((item) => item.category === "Rod" && item.owned);
  const reels = gear.filter((item) => item.category === "Reel" && item.owned);

  useEffect(() => setDraft(combo ?? blank), [combo]);

  const update = (field: keyof Combo, value: string) => setDraft((current) => ({ ...current, [field]: value }));

  const chooseRod = (id: string) => {
    const rod = rods.find((item) => item.id === id);
    setDraft((current) => ({ ...current, rodId: rod?.id, rodName: rod ? `${rod.name} ${rod.length ?? ""} ${rod.power ?? ""} ${rod.type} Rod`.trim() : current.rodName }));
  };

  const chooseReel = (id: string) => {
    const reel = reels.find((item) => item.id === id);
    setDraft((current) => ({ ...current, reelId: reel?.id, reelName: reel ? reel.name : current.reelName }));
  };

  return (
    <div className="rounded-2xl border border-cyan-300/20 bg-slate-950/80 p-4 shadow-glow">
      <h3 className="text-lg font-bold text-white">{draft.id ? "Edit Combo" : "Add Combo"}</h3>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Setup Name</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.name} onChange={(e) => update("name", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Status</span>
          <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.status} onChange={(e) => update("status", e.target.value)}>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Owned Rod</span>
          <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.rodId ?? ""} onChange={(e) => chooseRod(e.target.value)}>
            <option value="">Manual / missing rod</option>
            {rods.map((rod) => (
              <option key={rod.id} value={rod.id}>{rod.name}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Rod Name</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.rodName} onChange={(e) => update("rodName", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Owned Reel</span>
          <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.reelId ?? ""} onChange={(e) => chooseReel(e.target.value)}>
            <option value="">Manual / missing reel</option>
            {reels.map((reel) => (
              <option key={reel.id} value={reel.id}>{reel.name}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Reel Name</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.reelName} onChange={(e) => update("reelName", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Line</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.line} onChange={(e) => update("line", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Leader</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.leader} onChange={(e) => update("leader", e.target.value)} />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Environment</span>
          <select className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.environment} onChange={(e) => update("environment", e.target.value)}>
            {environments.map((env) => (
              <option key={env}>{env}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Technique</span>
          <input className="w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.technique} onChange={(e) => update("technique", e.target.value)} />
        </label>
        <label className="space-y-1 md:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Primary Use</span>
          <textarea className="min-h-20 w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.useCase} onChange={(e) => update("useCase", e.target.value)} />
        </label>
        <label className="space-y-1 md:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Notes</span>
          <textarea className="min-h-16 w-full rounded-xl border border-white/10 bg-white/7 px-3 py-2 text-white outline-none focus:border-cyan-300" value={draft.notes ?? ""} onChange={(e) => update("notes", e.target.value)} />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-40"
          disabled={!draft.name.trim()}
          onClick={() => onSave({ ...draft, id: draft.id || uid("combo") })}
        >
          Save Combo
        </button>
        <button className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-slate-200 hover:bg-white/15" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
