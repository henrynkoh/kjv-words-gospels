import type { MomentId } from "./moments";
import { normalizeKJVText } from "@/lib/normalizeKJV";

export type KJVRef = string;

export interface KJVPassage {
  ref: KJVRef;
  text: string;
  momentId: MomentId;
}

export const kjvPassages: KJVPassage[] = [
  // Moment 1
  {
    ref: "John 8:56",
    momentId: "moment-1",
    text: normalizeKJVText(
      "Your father Abraham rejoiced to see my day: and he saw it, and was glad."
    ),
  },
  {
    ref: "John 8:58",
    momentId: "moment-1",
    text: normalizeKJVText(
      "Jesus said unto them, Verily, verily, I say unto you, Before Abraham was, I am."
    ),
  },
  {
    ref: "John 8:59",
    momentId: "moment-1",
    text: normalizeKJVText(
      "Then took they up stones to cast at him: but Jesus hid himself, and went out of the temple, going through the midst of them, and so passed by."
    ),
  },

  // Moment 2
  {
    ref: "John 10:30",
    momentId: "moment-2",
    text: normalizeKJVText("I and my Father are one."),
  },
  {
    ref: "John 10:31-33",
    momentId: "moment-2",
    text: normalizeKJVText(
      "Then the Jews took up stones again to stone him. Jesus answered them, Many good works have I shewed you from my Father; for which of those works do ye stone me? The Jews answered him, saying, For a good work we stone thee not; but for blasphemy; and because that thou, being a man, makest thyself God."
    ),
  },
  {
    ref: "John 10:36",
    momentId: "moment-2",
    text: normalizeKJVText(
      "Say ye of him, whom the Father hath sanctified, and sent into the world, Thou blasphemest; because I said, I am the Son of God?"
    ),
  },

  // Moment 3
  {
    ref: "John 5:18",
    momentId: "moment-3",
    text: normalizeKJVText(
      "Therefore the Jews sought the more to kill him, because he not only had broken the sabbath, but said also that God was his Father, making himself equal with God."
    ),
  },
  {
    ref: "John 5:19",
    momentId: "moment-3",
    text: normalizeKJVText(
      "Then answered Jesus and said unto them, Verily, verily, I say unto you, The Son can do nothing of himself, but what he seeth the Father do: for what things soever he doeth, these also doeth the Son likewise."
    ),
  },
  {
    ref: "John 5:23",
    momentId: "moment-3",
    text: normalizeKJVText(
      "That all men should honour the Son, even as they honour the Father. He that honoureth not the Son honoureth not the Father which hath sent him."
    ),
  },

  // Moment 4
  {
    ref: "Matthew 26:63-64",
    momentId: "moment-4",
    text: normalizeKJVText(
      "But Jesus held his peace. And the high priest answered and said unto him, I adjure thee by the living God, that thou tell us whether thou be the Christ, the Son of God. Jesus saith unto him, Thou hast said: nevertheless I say unto you, Hereafter shall ye see the Son of man sitting on the right hand of power, and coming in the clouds of heaven."
    ),
  },
  {
    ref: "Luke 22:70",
    momentId: "moment-4",
    text: normalizeKJVText(
      "Then said they all, Art thou then the Son of God? And he said unto them, Ye say that I am."
    ),
  },

  // Moment 5
  {
    ref: "John 9:35-38",
    momentId: "moment-5",
    text: normalizeKJVText(
      "Jesus heard that they had cast him out; and when he had found him, he said unto him, Dost thou believe on the Son of God? He answered and said, Who is he, Lord, that I might believe on him? And Jesus said unto him, Thou hast both seen him, and it is he that talketh with thee. And he said, Lord, I believe. And he worshipped him."
    ),
  },
  {
    ref: "John 9:39",
    momentId: "moment-5",
    text: normalizeKJVText(
      "And Jesus said, For judgment I am come into this world, that they which see not might see; and that they which see might be made blind."
    ),
  },
  {
    ref: "John 9:41",
    momentId: "moment-5",
    text: normalizeKJVText(
      "Jesus said unto them, If ye were blind, ye should have no sin: but now ye say, We see; therefore your sin remaineth."
    ),
  },

  // Moment 6
  {
    ref: "Mark 14:61-62",
    momentId: "moment-6",
    text: normalizeKJVText(
      "But he held his peace, and answered nothing. Again the high priest asked him, and said unto him, Art thou the Christ, the Son of the Blessed? And Jesus said, I am: and ye shall see the Son of man sitting on the right hand of power, and coming in the clouds of heaven."
    ),
  },
  {
    ref: "Matthew 26:65",
    momentId: "moment-6",
    text: normalizeKJVText(
      "Then the high priest rent his clothes, saying, He hath spoken blasphemy; what further need have we of witnesses? behold, now ye have heard his blasphemy."
    ),
  },
  {
    ref: "Luke 22:71",
    momentId: "moment-6",
    text: normalizeKJVText(
      "And they said, What need we any further witness? for we ourselves have heard of his own mouth."
    ),
  },

  // Moment 7
  {
    ref: "John 6:35",
    momentId: "moment-7",
    text: normalizeKJVText(
      "And Jesus said unto them, I am the bread of life: he that cometh to me shall never hunger; and he that believeth on me shall never thirst."
    ),
  },
  {
    ref: "John 6:41",
    momentId: "moment-7",
    text: normalizeKJVText(
      "The Jews then murmured at him, because he said, I am the bread which came down from heaven."
    ),
  },
  {
    ref: "John 6:51",
    momentId: "moment-7",
    text: normalizeKJVText(
      "I am the living bread which came down from heaven: if any man eat of this bread, he shall live for ever: and the bread that I will give is my flesh, which I will give for the life of the world."
    ),
  },

  // Moment 8
  {
    ref: "John 14:9",
    momentId: "moment-8",
    text: normalizeKJVText(
      "Jesus saith unto him, Have I been so long time with you, and yet hast thou not known me, Philip? he that hath seen me hath seen the Father; and how sayest thou then, Shew us the Father?"
    ),
  },
  {
    ref: "John 14:10",
    momentId: "moment-8",
    text: normalizeKJVText(
      "Believest thou not that I am in the Father, and the Father in me? the words that I speak unto you I speak not of myself: but the Father that dwelleth in me, he doeth the works."
    ),
  },
  {
    ref: "John 14:11",
    momentId: "moment-8",
    text: normalizeKJVText(
      "Believe me that I am in the Father, and the Father in me: or else believe me for the very works' sake."
    ),
  },

  // Moment 9
  {
    ref: "John 11:25",
    momentId: "moment-9",
    text: normalizeKJVText(
      "Jesus said unto her, I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live:"
    ),
  },
  {
    ref: "John 11:26",
    momentId: "moment-9",
    text: normalizeKJVText(
      "And whosoever liveth and believeth in me shall never die. Believest thou this?"
    ),
  },
  {
    ref: "John 11:43-44",
    momentId: "moment-9",
    text: normalizeKJVText(
      "And when he thus had spoken, he cried with a loud voice, Lazarus, come forth. And he that was dead came forth, bound hand and foot with graveclothes: and his face was bound about with a napkin. Jesus saith unto them, Loose him, and let him go."
    ),
  },

  // Moment 10
  {
    ref: "John 8:24",
    momentId: "moment-10",
    text: normalizeKJVText(
      "I said therefore unto you, that ye shall die in your sins: for if ye believe not that I am he, ye shall die in your sins."
    ),
  },
  {
    ref: "John 8:28",
    momentId: "moment-10",
    text: normalizeKJVText(
      "Then said Jesus unto them, When ye have lifted up the Son of man, then shall ye know that I am he, and that I do nothing of myself; but as my Father hath taught me, I speak these things."
    ),
  },
  {
    ref: "John 8:42",
    momentId: "moment-10",
    text: normalizeKJVText(
      "Jesus said unto them, If God were your Father, ye would love me: for I proceeded forth and came from God; neither came I of myself, but he sent me."
    ),
  },
];

export const kjvPassagesByMoment: Record<MomentId, KJVPassage[]> = {
  "moment-1": [],
  "moment-2": [],
  "moment-3": [],
  "moment-4": [],
  "moment-5": [],
  "moment-6": [],
  "moment-7": [],
  "moment-8": [],
  "moment-9": [],
  "moment-10": [],
};

for (const passage of kjvPassages) {
  kjvPassagesByMoment[passage.momentId].push(passage);
}

export function getPassagesForMoment(momentId: MomentId): KJVPassage[] {
  return kjvPassagesByMoment[momentId];
}

