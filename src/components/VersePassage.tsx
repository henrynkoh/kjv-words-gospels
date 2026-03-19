import type { KJVPassage } from "@/data/kjvPassages";

export default function VersePassage({ passage }: { passage: KJVPassage }) {
  return (
    <section className="rounded-xl border border-black/10 bg-white/70 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-xs uppercase tracking-wide text-foreground/60">
          KJV passage
        </div>
        <div className="text-xs font-mono text-foreground/60">
          {passage.ref}
        </div>
      </div>
      <p className="mt-3 whitespace-pre-wrap leading-relaxed text-foreground">
        &quot;{passage.text}&quot;
      </p>
    </section>
  );
}

