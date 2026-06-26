import type { ResultCard } from "@/types";
import { cn } from "@/lib/utils";

interface ResultCardsProps {
  cards: ResultCard[];
}

export function ResultCards({ cards }: ResultCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {cards.map((card, i) => (
        <div
          key={i}
          className={cn(
            "border rounded-xl p-4",
            card.highlighted
              ? "border-blue-300 bg-gradient-to-br from-blue-50 to-indigo-50"
              : "border-zinc-200 bg-white"
          )}
        >
          <div className="font-serif text-2xl md:text-3xl font-bold text-zinc-900 leading-none mb-1.5">
            {card.value}
          </div>
          <div className="text-xs text-zinc-500 leading-snug">
            {card.description}
          </div>
        </div>
      ))}
    </div>
  );
}
