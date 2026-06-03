import { Edit, Trash2 } from "lucide-react";
import { Combo } from "../types";
import { getComboTags, readinessScore, statusTone } from "../utils/scoring";
import Badge from "./Badge";

const envIcon = {
  Surf: "Surf",
  Kayak: "Kayak",
  Bay: "Bay",
  Beach: "Beach",
};

interface ComboCardProps {
  combo: Combo;
  onEdit: (combo: Combo) => void;
  onDelete: (id: string) => void;
}

export default function ComboCard({ combo, onEdit, onDelete }: ComboCardProps) {
  const score = readinessScore(combo);

  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-locker">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge label={envIcon[combo.environment]} tone={combo.environment === "Kayak" ? "teal" : combo.environment === "Surf" ? "blue" : "green"} />
            <Badge label={combo.status} tone={statusTone(combo.status) as "green" | "amber" | "red" | "blue" | "slate"} />
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">{combo.name}</h3>
          <p className="mt-1 text-sm text-slate-400">{combo.technique}</p>
        </div>
        <div className="flex gap-1">
          <button className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" onClick={() => onEdit(combo)} title="Edit">
            <Edit className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-2 text-slate-300 hover:bg-rose-400/10 hover:text-rose-200" onClick={() => onDelete(combo.id)} title="Delete">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-300">Readiness</span>
          <span className="font-bold text-white">{score}%</span>
        </div>
        <div className="h-2 rounded-full bg-slate-800">
          <div
            className={`h-full rounded-full ${score >= 100 ? "bg-emerald-400" : score >= 70 ? "bg-amber-300" : "bg-rose-400"}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-xl bg-slate-950/35 p-3">
          <p className="text-xs text-slate-500">Rod</p>
          <p className="mt-1 font-semibold text-slate-100">{combo.rodName}</p>
        </div>
        <div className="rounded-xl bg-slate-950/35 p-3">
          <p className="text-xs text-slate-500">Reel</p>
          <p className="mt-1 font-semibold text-slate-100">{combo.reelName}</p>
        </div>
        <div className="rounded-xl bg-slate-950/35 p-3">
          <p className="text-xs text-slate-500">Line</p>
          <p className="mt-1 font-semibold text-slate-100">{combo.line}</p>
        </div>
        <div className="rounded-xl bg-slate-950/35 p-3">
          <p className="text-xs text-slate-500">Leader</p>
          <p className="mt-1 font-semibold text-slate-100">{combo.leader}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-300">{combo.useCase}</p>
      {combo.notes && <p className="mt-2 text-sm text-slate-500">{combo.notes}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {getComboTags(combo).map((tag) => (
          <Badge key={tag} label={tag} tone={tag === "Needs Upgrade" ? "amber" : "slate"} />
        ))}
      </div>
    </article>
  );
}
