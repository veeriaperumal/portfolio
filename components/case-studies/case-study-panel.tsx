import type { CaseStudy } from "@/types";
import { LivePill } from "@/components/shared/live-pill";
import { ScopeBadge } from "@/components/shared/scope-badge";
import { TechTags } from "@/components/shared/tech-tags";
import { SnippetBox } from "@/components/shared/snippet-box";
import { ArchitectureDiagram } from "@/components/case-studies/architecture-diagram";
import { ChallengeDecision } from "@/components/case-studies/challenge-decision";
import { ResultCards } from "@/components/case-studies/result-cards";

interface CaseStudyPanelProps {
  study: CaseStudy;
}

export function CaseStudyPanel({ study }: CaseStudyPanelProps) {
  return (
    <article
      id={`panel-${study.id}`}
      className="w-full max-w-[1400px] mx-auto px-6 lg:px-16 xl:px-24 py-12 md:py-20"
      itemScope
      itemType="https://schema.org/Article"
    >
      <header className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-8 pb-10 border-b border-white/10 mb-12">
        <div>
          <p className="text-sm font-mono uppercase tracking-widest text-blue-400 mb-3">
            {study.client}
          </p>
          <h2
            className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-5"
            dangerouslySetInnerHTML={{ __html: study.titleHtml || study.title }}
          />
          <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
            {study.lead}
          </p>
          {study.liveUrl && <LivePill href={study.liveUrl} className="mt-6" />}
        </div>

        <div className="flex flex-col gap-4 md:text-right border-l border-white/5 pl-6">
          {Object.entries(study.meta).map(([key, val]) => (
            <div key={key}>
              <span className="block text-xs font-mono uppercase tracking-widest text-zinc-500 mb-1">{key}</span>
              <span className="text-sm font-medium text-zinc-300">{val}</span>
            </div>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 lg:gap-20">
        <div className="space-y-16">
          {study.scopeBadges && (
            <section>
              <div className="bg-blue-900/10 border border-blue-500/20 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
                <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">Scope of Work</p>
                <h3 className="font-serif text-2xl font-bold text-white mb-5">What I Built vs What I Didn&apos;t</h3>
                <div className="flex flex-wrap gap-2.5">
                  {study.scopeBadges.map((badge) => (
                    <ScopeBadge key={badge.label} label={badge.label} included={badge.included} />
                  ))}
                </div>
              </div>
            </section>
          )}

          <section>
            <p className="text-sm font-mono uppercase tracking-widest text-purple-400 mb-2">{study.problem.kicker}</p>
            <h3 className="font-serif text-3xl font-bold text-white mb-6">{study.problem.heading}</h3>
            <div className="space-y-4 text-zinc-400 text-lg leading-relaxed max-w-3xl">
              {study.problem.paragraphs.map((para, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
              ))}
            </div>
          </section>

          <section>
            <p className="text-sm font-mono uppercase tracking-widest text-purple-400 mb-2">{study.architecture.kicker}</p>
            <h3 className="font-serif text-3xl font-bold text-white mb-6">{study.architecture.heading}</h3>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-2 md:p-6 backdrop-blur-md">
              <ArchitectureDiagram layers={study.architecture.layers} />
            </div>
          </section>

          <section>
            <p className="text-sm font-mono uppercase tracking-widest text-purple-400 mb-2">{study.decisions.kicker}</p>
            <h3 className="font-serif text-3xl font-bold text-white mb-6">{study.decisions.heading}</h3>
            <ChallengeDecision pairs={study.decisions.pairs} />
          </section>

          <section>
            <p className="text-sm font-mono uppercase tracking-widest text-purple-400 mb-2">{study.results.kicker}</p>
            <h3 className="font-serif text-3xl font-bold text-white mb-6">{study.results.heading}</h3>
            <ResultCards cards={study.results.cards} />
          </section>
        </div>

        <aside className="space-y-8">
          <div className="sticky top-40 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">Technologies Used</h4>
            <TechTags tags={study.tags} />
            
            <div className="mt-8 pt-8 border-t border-white/10">
              <SnippetBox label={study.snippet.label} text={study.snippet.text} />
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
