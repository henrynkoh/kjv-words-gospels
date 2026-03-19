import { NextResponse } from "next/server";
import { z } from "zod";
import { getMomentBySlug } from "@/data/moments";
import { getPassagesForMoment } from "@/data/kjvPassages";
import type { AudienceId, KnowledgeLevelId, SituationId } from "@/lib/talkTypes";
import { buildFallbackTalkTrack } from "@/lib/talkTrackFallback";
import { generateTalkTrackFromVerses } from "@/lib/openaiTalk";

const audienceIds = [
  "orthodox_jewish",
  "gentile_new_believer",
  "bible_student",
  "skeptic_debate",
] as const;

const situationIds = [
  "evangelism",
  "personal_doubt",
  "discussion_or_study",
  "debate_objection",
  "discipleship_prayer",
] as const;

const knowledgeLevelIds = ["beginner", "intermediate", "advanced"] as const;

const requestSchema = z.object({
  momentSlug: z.string().min(1),
  audience: z.enum(audienceIds),
  situation: z.enum(situationIds),
  knowledgeLevel: z.enum(knowledgeLevelIds),
});

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    const parsed = requestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { data: null, error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { momentSlug, audience, situation, knowledgeLevel } = parsed.data;
    const moment = getMomentBySlug(momentSlug);
    if (!moment) {
      return NextResponse.json(
        { data: null, error: "Unknown moment." },
        { status: 400 }
      );
    }

    const passages = getPassagesForMoment(moment.id);
    const verseRefs = passages.map((p) => p.ref);
    const verseTexts = passages.map((p) => p.text);

    // Attempt OpenAI generation if available; otherwise use deterministic fallback.
    try {
      const result = await generateTalkTrackFromVerses({
        audience: audience as AudienceId,
        situation: situation as SituationId,
        knowledgeLevel: knowledgeLevel as KnowledgeLevelId,
        momentTitle: moment.title,
        verseRefs,
        verseTexts,
      });

      return NextResponse.json({ data: result, error: null });
    } catch {
      const fallback = buildFallbackTalkTrack({
        moment,
        passages,
        audience: audience as AudienceId,
        situation: situation as SituationId,
        knowledgeLevel: knowledgeLevel as KnowledgeLevelId,
      });
      // Return fallback as a successful result so the UI can render it.
      return NextResponse.json({ data: fallback, error: null });
    }
  } catch {
    return NextResponse.json(
      { data: null, error: "Failed to process request." },
      { status: 500 }
    );
  }
}

