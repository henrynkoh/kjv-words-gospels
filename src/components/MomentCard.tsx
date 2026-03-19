import Link from "next/link";
import type { Moment } from "@/data/moments";

export default function MomentCard({ moment }: { moment: Moment }) {
  return (
    <Link
      href={`/moments/${moment.slug}`}
      className="block rounded-xl border border-black/10 bg-white/60 dark:bg-black/20 p-4 hover:bg-white/80 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-foreground/70">
            Jesus claimed divinity
          </div>
          <h3 className="mt-1 text-lg font-semibold leading-tight">
            {moment.title}
          </h3>
          <p className="mt-1 text-sm text-foreground/80">{moment.subtitle}</p>
        </div>
        <div className="text-foreground/50 text-sm font-mono">{moment.id}</div>
      </div>
    </Link>
  );
}

