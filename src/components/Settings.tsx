import { Download, RotateCcw, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { LockerData } from "../types";

interface SettingsProps {
  data: LockerData;
  onImport: (data: LockerData) => void;
  onReset: () => void;
}

export default function Settings({ data, onImport, onReset }: SettingsProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState("");

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fishing-locker-data.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Export created.");
  };

  const importData = async (file?: File) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as LockerData;
      if (!Array.isArray(parsed.gear) || !Array.isArray(parsed.combos) || !Array.isArray(parsed.wishlist)) {
        throw new Error("Invalid file");
      }
      onImport(parsed);
      setMessage("Import complete.");
    } catch {
      setMessage("Import failed. Use a Fishing Locker JSON export.");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Settings</p>
        <h1 className="mt-1 text-3xl font-bold text-white">Backup, restore, or reset the locker.</h1>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-locker">
        <div className="grid gap-3 md:grid-cols-3">
          <button className="flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-4 font-bold text-slate-950 hover:bg-cyan-300" onClick={exportData}>
            <Download className="h-5 w-5" />
            Export JSON
          </button>
          <button className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-4 font-bold text-slate-100 hover:bg-white/15" onClick={() => fileRef.current?.click()}>
            <Upload className="h-5 w-5" />
            Import JSON
          </button>
          <button
            className="flex items-center justify-center gap-2 rounded-2xl bg-rose-400/15 px-4 py-4 font-bold text-rose-100 hover:bg-rose-400/20"
            onClick={() => {
              onReset();
              setMessage("Starter data restored.");
            }}
          >
            <RotateCcw className="h-5 w-5" />
            Reset Starter Data
          </button>
        </div>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => importData(e.target.files?.[0])} />
        {message && <p className="mt-4 rounded-xl bg-slate-950/40 px-4 py-3 text-sm text-slate-300">{message}</p>}
      </section>

      <section className="rounded-3xl border border-white/10 bg-slate-950/35 p-5">
        <h2 className="text-xl font-bold text-white">Saved Data Snapshot</h2>
        <div className="mt-4 grid gap-3 text-sm md:grid-cols-4">
          <div className="rounded-xl bg-white/7 p-3 text-slate-300">{data.gear.length} gear items</div>
          <div className="rounded-xl bg-white/7 p-3 text-slate-300">{data.combos.length} combos</div>
          <div className="rounded-xl bg-white/7 p-3 text-slate-300">{data.wishlist.length} wishlist items</div>
          <div className="rounded-xl bg-white/7 p-3 text-slate-300">{data.purchaseOrder.length} purchase recommendations</div>
        </div>
      </section>
    </div>
  );
}
