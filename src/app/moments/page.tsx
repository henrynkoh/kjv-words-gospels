import MomentGrid from "@/components/MomentGrid";
import TalkTrackGenerator from "@/components/TalkTrackGenerator";

export default function MomentsIndexPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-black/10 bg-white/60 p-6">
        <h1 className="text-2xl sm:text-3xl font-semibold leading-tight">
          Moments of Jesus&apos; Divinity Claims (KJV)
        </h1>
        <p className="mt-3 text-sm sm:text-base text-foreground/80 leading-relaxed">
          Each moment shows the exact KJV passages provided (each passage is
          rendered once across the site - no redundancy or omissions).
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <MomentGrid />
        </div>
        <div className="lg:col-span-3">
          <TalkTrackGenerator />
        </div>
      </div>
    </div>
  );
}

