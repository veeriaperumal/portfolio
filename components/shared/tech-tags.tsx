import type { TechTag as TechTagType } from "@/types";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────────────────────
 * TechTags — renders a row of colored technology tag badges
 * Usage: <TechTags tags={caseStudy.tags} />
 * ────────────────────────────────────────────────────────────── */

interface TechTagsProps {
  tags: TechTagType[];
}

const variantStyles: Record<string, string> = {
  default:
    "bg-blue-50 text-blue-700 border-blue-200",
  green:
    "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber:
    "bg-amber-50 text-amber-700 border-amber-200",
};

export function TechTags({ tags }: TechTagsProps) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {tags.map((tag, i) => (
        <span
          key={`${tag.label}-${i}`}
          className={cn(
            "font-mono text-xs px-2.5 py-1 rounded border",
            variantStyles[tag.variant || "default"]
          )}
        >
          {tag.label}
        </span>
      ))}
    </div>
  );
}
