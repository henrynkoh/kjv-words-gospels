import OpenAI from "openai";
import type { TalkTrackResult } from "@/lib/talkTrackSchema";
import { talkTrackResultSchema } from "@/lib/talkTrackSchema";

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey });
  }

  return openaiClient;
}

export async function generateTalkTrackFromVerses(args: {
  audience: string;
  situation: string;
  knowledgeLevel: string;
  momentTitle: string;
  verseRefs: string[];
  verseTexts: string[];
}): Promise<TalkTrackResult> {
  const openai = getOpenAIClient();

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.7,
    messages: [
      {
        role: "system",
        content:
          "You are a KJV Bible teacher focused on presenting the meaning of Jesus' claims from the given KJV verses. " +
          "Return ONLY valid JSON (no markdown) that matches the required schema. " +
          "Do NOT include any full verse text in the output; cite verse references only. " +
          "Write clearly for the specified audience, situation, and knowledge level.",
      },
      {
        role: "user",
        content: JSON.stringify({
          audience: args.audience,
          situation: args.situation,
          knowledgeLevel: args.knowledgeLevel,
          momentTitle: args.momentTitle,
          verseRefs: args.verseRefs,
          // Including texts helps the model interpret accurately, but we will not output them.
          verseTexts: args.verseTexts,
        }),
      },
      {
        role: "user",
        content:
          "Now produce:\n" +
          "explanation (2-4 sentences), talkTrack (4-8 steps, each a string), application (3-5 bullets as strings), prayer (2-4 sentences), " +
          "objectionsAndResponses (2-4 items with objection and response strings).",
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No response from OpenAI");
  }

  // Some models may wrap JSON in whitespace; JSON.parse handles it.
  const parsed = JSON.parse(content) as unknown;
  return talkTrackResultSchema.parse(parsed);
}

