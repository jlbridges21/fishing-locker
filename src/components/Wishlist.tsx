import { Heart } from "lucide-react";
import { WishlistItem } from "../types";
import Badge from "./Badge";

export default function Wishlist({ wishlist }: { wishlist: WishlistItem[] }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Wishlist</p>
        <h1 className="mt-1 text-3xl font-bold text-white">Recommended upgrades and future locker pieces.</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {wishlist.map((item) => (
          <article key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-locker">
            <div className="flex items-start gap-3">
              <span className="rounded-2xl bg-amber-300/15 p-3 text-amber-200">
                <Heart className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap gap-2">
                  <Badge label={item.category} tone={item.category === "Rod" ? "teal" : "blue"} />
                  <Badge label={item.priority} tone={item.priority === "High" ? "amber" : "slate"} />
                </div>
                <h2 className="mt-3 text-xl font-bold text-white">{item.name}</h2>
                <p className="mt-1 text-sm text-slate-400">{item.type}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.reason}</p>
                <p className="mt-3 text-sm text-slate-400">{item.bestFor}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.improvesSetups.map((setup) => (
                    <Badge key={setup} label={setup} tone="teal" />
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
