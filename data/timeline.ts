import type { TimelineEvent } from "@/lib/types";

export const timeline: TimelineEvent[] = [
  {
    id: "rigvedic",
    era: "c. 1500–1200 BCE",
    title: "Rigvedic hymns",
    summary:
      "Oral praise-songs take shape. Rita, the fire rite, and the first philosophical hymns already sit together.",
    textSlugs: ["rigveda", "four-vedas"],
    ideaSlugs: ["rita-dharma", "yajna-jnana-bhakti"],
  },
  {
    id: "other-vedas",
    era: "c. 1200–900 BCE",
    title: "The other Vedas and ritual science",
    summary:
      "Yajurveda, Samaveda, and Atharvaveda widen the Vedic collection into procedure, chant, and household life.",
    textSlugs: ["yajurveda", "samaveda", "atharvaveda"],
    ideaSlugs: ["yajna-jnana-bhakti", "karma-rebirth"],
  },
  {
    id: "brahmana-layers",
    era: "c. 900–600 BCE",
    title: "Brahmanas and the meaning of rite",
    summary:
      "Prose explanations ask why the sacrifice is built as it is. The inner layers of each Veda become visible.",
    textSlugs: ["vedic-layers", "yajurveda"],
    ideaSlugs: ["yajna-jnana-bhakti", "rita-dharma"],
  },
  {
    id: "early-upanishads",
    era: "c. 800–400 BCE",
    title: "Early Upanishads",
    summary:
      "Teachers turn from outer offering to the self. Atman, Brahman, and the hope of release become central words.",
    textSlugs: ["upanishads", "brihadaranyaka-upanishad", "chandogya-upanishad", "katha-upanishad"],
    ideaSlugs: ["atman-brahman", "moksha"],
  },
  {
    id: "shramana",
    era: "c. 5th century BCE",
    title: "Buddhist and Jain paths",
    summary:
      "Renouncer movements question Vedic authority and offer other maps of karma, self, and liberation.",
    textSlugs: ["buddhism", "jainism"],
    ideaSlugs: ["karma-rebirth", "moksha", "yoga-mind"],
  },
  {
    id: "epics",
    era: "c. 400 BCE–400 CE",
    title: "The epics take public form",
    summary:
      "Ramayana and Mahabharata carry dharma into story. Philosophy leaves the forest and enters kinship, kingship, and war.",
    textSlugs: ["itihasa", "ramayana", "mahabharata"],
    ideaSlugs: ["rita-dharma", "bhakti"],
  },
  {
    id: "gita",
    era: "c. 2nd century BCE–2nd century CE",
    title: "Bhagavad Gita",
    summary:
      "A battlefield dialogue gathers action, knowledge, and devotion, and later becomes a root text of Vedanta.",
    textSlugs: ["bhagavad-gita", "mahabharata"],
    ideaSlugs: ["yajna-jnana-bhakti", "bhakti", "moksha"],
  },
  {
    id: "sutras",
    era: "c. 2nd century BCE–5th century CE",
    title: "Darshana sutras",
    summary:
      "Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, and Vedanta crystallize as schools with root texts and debates.",
    textSlugs: ["six-darshanas", "yoga", "vedanta", "nyaya"],
    ideaSlugs: ["purusha-prakriti", "yoga-mind", "atman-brahman"],
  },
  {
    id: "puranas",
    era: "c. 300–1000 CE",
    title: "Puranic worlds",
    summary:
      "Mahapuranas tell cosmos, place, and devotion for a wider public. Vishnu, Shiva, and Devi become centers of whole literatures.",
    textSlugs: ["mahapuranas", "vishnu-purana", "bhagavata-purana", "markandeya-purana"],
    ideaSlugs: ["bhakti", "rita-dharma"],
  },
  {
    id: "commentators",
    era: "c. 8th–13th century CE",
    title: "Vedanta commentators",
    summary:
      "Shankara, Ramanuja, Madhva, and others write the great commentaries. Shared texts, several harmonies.",
    textSlugs: ["vedanta", "upanishads", "bhagavad-gita"],
    ideaSlugs: ["atman-brahman", "bhakti", "moksha"],
  },
  {
    id: "bhakti-poets",
    era: "c. 6th–17th century CE",
    title: "Bhakti in many languages",
    summary:
      "Alvars, Nayanars, and later poet-saints carry epic and Puranic devotion into regional song.",
    textSlugs: ["ramayana", "bhagavata-purana", "shiva-purana"],
    ideaSlugs: ["bhakti"],
  },
];
