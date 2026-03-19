import Link from "next/link";
import { notFound } from "next/navigation";
import VersePassage from "@/components/VersePassage";
import TalkTrackGenerator from "@/components/TalkTrackGenerator";
import { getMomentBySlug } from "@/data/moments";
import { getPassagesForMoment } from "@/data/kjvPassages";

export default function MomentPage({
  params,
}: {
  params: { slug: string };
}) {
  const moment = getMomentBySlug(params.slug);
  if (!moment) notFound();

  const passages = getPassagesForMoment(moment.id);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-black/10 bg-white/60 p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Moment
            </div>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold leading-tight">
              {moment.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-foreground/80 leading-relaxed">
              {moment.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/moments"
              className="text-sm text-foreground/70 hover:opacity-80 transition-opacity"
            >
              Back to moments
            </Link>
          </div>
        </div>

        <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
          {moment.description}
        </p>
      </section>

      <section className="rounded-2xl border border-black/10 bg-white/40 p-4">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold">KJV Passages (rendered once)</h2>
            <p className="mt-1 text-sm text-foreground/70">
              These are the provided verses for this moment. They are shown in
              full KJV text and are not duplicated elsewhere in the rendered
              verse lists.
            </p>
          </div>
          <div className="text-xs font-mono text-foreground/50">
            {passages.length} passages
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {passages.map((p) => (
            <VersePassage key={p.ref} passage={p} />
          ))}
        </div>
      </section>

      <TalkTrackGenerator initialMomentSlug={moment.slug} />
    </div>
  );
}

