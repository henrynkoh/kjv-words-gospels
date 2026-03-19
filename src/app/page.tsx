import MomentGrid from "@/components/MomentGrid";
import TalkTrackGenerator from "@/components/TalkTrackGenerator";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-black/10 bg-white/60 p-6">
        <h1 className="text-2xl sm:text-3xl font-semibold leading-tight">
          Rightly Dividing the Word of Truth
        </h1>
        <p className="mt-3 text-sm sm:text-base text-foreground/80 leading-relaxed">
          Explore the 10 &quot;Jesus claimed divinity&quot; moments and see every provided
          KJV passage (rendered once, with no verse duplication). Use the
          Audience-Tailored Talk Track generator to craft Scripture-centered
          discussion prompts.
        </p>
        <div className="mt-4 text-xs text-foreground/60">
          Tip: If you don&apos;t set <code>OPENAI_API_KEY</code>, the generator uses
          deterministic templates (still referencing the exact verse passages
          on each moment).
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">The 10 Moments</h2>
            <p className="mt-1 text-sm text-foreground/70">
              Click any moment to read the KJV passages and generate a talk
              track tailored to your audience and situation.
            </p>
          </div>
          <div className="hidden sm:block text-xs font-mono text-foreground/50">
            10 moments - 29 unique passages
          </div>
        </div>
        <div className="mt-4">
          <MomentGrid />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <TalkTrackGenerator initialMomentSlug="i-am-before-abraham" />
        </div>
        <div className="lg:col-span-3 rounded-2xl border border-black/10 bg-white/40 p-5">
          <h3 className="text-base font-semibold">What &quot;tailored&quot; means</h3>
          <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
            The generator adjusts the explanation and prompts depending on the
            audience, the situation (evangelism vs. debate objections vs.
            prayer), and your chosen knowledge level.
          </p>
          <div className="mt-4 text-sm text-foreground/70 space-y-2">
            <p>
              1. It anchors discussion on Jesus&apos; KJV identity claims in each
              moment.
            </p>
            <p>
              2. It keeps the talk track output distinct from the verse text
              (the verses appear on the moment page).
            </p>
            <p>
              3. It stays respectful and focused on letting Scripture answer the
              question.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
