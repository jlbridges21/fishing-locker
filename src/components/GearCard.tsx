import { Edit, Trash2 } from "lucide-react";
import { GearItem } from "../types";
import { getGearTags } from "../utils/scoring";
import Badge from "./Badge";

interface GearCardProps {
  item: GearItem;
  onEdit: (item: GearItem) => void;
  onDelete: (id: string) => void;
}

export default function GearCard({ item, onEdit, onDelete }: GearCardProps) {
  const categoryTone = item.owned ? (item.category === "Rod" ? "teal" : item.category === "Reel" ? "blue" : "purple") : "amber";

  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-locker transition hover:-translate-y-0.5 hover:bg-white/[0.08]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <Badge label={item.owned ? item.category : "Wishlist"} tone={categoryTone} />
            {!item.owned && <Badge label={item.priority ?? "Medium"} tone="amber" />}
          </div>
          <h3 className="mt-3 text-lg font-bold text-white">{item.name}</h3>
          <p className="mt-1 text-sm text-slate-400">{item.type}</p>
        </div>
        <div className="flex gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
          <button className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white" onClick={() => onEdit(item)} title="Edit">
            <Edit className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-2 text-slate-300 hover:bg-rose-400/10 hover:text-rose-200" onClick={() => onDelete(item.id)} title="Delete">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-slate-950/35 p-3">
          <dt className="text-xs text-slate-500">{item.category === "Rod" ? "Length" : "Size"}</dt>
          <dd className="mt-1 font-semibold text-slate-100">{item.length || item.size || "Open"}</dd>
        </div>
        <div className="rounded-xl bg-slate-950/35 p-3">
          <dt className="text-xs text-slate-500">Condition</dt>
          <dd className="mt-1 font-semibold text-slate-100">{item.condition ?? "Good"}</dd>
        </div>
        {item.category === "Rod" && (
          <>
            <div className="rounded-xl bg-slate-950/35 p-3">
              <dt className="text-xs text-slate-500">Power</dt>
              <dd className="mt-1 font-semibold text-slate-100">{item.power}</dd>
            </div>
            <div className="rounded-xl bg-slate-950/35 p-3">
              <dt className="text-xs text-slate-500">Action</dt>
              <dd className="mt-1 font-semibold text-slate-100">{item.action}</dd>
            </div>
          </>
        )}
      </dl>

      <p className="mt-4 text-sm leading-6 text-slate-300">{item.bestFor}</p>
      {item.notes && <p className="mt-2 text-sm text-slate-500">{item.notes}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {getGearTags(item).map((tag) => (
          <Badge key={tag} label={tag} tone={tag === "Needs Upgrade" ? "amber" : "slate"} />
        ))}
      </div>
    </article>
  );
}
