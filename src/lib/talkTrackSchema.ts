import { z } from "zod";

export const objectionResponseSchema = z.object({
  objection: z.string(),
  response: z.string(),
});

export const talkTrackResultSchema = z.object({
  explanation: z.string(),
  talkTrack: z.array(z.string()),
  application: z.array(z.string()),
  prayer: z.string(),
  objectionsAndResponses: z.array(objectionResponseSchema),
});

export type TalkTrackResult = z.infer<typeof talkTrackResultSchema>;

