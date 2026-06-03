import { Anchor, Boxes, ChartNoAxesColumnIncreasing, Heart, Home, Settings, Waypoints } from "lucide-react";
import { ViewKey } from "../types";

const nav = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "locker", label: "Gear Locker", icon: Boxes },
  { key: "combos", label: "Combos", icon: Waypoints },
  { key: "gaps", label: "Gear Gaps", icon: ChartNoAxesColumnIncreasing },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "settings", label: "Settings", icon: Settings },
] satisfies { key: ViewKey; label: string; icon: typeof Home }[];

interface LayoutProps {
  view: ViewKey;
  setView: (view: ViewKey) => void;
  children: React.ReactNode;
}

export default function Layout({ view, setView, children }: LayoutProps) {
  return (
    <div className="min-h-screen text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-white/10 bg-slate-950/72 p-5 backdrop-blur-xl lg:block">
        <button onClick={() => setView("dashboard")} className="flex w-full items-center gap-3 rounded-2xl p-2 text-left">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400/15 text-cyan-200">
            <Anchor className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-xl font-bold text-white">Fishing Locker</span>
            <span className="text-sm text-slate-400">Gear room dashboard</span>
          </span>
        </button>
        <nav className="mt-8 space-y-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = view === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setView(item.key)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  active
                    ? "bg-cyan-400/15 text-cyan-100 shadow-glow"
                    : "text-slate-400 hover:bg-white/7 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/78 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/15 text-cyan-200">
            <Anchor className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-bold text-white">Fishing Locker</h1>
            <p className="text-xs text-slate-400">Gear room dashboard</p>
          </div>
        </div>
        <nav className="scrollbar-soft mt-3 flex gap-2 overflow-x-auto pb-1">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setView(item.key)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${
                  view === item.key ? "bg-cyan-400/15 text-cyan-100" : "bg-white/6 text-slate-300"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="px-4 py-5 lg:ml-72 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
