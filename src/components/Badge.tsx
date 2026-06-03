interface BadgeProps {
  label: string;
  tone?: "blue" | "teal" | "amber" | "green" | "red" | "slate" | "purple";
}

const tones = {
  blue: "border-blue-400/30 bg-blue-400/12 text-blue-200",
  teal: "border-teal-400/30 bg-teal-400/12 text-teal-200",
  amber: "border-amber-400/30 bg-amber-400/12 text-amber-200",
  green: "border-emerald-400/30 bg-emerald-400/12 text-emerald-200",
  red: "border-rose-400/30 bg-rose-400/12 text-rose-200",
  slate: "border-slate-500/30 bg-slate-500/12 text-slate-200",
  purple: "border-violet-400/30 bg-violet-400/12 text-violet-200",
};

export default function Badge({ label, tone = "slate" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>
      {label}
    </span>
  );
}
