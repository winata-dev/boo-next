import type { ReactNode } from "react";
import { AppleIcon, PlayIcon } from "./icons";

export function Avatar({ name }: { name: string }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#23e1f6] via-[#1aa4f7] to-[#1557f6] text-base font-semibold text-black shadow-[0_0_0_3px_#0a0c10,0_12px_30px_rgba(0,0,0,0.45)]">
      {name.slice(0, 1)}
    </div>
  );
}

export function Badge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] uppercase tracking-wide text-gray-200">
      {label}
    </span>
  );
}

export function Stat({ icon, value }: { icon: ReactNode; value: number }) {
  return (
    <span className="flex items-center gap-1 text-xs text-gray-300">
      {icon}
      <span>{value}</span>
    </span>
  );
}

export function StoreBadge({ label }: { label: string }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/5 bg-white/[0.04] text-sm font-semibold text-white shadow-inner shadow-black/50">
      {label === "Play" ? <PlayIcon /> : <AppleIcon />}
    </div>
  );
}
