export type AudienceId =
  | "orthodox_jewish"
  | "gentile_new_believer"
  | "bible_student"
  | "skeptic_debate";

export type SituationId =
  | "evangelism"
  | "personal_doubt"
  | "discussion_or_study"
  | "debate_objection"
  | "discipleship_prayer";

export type KnowledgeLevelId = "beginner" | "intermediate" | "advanced";

export const audienceOptions: { id: AudienceId; label: string }[] = [
  { id: "orthodox_jewish", label: "Orthodox Jewish (skeptic)" },
  { id: "gentile_new_believer", label: "New believer (Gentile/anyone)" },
  { id: "bible_student", label: "Bible student (study)" },
  { id: "skeptic_debate", label: "Debate-ready skeptic" },
];

export const situationOptions: { id: SituationId; label: string }[] = [
  { id: "evangelism", label: "Evangelism / witness" },
  { id: "personal_doubt", label: "Personal doubt / fear" },
  { id: "discussion_or_study", label: "Discussion / Bible study" },
  { id: "debate_objection", label: "Debate objections" },
  { id: "discipleship_prayer", label: "Discipleship & prayer" },
];

export const knowledgeLevelOptions: { id: KnowledgeLevelId; label: string }[] =
  [
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
  ];

