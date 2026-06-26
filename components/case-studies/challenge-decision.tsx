import type { ChallengeDecision as CD } from "@/types";

interface ChallengeDecisionProps {
  pairs: CD[];
}

export function ChallengeDecision({ pairs }: ChallengeDecisionProps) {
  return (
    <div className="flex flex-col gap-3">
      {pairs.map((pair, i) => (
        <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm text-zinc-700 leading-relaxed">
            <strong className="block text-xs font-mono uppercase tracking-wider text-orange-700 mb-1.5">
              Challenge
            </strong>
            {pair.challenge}
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-zinc-700 leading-relaxed">
            <strong className="block text-xs font-mono uppercase tracking-wider text-emerald-700 mb-1.5">
              Decision
            </strong>
            {pair.decision}
          </div>
        </div>
      ))}
    </div>
  );
}
