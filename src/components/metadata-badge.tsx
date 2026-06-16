import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TIER_STYLES, type ContentTier } from "@/data/metadata-registry";

export function MetadataBadge({
  tier,
  children,
  className = "",
}: {
  tier: ContentTier;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.22em]",
        TIER_STYLES[tier],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function OverlayPill({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-black/20 p-3", className)}>
      <div className="text-[10px] uppercase tracking-[0.24em] text-primary/55">{label}</div>
      <div className="mt-1 text-sm leading-relaxed text-foreground/85 safe-copy">{value}</div>
    </div>
  );
}
