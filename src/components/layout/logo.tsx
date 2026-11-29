import Link from "next/link";

import { brandMark } from "@/config/brand-mark";
import { doctorName } from "@/config/site";
import { cn } from "@/lib/utils";

// Bone mark in its tile. src/app/icon.svg is the same drawing with fixed colors.
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox={brandMark.viewBox} fill="none" aria-hidden className={cn("size-8", className)}>
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="9"
        className="fill-primary/10 stroke-primary/40"
        strokeWidth="1.5"
      />
      <path
        d={brandMark.path}
        className="stroke-primary"
        strokeWidth={brandMark.strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The wordmark doubles as the home link. The name is set in the serif, like
// the headings.
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex shrink-0 items-center gap-2.5 rounded-full whitespace-nowrap focus-ring",
        className,
      )}
    >
      <BrandMark />
      <span className="font-heading text-title-md font-semibold text-foreground">{doctorName}</span>
    </Link>
  );
}
