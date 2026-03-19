"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { moments } from "@/data/moments";
import type {
  AudienceId,
  KnowledgeLevelId,
  SituationId,
} from "@/lib/talkTypes";
import {
  audienceOptions,
  knowledgeLevelOptions,
  situationOptions,
} from "@/lib/talkTypes";
import type { TalkTrackResult } from "@/lib/talkTrackSchema";
import { talkTrackResultSchema } from "@/lib/talkTrackSchema";

export default function TalkTrackGenerator({
  initialMomentSlug,
}: {
  initialMomentSlug?: string;
}) {
  const momentLocked = Boolean(initialMomentSlug);
  const defaultMomentSlug =
    initialMomentSlug ?? (moments.length ? moments[0]!.slug : "");

  const [momentSlug, setMomentSlug] = useState<string>(defaultMomentSlug);
  const [audience, setAudience] = useState<AudienceId>(
    audienceOptions[0]!.id as AudienceId
  );
  const [situation, setSituation] = useState<SituationId>(
    situationOptions[0]!.id as SituationId
  );
  const [knowledgeLevel, setKnowledgeLevel] = useState<KnowledgeLevelId>(
    knowledgeLevelOptions[0]!.id as KnowledgeLevelId
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TalkTrackResult | null>(null);
  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/talk-track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          momentSlug,
          audience,
          situation,
          knowledgeLevel,
        }),
      });

      const data = (await res.json()) as { data: unknown; error: string | null };
      if (data.error) {
        setError(data.error);
        setLoading(false);
        return;
      }

      const parsed = talkTrackResultSchema.parse(data.data);
      setResult(parsed);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Failed to generate talk track."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-black/10 bg-white/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-foreground/70" />
            <h2 className="text-lg font-semibold leading-tight">
              Audience-Tailored Talk Track
            </h2>
          </div>
          <p className="mt-1 text-sm text-foreground/70">
            Choose an audience, situation, and knowledge level. The generator will
            craft a Scripture-centered approach using Jesus&apos; KJV claims.
          </p>
        </div>
        <div className="text-xs font-mono text-foreground/50">
          KJV - no verse duplication in output
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {!momentLocked ? (
          <label className="block">
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Moment
            </div>
            <select
              className="mt-1 w-full p-2 rounded-lg border border-black/10 bg-background/40 outline-none focus:ring-2 focus:ring-indigo-300"
              value={momentSlug}
              onChange={(e) => setMomentSlug(e.target.value)}
            >
              {moments.map((m) => (
                <option key={m.id} value={m.slug}>
                  {m.title}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div className="hidden sm:block text-xs font-mono text-foreground/50 col-span-2">
            Moment locked: {moments.find((m) => m.slug === momentSlug)?.title}
          </div>
        )}

        <label className="block">
          <div className="text-xs uppercase tracking-wide text-foreground/60">
            Audience
          </div>
          <select
            className="mt-1 w-full p-2 rounded-lg border border-black/10 bg-background/40 outline-none focus:ring-2 focus:ring-indigo-300"
            value={audience}
            onChange={(e) => setAudience(e.target.value as AudienceId)}
          >
            {audienceOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <div className="text-xs uppercase tracking-wide text-foreground/60">
            Situation
          </div>
          <select
            className="mt-1 w-full p-2 rounded-lg border border-black/10 bg-background/40 outline-none focus:ring-2 focus:ring-indigo-300"
            value={situation}
            onChange={(e) => setSituation(e.target.value as SituationId)}
          >
            {situationOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <div className="text-xs uppercase tracking-wide text-foreground/60">
            Knowledge level
          </div>
          <select
            className="mt-1 w-full p-2 rounded-lg border border-black/10 bg-background/40 outline-none focus:ring-2 focus:ring-indigo-300"
            value={knowledgeLevel}
            onChange={(e) =>
              setKnowledgeLevel(e.target.value as KnowledgeLevelId)
            }
          >
            {knowledgeLevelOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
        >
          {loading ? <Loader2 className="animate-spin" size={16} /> : null}
          {loading ? "Dividing Truth..." : "Generate Talk Track"}
        </button>
        <span className="text-sm text-foreground/60">
          Uses the KJV passages on the moment page.
        </span>
      </div>

      {error ? (
        <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="mt-5 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Explanation
            </div>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed text-foreground">
              {result.explanation}
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Talk Track (steps)
            </div>
            <ol className="mt-2 space-y-2 pl-5">
              {result.talkTrack.map((line, idx) => (
                <li key={idx} className="text-sm leading-relaxed">
                  {line}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Application
            </div>
            <ul className="mt-2 space-y-2 text-sm">
              {result.application.map((line, idx) => (
                <li key={idx} className="leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Prayer
            </div>
            <p className="mt-2 whitespace-pre-wrap leading-relaxed text-foreground">
              {result.prayer}
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wide text-foreground/60">
              Objections & Responses
            </div>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.objectionsAndResponses.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-black/10 bg-background/40 p-3"
                >
                  <div className="text-sm font-semibold">Objection</div>
                  <p className="mt-1 text-sm text-foreground/80">
                    {item.objection}
                  </p>
                  <div className="mt-3 text-sm font-semibold">Response</div>
                  <p className="mt-1 text-sm text-foreground/80">
                    {item.response}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

