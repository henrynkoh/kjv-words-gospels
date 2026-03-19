import type { AudienceId, KnowledgeLevelId, SituationId } from "@/lib/talkTypes";
import type { Moment } from "@/data/moments";
import type { KJVPassage } from "@/data/kjvPassages";

export interface ObjectionResponse {
  objection: string;
  response: string;
}

export interface TalkTrackResult {
  explanation: string;
  talkTrack: string[];
  application: string[];
  prayer: string;
  objectionsAndResponses: ObjectionResponse[];
}

function audienceTone(audience: AudienceId): string {
  switch (audience) {
    case "orthodox_jewish":
      return "Respectfully honor the seriousness of the question of blasphemy, keep the conversation text-centered, and ask for the hearer's understanding of what Jesus meant.";
    case "gentile_new_believer":
      return "Use simple, reassuring language, emphasize that Jesus' words are meant to lead to life, and invite a response of faith.";
    case "bible_student":
      return "Speak like a careful student of Scripture: note the parallel claims, the logic of Jesus' statements, and how the hearers understood them.";
    case "skeptic_debate":
      return "Lay out the claim clearly, state likely objections, and answer them with Scripture-first reasoning (without insults, without overreaching).";
  }
}

function knowledgeFlavor(level: KnowledgeLevelId): string {
  switch (level) {
    case "beginner":
      return "Keep it short: fewer terms, more direct statements, and gentle prompts.";
    case "intermediate":
      return "Include basic KJV vocabulary/idea-structure and a few careful questions.";
    case "advanced":
      return "Use more precise reasoning and point out connections across the surrounding context (still only citing the provided references).";
  }
}

export function buildFallbackTalkTrack(args: {
  moment: Moment;
  passages: KJVPassage[];
  audience: AudienceId;
  situation: SituationId;
  knowledgeLevel: KnowledgeLevelId;
}): TalkTrackResult {
  const { moment, passages, audience, situation, knowledgeLevel } = args;
  const verseRefs = passages.map((p) => p.ref);

  const primaryRefs = verseRefs.slice(0, 2);
  const otherRefs = verseRefs.slice(2);

  const explanation =
    `In this moment, Jesus speaks a direct claim about who he is (\"${moment.title}\"). ` +
    `The hearers treated it as divine identity; you can anchor the discussion on ${primaryRefs.join(
      " and "
    )}${otherRefs.length ? `, and ${otherRefs.join(", ")}` : ""}. ` +
    `Your job is to let the KJV text do the work: listen, read, and then ask what the words mean.`;

  const talkTrack: string[] = [];
  talkTrack.push(
    `Start by reading (or inviting reading of) ${primaryRefs.join(
      " & "
    )} in KJV. Ask: "When Jesus says this, what does it mean about his identity?"`
  );

  if (situation === "evangelism") {
    talkTrack.push(
      `Then connect the claim to personal need: "If this is true, Jesus is not merely a teacher; he is able to give what he promises."`
    );
  } else if (situation === "personal_doubt") {
    talkTrack.push(
      `Speak gently about fear and uncertainty, and point to Jesus' words as a promise rooted in God's truth. Encourage: "Don't just argue-believe what he said."`
    );
  } else if (situation === "discussion_or_study") {
    talkTrack.push(
      `Ask for the hearer's understanding, then compare how the text presents Jesus and the response of the audience. Keep it scripture-first: ${verseRefs.join(
        ", "
      )}.`
    );
  } else if (situation === "debate_objection") {
    talkTrack.push(
      `State the objection fairly, then answer with Scripture: "In the KJV account, Jesus' claim is not hidden. Look at the exact words at ${verseRefs.join(
        ", "
      )}."`
    );
  } else if (situation === "discipleship_prayer") {
    talkTrack.push(
      `Invite reflection and response: "What would obedience look like this week if Jesus truly is who he claimed to be?"`
    );
  }

  talkTrack.push(
    `Close with a single invitation tailored to the audience: "What would it look like today to trust Jesus on the basis of these words?"`
  );

  const application: string[] = [];
  if (knowledgeLevel === "beginner") {
    application.push(
      `Read one of these passages daily and write the exact claim Jesus makes (with the reference).`
    );
    application.push(`Ask: "How does this claim point me to trust?"`);
    application.push(`Share one sentence of what you learned using the KJV wording.`);
  } else if (knowledgeLevel === "intermediate") {
    application.push(
      `Re-read the passage and identify the specific claim about Jesus' identity (not just the surrounding events).`
    );
    application.push(`Prepare one question that invites the other person to interpret the words themselves.`);
    application.push(`Pray for clarity and humility: ask God to make the meaning plain.`);
  } else {
    application.push(
      `Map the logic of the statement: claim -> interpretation -> human response (stones, worship, judgment).`
    );
    application.push(
      `Form a disciplined discussion plan that stays within the provided references and quotes only what is given.`
    );
    application.push(
      `Turn the study into witness: write a short testimony based on the KJV claim and what it produced in your heart.`
    );
  }

  const prayer =
    `Lord Jesus, you spoke with authority and left no ambiguity about who you are. ` +
    `Teach us to hear your words accurately from the KJV text, and grant faith where there is hesitation. ` +
    `Give us courage to speak truth with love, and humility to listen. In your name, amen.`;

  const objectionBase: ObjectionResponse[] = [
    {
      objection: '"If Jesus claimed divinity, that sounds like blasphemy."',
      response:
        `Start by reading the exact KJV words in context, then ask what the hearers concluded (as the text records). ` +
        `Let the conversation center on the meaning of ${primaryRefs.join(
          " & "
        )}, then invite the other person to explain the claim in their own words.`,
    },
    {
      objection: '"Maybe this is metaphor only."',
      response:
        `Press the question: "What does Jesus mean by what he says?" ` +
        `Then point to how the narrative shows the response to his statements across ${verseRefs.join(
          ", "
        )}.`,
    },
  ];

  const objectionsAndResponses =
    audience === "skeptic_debate"
      ? objectionBase
      : objectionBase.slice(0, situation === "personal_doubt" ? 1 : 2);

  const tunedExplanation =
    explanation +
    " " +
    audienceTone(audience) +
    " " +
    knowledgeFlavor(knowledgeLevel);

  return {
    explanation: tunedExplanation,
    talkTrack,
    application,
    prayer,
    objectionsAndResponses,
  };
}

