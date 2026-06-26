import type { ArchLayer } from "@/types";
import { cn } from "@/lib/utils";

interface ArchBoxProps {
  label: string;
  color: ArchLayer["color"];
}

const colorStyles: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  green: "bg-emerald-100 text-emerald-700 border-emerald-200",
  amber: "bg-amber-100 text-amber-700 border-amber-200",
  gray: "bg-zinc-100 text-zinc-700 border-zinc-200",
  purple: "bg-purple-100 text-purple-700 border-purple-200",
  red: "bg-red-100 text-red-700 border-red-200",
};

function ArchBox({ label, color }: ArchBoxProps) {
  return (
    <span className={cn("font-mono text-xs px-3 py-1.5 rounded-md border whitespace-nowrap", colorStyles[color])}>
      {label}
    </span>
  );
}

interface ArchitectureDiagramProps {
  layers: ArchLayer[];
}

export function ArchitectureDiagram({ layers }: ArchitectureDiagramProps) {
  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-5 overflow-x-auto">
      {layers.map((layer, i) => (
        <div key={layer.label}>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 min-w-16 shrink-0">
              {layer.label}
            </span>
            <div className="flex gap-1.5 flex-wrap">
              {layer.items.map((item) => (
                <ArchBox key={item} label={item} color={layer.color} />
              ))}
            </div>
          </div>
          {i < layers.length - 1 && (
            <div className="text-zinc-300 text-sm py-0.5 ml-[70px]">↓</div>
          )}
        </div>
      ))}
    </div>
  );
}
