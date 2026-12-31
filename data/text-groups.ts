import type { TextKind } from "@/lib/types";

export type TextGroup = {
  id: string;
  title: string;
  /** What this group is, for a reader with no background. */
  plain: string;
  era: string;
  tradition?: "heard" | "remembered";
  /** The page that introduces the whole group. */
  overview?: string;
  kinds: TextKind[];
};

export const textGroups: TextGroup[] = [
  {
    id: "vedas",
    title: "The Vedas",
    plain: "The oldest layer: hymns, chants and the words of the fire ritual.",
    era: "c. 1500–900 BCE",
    tradition: "heard",
    overview: "four-vedas",
    kinds: ["veda", "layer"],
  },
  {
    id: "upanishads",
    title: "The Upanishads",
    plain: "Teachers and students turn from the ritual to the person. Who am I? What does not die?",
    era: "c. 800–300 BCE",
    tradition: "heard",
    overview: "upanishads",
    kinds: ["upanishad"],
  },
  {
    id: "epics",
    title: "The epics and the Gita",
    plain: "Two huge stories test those ideas in families, courts and war. The Gita is a conversation inside one of them.",
    era: "c. 400 BCE–400 CE",
    tradition: "remembered",
    overview: "itihasa",
    kinds: ["epic", "gita"],
  },
  {
    id: "puranas",
    title: "The Puranas",
    plain: "Stories of the gods, the universe and holy places bring the ideas to a wider public.",
    era: "mostly c. 300–1000 CE",
    tradition: "remembered",
    overview: "mahapuranas",
    kinds: ["purana"],
  },
  {
    id: "schools",
    title: "The six schools",
    plain: "Thinkers turn the ideas into careful arguments, and argue with each other.",
    era: "from the last centuries BCE onward",
    overview: "six-darshanas",
    kinds: ["darshana"],
  },
  {
    id: "other-paths",
    title: "Other paths",
    plain: "Buddhists, Jains and skeptics did not accept the Vedas as the final word. They shaped the whole debate.",
    era: "from c. 5th century BCE",
    kinds: ["related"],
  },
];

/** Three texts to suggest to someone who has read none of them. */
export const firstTexts = ["katha-upanishad", "bhagavad-gita", "ramayana"];
