import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ArchFrameProps {
  children: ReactNode;
  className?: string;
}

/** Bingkai lengkung mihrab untuk foto utama agar memberi aksen pesantren modern. */
export function ArchFrame({ children, className }: ArchFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-card)] border border-line bg-surface p-2 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="overflow-hidden rounded-t-[999px] rounded-b-[calc(var(--radius-card)-0.375rem)]">
        {children}
      </div>
    </div>
  );
}
