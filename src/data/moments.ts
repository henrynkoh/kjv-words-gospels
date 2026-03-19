export type MomentId =
  | "moment-1"
  | "moment-2"
  | "moment-3"
  | "moment-4"
  | "moment-5"
  | "moment-6"
  | "moment-7"
  | "moment-8"
  | "moment-9"
  | "moment-10";

export interface Moment {
  id: MomentId;
  slug: string;
  title: string;
  subtitle: string;
  category: "Jesus claimed divinity";
  description: string;
}

export const moments: Moment[] = [
  {
    id: "moment-1",
    slug: "i-am-before-abraham",
    title: "Before Abraham was, I am.",
    subtitle: 'Eternal identity in the "I AM" showdown.',
    category: "Jesus claimed divinity",
    description:
      "Jesus explicitly claims eternal existence - so directly that it provokes an immediate attempt to stone him.",
  },
  {
    id: "moment-2",
    slug: "one-with-the-father",
    title: "I and my Father are one.",
    subtitle: "Oneness that the hearers call blasphemy.",
    category: "Jesus claimed divinity",
    description:
      "Jesus ties his claim to God's works and honor, and the response is fierce: stones, accusations, and escalation.",
  },
  {
    id: "moment-3",
    slug: "making-himself-equal-with-god",
    title: "Making himself equal with God.",
    subtitle: "The Son's equality and authority.",
    category: "Jesus claimed divinity",
    description:
      "Jesus teaches the unity of his works and honor with the Father - an argument that triggers deadly intent.",
  },
  {
    id: "moment-4",
    slug: "christ-trial-claim-son-of-god",
    title: "Tell us whether thou be the Christ, the Son of God.",
    subtitle: "Trial testimony that seals the offense.",
    category: "Jesus claimed divinity",
    description:
      "In the high priest's hearing, Jesus speaks like the One promised by God - so the question becomes: Christ or blasphemy?",
  },
  {
    id: "moment-5",
    slug: "believe-and-worship-the-son-of-god",
    title: "Dost thou believe on the Son of God?",
    subtitle: "Revelation received, worship given.",
    category: "Jesus claimed divinity",
    description:
      "Jesus confronts the heart with judgment: the blind will see, and the self-confident will be shown to be truly blind.",
  },
  {
    id: "moment-6",
    slug: "i-am-and-son-of-man-at-right-hand",
    title: "I am: and ye shall see the Son of man...",
    subtitle: "A public declaration and a sentence of blasphemy.",
    category: "Jesus claimed divinity",
    description:
      "Jesus' statement is taken as blasphemy - and witnesses, rent garments, and the public verdict follow.",
  },
  {
    id: "moment-7",
    slug: "bread-of-life-claim",
    title: "I am the bread of life.",
    subtitle: 'Identity that "murmurs" cannot stomach.',
    category: "Jesus claimed divinity",
    description:
      "The bread claim is not a symbol only - it is Jesus' own identity offered for life, and it triggers rejection.",
  },
  {
    id: "moment-8",
    slug: "see-the-father-in-me",
    title: "He that hath seen me hath seen the Father.",
    subtitle: "The Father and Son dwell together.",
    category: "Jesus claimed divinity",
    description:
      "Jesus makes the unseen Father visible in himself - so belief is demanded with increasing clarity.",
  },
  {
    id: "moment-9",
    slug: "resurrection-and-life",
    title: "I am the resurrection, and the life.",
    subtitle: "Eternal life claimed in a real miracle.",
    category: "Jesus claimed divinity",
    description:
      "Jesus claims power over death and calls for belief - then the words become public evidence.",
  },
  {
    id: "moment-10",
    slug: "i-am-he-unto-death",
    title: "If ye believe not that I am he, ye shall die in your sins.",
    subtitle: 'Life-or-death stakes in Jesus\' "I AM."',
    category: "Jesus claimed divinity",
    description:
      "Jesus frames unbelief as deadly, then grounds his claim in mission and divine origin.",
  },
];

export function getMomentBySlug(slug: string): Moment | null {
  return moments.find((m) => m.slug === slug) ?? null;
}

