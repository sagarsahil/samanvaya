import type { TextEntry } from "@/lib/types";

export const texts: TextEntry[] = [
  {
    slug: "four-vedas",
    title: "The Four Vedas",
    sanskrit: "चतुर्वेद",
    iast: "caturveda",
    kind: "family",
    era: "c. 1500–900 BCE, oral composition",
    plain:
      "The oldest writings here: four collections of hymns, chants and ritual words, carried by memory long before they were written down.",
    next: {
      slug: "rigveda",
      why: "The oldest of the four, and the easiest one to sample.",
    },
    summary:
      "The oldest layer of these writings: four collections of hymns, chants, ritual formulas, and household rites, preserved by memory for centuries before writing.",
    body: [
      "Veda means knowledge. In this tradition it names a body of heard teaching, Shruti, treated as authoritative because it was received and guarded, not because a single author signed it.",
      "The four Vedas are the Rigveda, Yajurveda, Samaveda, and Atharvaveda. They share a world of fire offerings, praise of powers such as Agni, Indra, and Soma, and a growing question about the order that holds the rite and the cosmos together.",
      "Later texts rarely throw the Vedas away. They reinterpret them. Ritual schools keep the formulas. Upanishads turn from outer offering toward inner knowledge. The Gita and the Puranas still treat Vedic language as a root, even when they open new paths of devotion.",
    ],
    asks: [
      "What holds the world in order?",
      "How should a rite be spoken so that it works?",
      "Who is the hearer behind the hymn?",
    ],
    later: [
      "Brahmanas explain the rites; Aranyakas and Upanishads interiorize them.",
      "Mimamsa builds a science of Vedic duty; Vedanta builds a science of Vedic knowledge.",
      "Epics and Puranas retell Vedic gods inside longer stories of dharma and devotion.",
    ],
    relatedIdeas: ["rita-dharma", "yajna-jnana-bhakti"],
    relatedTexts: ["rigveda", "yajurveda", "samaveda", "atharvaveda", "vedic-layers"],
  },
  {
    slug: "rigveda",
    title: "Rigveda",
    sanskrit: "ऋग्वेद",
    iast: "ṛgveda",
    kind: "veda",
    era: "c. 1500–1200 BCE",
    plain:
      "Songs of praise to fire, dawn, rain and the gods. A few stop to wonder how anything came to exist at all.",
    next: {
      slug: "upanishads",
      why: "Where the wondering in these hymns becomes the main subject.",
    },
    summary:
      "The oldest Veda: a collection of hymns, many of them praise-songs used in solemn rites, already asking what lies behind the gods and the dawn.",
    body: [
      "The Rigveda is arranged in ten books of hymns. Priests recited these verses while the fire was tended. The language is archaic Sanskrit, dense with metaphor: dawn as a shining woman, speech as a cow, the cosmos as a sacrifice.",
      "Most hymns address a divine power for strength, rain, cattle, long life, or victory. A smaller set turns philosophical. The Nasadiya hymn wonders whether anyone, even the highest overseer, knows how existence began.",
      "If you read only one Vedic text for the seed of later Indian philosophy, read the Rigveda with that double ear: ritual praise on the surface, and a pressure toward the One behind the many names.",
    ],
    asks: [
      "How can many gods be true at once?",
      "What was there before being and non-being?",
    ],
    later: [
      "The Samaveda sings Rigvedic verses; the Yajurveda places them inside the rite.",
      "Upanishadic teachers quote Rigvedic confidence that truth is one, even when sages speak of it variously.",
    ],
    relatedIdeas: ["rita-dharma", "atman-brahman"],
    relatedTexts: ["four-vedas", "samaveda", "upanishads"],
    quote: {
      devanagari: "एकं सद् विप्रा बहुधा वदन्ति",
      iast: "ekaṃ sad viprā bahudhā vadanti",
      english: "The real is one; the wise speak of it in many ways.",
      citation: "Rigveda 1.164.46",
    },
  },
  {
    slug: "yajurveda",
    title: "Yajurveda",
    sanskrit: "यजुर्वेद",
    iast: "yajurveda",
    kind: "veda",
    era: "later Vedic period, c. 1200–900 BCE",
    plain:
      "The working handbook of the ritual: what to say, what to do, and when.",
    next: {
      slug: "katha-upanishad",
      why: "A story that begins at a ritual and turns into a talk with Death.",
    },
    summary:
      "The Veda of sacrificial formulas: prose and verse instructions that tell the priest what to say and do as the rite unfolds.",
    body: [
      "Where the Rigveda is mostly hymn, the Yajurveda is mostly procedure. It exists in Black and White recensions, which arrange mantra and explanation differently.",
      "This is the workshop of Vedic ritual. Later Mimamsa takes the Yajurveda’s concern with exact duty and turns it into a full philosophy of action, language, and unseen result.",
      "The Upanishads that grow from Yajurveda schools, such as the Katha, Taittiriya, and Brihadaranyaka in related lineages, keep the sacrificial setting and then ask what the sacrifice is doing inside a person.",
    ],
    asks: [
      "What exact word belongs to this moment of the rite?",
      "How does action produce a result that is not yet visible?",
    ],
    later: [
      "Mimamsa treats Yajurvedic injunction as the model of dharma.",
      "Several principal Upanishads stand in Yajurveda lineages.",
    ],
    relatedIdeas: ["yajna-jnana-bhakti", "karma-rebirth"],
    relatedTexts: ["four-vedas", "mimamsa", "katha-upanishad", "brihadaranyaka-upanishad"],
  },
  {
    slug: "samaveda",
    title: "Samaveda",
    sanskrit: "सामवेद",
    iast: "sāmaveda",
    kind: "veda",
    era: "later Vedic period",
    plain:
      "Mostly verses from the Rigveda, set to melody. Here the singing itself is part of the offering.",
    next: {
      slug: "chandogya-upanishad",
      why: "This teaching belongs to a Samaveda school.",
    },
    summary:
      "The Veda of melody: mostly Rigvedic verses set to chant, showing that sound itself was treated as a sacred technology.",
    body: [
      "Almost every Samaveda verse has a Rigvedic twin. What changes is the music. The chant, saman, is not decoration. It is the offering carried by voice.",
      "The Chandogya Upanishad belongs to a Samaveda school. Its famous teaching Tat tvam asi, “That you are,” grows in a world that already believed sound could join the human and the more-than-human.",
      "The Samaveda is a reminder that Indian philosophy is not only argument. It is also trained attention to breath, pitch, and memory.",
    ],
    asks: [
      "What happens when a hymn is not only spoken but sung?",
      "Can a melody be a form of knowledge?",
    ],
    later: [
      "Chandogya teachers use chant and breath as doorways into the self.",
      "Later bhakti keeps sacred song as a public path, not only a priestly one.",
    ],
    relatedIdeas: ["atman-brahman", "bhakti"],
    relatedTexts: ["four-vedas", "rigveda", "chandogya-upanishad"],
  },
  {
    slug: "atharvaveda",
    title: "Atharvaveda",
    sanskrit: "अथर्ववेद",
    iast: "atharvaveda",
    kind: "veda",
    era: "later Vedic period",
    plain:
      "The Veda closest to home: words for healing, protection, marriage and kings, with some surprising poems about breath and time.",
    next: {
      slug: "mundaka-upanishad",
      why: "A short text linked to this Veda that asks which kind of knowledge matters most.",
    },
    summary:
      "The Veda closest to household life: healing charms, protection rites, royal consecration, and speculative hymns about breath, time, and the leftover of sacrifice.",
    body: [
      "The Atharvaveda was slower to be counted among the three older Vedas, yet it preserves a vivid picture of ordinary hopes: cure this fever, guard this house, bless this marriage, steady this king.",
      "It also contains startling speculative poems. Hymns to breath, to time, and to the remnant of the offering show Vedic thought moving beyond the public soma rite.",
      "The Mundaka and Mandukya Upanishads are traditionally linked with Atharva schools. Their short, sharp teachings on the higher and lower knowledge sit naturally beside this Veda’s mix of practical and visionary speech.",
    ],
    asks: [
      "How does sacred speech enter ordinary life?",
      "What is the power left over after the rite?",
    ],
    later: [
      "Household ritual and later Tantric currents both find ancestors here.",
      "Mundaka’s image of two birds on one tree becomes a classic picture of self and Lord.",
    ],
    relatedIdeas: ["atman-brahman", "moksha"],
    relatedTexts: ["four-vedas", "mundaka-upanishad", "mandukya-upanishad"],
  },
  {
    slug: "vedic-layers",
    title: "Samhita, Brahmana, Aranyaka, Upanishad",
    sanskrit: "संहिता ब्राह्मण आरण्यक उपनिषद्",
    iast: "saṃhitā brāhmaṇa āraṇyaka upaniṣad",
    kind: "layer",
    era: "c. 1200–300 BCE, overlapping layers",
    plain:
      "Each Veda has four parts. They move from chanting, to explaining the ritual, to reflecting on it, to asking who we are.",
    next: {
      slug: "upanishads",
      why: "The last of the four parts, where the big questions come to the front.",
    },
    summary:
      "Each Veda unfolds in four kinds of text: collected mantras, ritual explanation, forest reflection, and teachings on the innermost self.",
    body: [
      "A useful map is not only four Vedas side by side, but four layers inside each Veda. The Samhita is the mantra collection. The Brahmana explains why the rite is built as it is. The Aranyaka carries the rite into the forest and begins to interpret it inwardly. The Upanishad sits at the end, Vedanta, and asks what the rite was always pointing toward.",
      "These layers overlap in time. They are a teaching sequence more than a neat museum timeline. A student might still learn mantras while a forest teacher is already speaking of the self.",
      "This inner movement — from spoken rite, to meaning of rite, to the person who offers — is the first great correlation in these writings. Almost every later school decides where it stands on that path.",
    ],
    asks: [
      "Is the Veda mainly command, explanation, or insight?",
      "Does liberation come from perfect action, or from knowing the actor?",
    ],
    later: [
      "Mimamsa privileges the earlier ritual layer; Vedanta privileges the Upanishads.",
      "The Gita tries to hold action, knowledge, and devotion together.",
    ],
    relatedIdeas: ["yajna-jnana-bhakti", "moksha"],
    relatedTexts: ["four-vedas", "upanishads", "mimamsa", "vedanta"],
  },
  {
    slug: "upanishads",
    title: "The Upanishads",
    sanskrit: "उपनिषद्",
    iast: "upaniṣad",
    kind: "family",
    era: "principal texts c. 800–300 BCE; later Upanishads continue for centuries",
    plain:
      "Conversations between teachers and students about who we really are and what does not die.",
    next: {
      slug: "katha-upanishad",
      why: "A good one to start with, because it tells a story.",
    },
    summary:
      "Sitting-down-near-a-teacher texts that turn Vedic ritual toward the self, consciousness, and liberation. More than a hundred exist; about a dozen are called principal.",
    body: [
      "Upanishad suggests sitting close: a student beside a teacher. The setting is often still Vedic — a fire, a household, a king, a forest — but the question has moved. What is the self that hears? What is the reality that does not die when the body dies?",
      "The principal Upanishads are short, uneven, and unforgettable. They speak in dialogues, riddles, and sudden identifications: this self is Brahman; that thou art; consciousness is Brahman.",
      "They do not form one system. Later Vedanta schools argue for centuries about how to read them. That argument is itself part of Samanvaya: the same sentences become Advaita non-duality, Vishishtadvaita qualified unity, or Dvaita difference, depending on the teacher.",
    ],
    asks: [
      "What is the self?",
      "Is the ground of the world the same as the ground of awareness?",
      "Can liberation be known while living?",
    ],
    later: [
      "Vedanta treats the Upanishads, Gita, and Brahma Sutras as a triple foundation.",
      "Yoga, bhakti, and even some Buddhist debates assume this Upanishadic vocabulary, whether they accept it or not.",
    ],
    relatedIdeas: ["atman-brahman", "moksha"],
    relatedTexts: [
      "vedic-layers",
      "isha-upanishad",
      "katha-upanishad",
      "chandogya-upanishad",
      "brihadaranyaka-upanishad",
      "vedanta",
    ],
  },
  {
    slug: "isha-upanishad",
    title: "Isha Upanishad",
    sanskrit: "ईशोपनिषद्",
    iast: "īśopaniṣad",
    kind: "upanishad",
    era: "late Vedic, often grouped with the earlier principal Upanishads",
    plain:
      "A tiny text about living fully in the world without grabbing at it.",
    next: {
      slug: "bhagavad-gita",
      why: "A similar idea, worked out in a conversation about a very hard choice.",
    },
    summary:
      "A very short Upanishad: the Lord indwells all that moves; enjoy by renouncing; knowledge and action are both needed.",
    body: [
      "The Isha opens with a claim that is ethical and metaphysical at once: whatever moves in this moving world is to be clothed in the Lord. Therefore do not grasp another’s wealth.",
      "It refuses a cheap split between life and liberation. One may wish to live a hundred years doing one’s work, and still seek the deathless. Sight of the self in all beings ends hatred.",
      "Later teachers love this text because it is portable. It can be read as non-dual vision, as theistic indwelling, or as a rule for living without greed.",
    ],
    asks: [
      "Can one act in the world and still be free?",
      "What changes when the self is seen in every being?",
    ],
    later: [
      "The Gita’s teaching of action without clinging sits close to Isha’s mood.",
      "Gandhi and many modern readers treated Isha as a complete ethic in eighteen verses.",
    ],
    relatedIdeas: ["atman-brahman", "yajna-jnana-bhakti", "moksha"],
    relatedTexts: ["upanishads", "bhagavad-gita"],
    quote: {
      devanagari: "ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्",
      iast: "īśā vāsyam idaṃ sarvaṃ yat kiñca jagatyāṃ jagat",
      english: "All this, whatever moves in this moving world, is to be clothed in the Lord.",
      citation: "Isha Upanishad 1",
    },
  },
  {
    slug: "kena-upanishad",
    title: "Kena Upanishad",
    sanskrit: "केनोपनिषद्",
    iast: "kenopaniṣad",
    kind: "upanishad",
    era: "early principal Upanishad",
    plain:
      "Who is doing the thinking when you think? This short text says the answer is not a thing you can point to.",
    next: {
      slug: "isha-upanishad",
      why: "Another very short text, this time about how to live.",
    },
    summary:
      "Named from its first word, kena, “by whom?”: what power moves mind, breath, and speech, if those instruments cannot grasp their own source?",
    body: [
      "The Kena begins by asking who sends the mind, the breath, the eye, and the ear. The answer is not another object. Brahman is the ear of the ear, the mind of the mind.",
      "A story follows: the gods win a victory and grow proud. A mysterious spirit appears. Agni cannot burn a blade of grass; Vayu cannot blow it away. Uma Haimavati then names the power as Brahman.",
      "The lesson is epistemological as much as mystical. The instrument of knowing cannot step outside itself and seize the knower as if it were a thing.",
    ],
    asks: [
      "Who is the agent behind thought?",
      "Why do the gods fail when they treat the sacred as a trophy?",
    ],
    later: [
      "Vedanta uses Kena to say Brahman is not an object of knowledge in the ordinary sense.",
    ],
    relatedIdeas: ["atman-brahman"],
    relatedTexts: ["upanishads", "samaveda"],
  },
  {
    slug: "katha-upanishad",
    title: "Katha Upanishad",
    sanskrit: "कठोपनिषद्",
    iast: "kaṭhopaniṣad",
    kind: "upanishad",
    era: "early to middle principal Upanishad",
    plain:
      "A boy meets Death, turns down every bribe, and asks what happens when a person dies.",
    next: {
      slug: "bhagavad-gita",
      why: "Another conversation at a moment of crisis, with some of the same ideas.",
    },
    summary:
      "Nachiketas bargains with Death and receives a teaching on the self, the chariot of the person, and the two paths of the pleasant and the good.",
    body: [
      "A boy, given away by an angry father, waits three nights at Death’s door. Granted three boons, he asks the last and hardest: what happens to a person after death?",
      "Yama offers wealth and long life first. Nachiketas refuses. The teaching that follows is one of the clearest in the Upanishads: the self is not the body; yoga is steadying the senses; the good and the pleasant pull in different directions.",
      "The chariot image travels far. Body as chariot, intellect as driver, mind as reins, senses as horses: later Yoga and the Gita both speak this language of trained attention.",
    ],
    asks: [
      "What survives death?",
      "How should a person choose between the pleasant and the good?",
    ],
    later: [
      "Yoga psychology and the Gita’s portrait of the steady sage both echo Katha.",
    ],
    relatedIdeas: ["moksha", "yoga-mind", "atman-brahman"],
    relatedTexts: ["upanishads", "yoga", "bhagavad-gita"],
    quote: {
      devanagari: "उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत",
      iast: "uttiṣṭhata jāgrata prāpya varān nibodhata",
      english: "Arise, awake, and learn by approaching the excellent ones.",
      citation: "Katha Upanishad 1.3.14",
    },
  },
  {
    slug: "mundaka-upanishad",
    title: "Mundaka Upanishad",
    sanskrit: "मुण्डकोपनिषद्",
    iast: "muṇḍakopaniṣad",
    kind: "upanishad",
    era: "principal Upanishad",
    plain:
      "There are two kinds of knowing, it says: learning about things, and knowing what never decays.",
    next: {
      slug: "vedanta",
      why: "The thinkers who argued about what verses like these mean.",
    },
    summary:
      "Distinguishes lower knowledge of rites and sciences from higher knowledge of the imperishable, and pictures two birds on one tree.",
    body: [
      "Mundaka says there are two knowledges. Lower knowledge includes the Vedas as ritual learning, grammar, and the sciences. Higher knowledge is that by which the imperishable is known.",
      "The image of two birds is famous: one eats the fruit of the tree, the other looks on. They are companions. One is the experiencing self; the other is the witnessing Lord or higher self, depending on the school that reads it.",
      "The text also says truth alone wins, satyam eva jayate, a line modern India later placed on its emblem. In context it belongs to a teaching about the path of the sages.",
    ],
    asks: [
      "Is ritual learning enough?",
      "What is the difference between experiencing and witnessing?",
    ],
    later: [
      "Dvaita and other theistic Vedantas lean on the two-birds image.",
      "Advaita reads the same verses toward the identity of self and Brahman.",
    ],
    relatedIdeas: ["atman-brahman", "moksha", "yajna-jnana-bhakti"],
    relatedTexts: ["upanishads", "atharvaveda", "vedanta"],
    quote: {
      devanagari: "सत्यमेव जयते नानृतं",
      iast: "satyam eva jayate nānṛtam",
      english: "Truth alone wins, not untruth.",
      citation: "Mundaka Upanishad 3.1.6",
    },
  },
  {
    slug: "mandukya-upanishad",
    title: "Mandukya Upanishad",
    sanskrit: "माण्डूक्योपनिषद्",
    iast: "māṇḍūkyopaniṣad",
    kind: "upanishad",
    era: "principal Upanishad, relatively late among the early group",
    plain:
      "Twelve short verses on being awake, dreaming, sleeping deeply, and what is there through all three.",
    next: {
      slug: "vedanta",
      why: "One branch of this school treats these verses as a foundation.",
    },
    summary:
      "Twelve terse verses on Om and the four quarters of the self: waking, dream, deep sleep, and the fourth, turiya.",
    body: [
      "Mandukya is tiny and architectural. Om has three sounds and a silence. The self has three ordinary states and a fourth that is not a state among states.",
      "Waking knows outer objects. Dream knows inner objects. Deep sleep is a mass of awareness without objects. Turiya is not absence; it is the peaceful ground in which the other three appear.",
      "Gaudapada’s later karika on this Upanishad becomes a foundation for Advaita. The text itself is already a complete map of consciousness for anyone willing to watch their own night and day.",
    ],
    asks: [
      "Who is aware in dream and dreamless sleep?",
      "What does Om point to when sound falls silent?",
    ],
    later: [
      "Advaita Vedanta treats Mandukya as a complete scripture in miniature.",
    ],
    relatedIdeas: ["atman-brahman", "yoga-mind"],
    relatedTexts: ["upanishads", "atharvaveda", "vedanta"],
  },
  {
    slug: "taittiriya-upanishad",
    title: "Taittiriya Upanishad",
    sanskrit: "तैत्तिरीयोपनिषद्",
    iast: "taittirīyopaniṣad",
    kind: "upanishad",
    era: "principal Upanishad",
    plain:
      "Advice to a student leaving school, followed by a search for the real self beneath body, breath and thought.",
    next: {
      slug: "katha-upanishad",
      why: "The search for the self again, this time told as a story.",
    },
    summary:
      "A Yajurveda teaching on education, the five sheaths of the person, and Brahman as existence, consciousness, and infinity.",
    body: [
      "The Taittiriya begins with phonetics and a student’s farewell: speak the truth, practice dharma, honor mother, father, teacher, and guest. Philosophy here starts as a way of life.",
      "It then unpacks the person as five sheaths: food, breath, mind, understanding, and bliss. Each is a self until a subtler one is found. Brahman is defined as satyam jnanam anantam: real, consciousness, infinite.",
      "The closing bliss chapter measures joy from human happiness up to the bliss of Brahman, and finds the realized person unafraid.",
    ],
    asks: [
      "What should a student practice after study?",
      "Which layer of the person is the true self?",
    ],
    later: [
      "Vedanta commentaries treat the five sheaths as a ladder of discrimination.",
    ],
    relatedIdeas: ["rita-dharma", "atman-brahman", "moksha"],
    relatedTexts: ["upanishads", "yajurveda"],
    quote: {
      devanagari: "सत्यं वद धर्मं चर",
      iast: "satyaṃ vada dharmaṃ cara",
      english: "Speak the truth. Walk the path of dharma.",
      citation: "Taittiriya Upanishad 1.11",
    },
  },
  {
    slug: "chandogya-upanishad",
    title: "Chandogya Upanishad",
    sanskrit: "छान्दोग्योपनिषद्",
    iast: "chāndogyopaniṣad",
    kind: "upanishad",
    era: "early principal Upanishad",
    plain:
      "Stories and teachings, including a father showing his proud son that one reality lies behind many forms, and telling him: that you are.",
    next: {
      slug: "vedanta",
      why: "The thinkers who read this father’s words in very different ways.",
    },
    summary:
      "A long Samaveda Upanishad of stories and meditations, including Uddalaka’s teaching to Shvetaketu: Tat tvam asi, That you are.",
    body: [
      "The Chandogya is a treasury. It meditates on Om as udgitha, tells of Satyakama’s search for a teacher, and follows kings and boys through questions about breath, space, and the self.",
      "In the sixth chapter Uddalaka tells his son that in the beginning there was Being alone. Clay, gold, and iron become examples: know one lump, and the products are known. Then comes the refrain: That you are.",
      "This is one of the great mahavakyas, great sayings. Schools differ on whether “that” and “you” are identical without remainder, or related as soul and Lord. The story form matters: a proud student is sent back to learn by looking at the world.",
    ],
    asks: [
      "What is the one substance behind many forms?",
      "How does a teacher correct a student’s pride?",
    ],
    later: [
      "Every Vedanta school must interpret Tat tvam asi.",
    ],
    relatedIdeas: ["atman-brahman"],
    relatedTexts: ["upanishads", "samaveda", "vedanta"],
    quote: {
      devanagari: "तत्त्वमसि",
      iast: "tat tvam asi",
      english: "That you are.",
      citation: "Chandogya Upanishad 6.8.7 and following",
    },
  },
  {
    slug: "brihadaranyaka-upanishad",
    title: "Brihadaranyaka Upanishad",
    sanskrit: "बृहदारण्यकोपनिषद्",
    iast: "bṛhadāraṇyakopaniṣad",
    kind: "upanishad",
    era: "early principal Upanishad",
    plain:
      "A teacher debates scholars at a king’s court, then tells his wife what wealth cannot buy.",
    next: {
      slug: "chandogya-upanishad",
      why: "Another great early Upanishad, with a father teaching his son.",
    },
    summary:
      "The Great Forest Upanishad: Yajnavalkya’s debates, the teaching “not this, not this,” and the saying Aham Brahmasmi, I am Brahman.",
    body: [
      "This is the longest of the early Upanishads. Yajnavalkya debates scholars at King Janaka’s court, then teaches his wife Maitreyi that wealth cannot buy the deathless. What is dear in husband or wife is dear for the sake of the self.",
      "When asked to describe the self, he says neti neti, not this, not this. The self is not an object among objects. Yet the same text can say Aham Brahmasmi: this self is Brahman.",
      "The tension is fruitful. Later non-dualists hear identity. Other readers hear a self that belongs to Brahman without becoming a slogan of ego. Either way, the forest teaching has left the outer fire and entered the person.",
    ],
    asks: [
      "What is dear when we say we love someone?",
      "Can the self be pointed to without being turned into a thing?",
    ],
    later: [
      "Shankara and other Vedantins comment at length on Yajnavalkya’s dialogues.",
    ],
    relatedIdeas: ["atman-brahman", "moksha"],
    relatedTexts: ["upanishads", "yajurveda", "vedanta"],
    quote: {
      devanagari: "अहं ब्रह्मास्मि",
      iast: "ahaṃ brahmāsmi",
      english: "I am Brahman.",
      citation: "Brihadaranyaka Upanishad 1.4.10",
    },
  },
  {
    slug: "shvetashvatara-upanishad",
    title: "Shvetashvatara Upanishad",
    sanskrit: "श्वेताश्वतरोपनिषद्",
    iast: "śvetāśvataropaniṣad",
    kind: "upanishad",
    era: "later principal Upanishad",
    plain:
      "An Upanishad that describes the highest reality as a personal God who can be known and loved.",
    next: {
      slug: "bhagavad-gita",
      why: "It also brings a personal God, knowledge and practice together.",
    },
    summary:
      "A theistic Upanishad: the Lord, Hara or Rudra, is the maker and inner ruler; devotion appears beside knowledge and yoga.",
    body: [
      "Not every Upanishad speaks in the impersonal key. The Shvetashvatara praises a personal Lord who weaves the world, dwells in the heart, and can be known by meditation and grace.",
      "It also uses Samkhya-like language of the unborn female and the enjoyer, and Yoga-like language of steadying the body. The traditions are already mixing streams.",
      "This text is a bridge toward later Shaiva and bhakti theologies, and toward the Gita’s personal God who is still the self of all.",
    ],
    asks: [
      "Is the highest reality personal?",
      "How do yoga, knowledge, and devotion meet?",
    ],
    later: [
      "Theistic Vedanta and Shaiva traditions draw heavily on this Upanishad.",
      "The Gita’s portrait of the Lord in the heart has a close cousin here.",
    ],
    relatedIdeas: ["bhakti", "yoga-mind", "purusha-prakriti"],
    relatedTexts: ["upanishads", "bhagavad-gita", "yoga", "samkhya"],
  },
  {
    slug: "itihasa",
    title: "Itihasa: the Epics",
    sanskrit: "इतिहास",
    iast: "itihāsa",
    kind: "family",
    era: "long composition, roughly 400 BCE–400 CE",
    plain:
      "Two enormous stories about families, war and promises. They show how hard it is to do the right thing.",
    next: {
      slug: "ramayana",
      why: "The shorter of the two, with an easier plot to follow.",
    },
    summary:
      "The Ramayana and Mahabharata: vast story-cycles that carry dharma into courts, forests, wars, and ordinary kinship.",
    body: [
      "Itihasa means “thus it was.” These are not Vedic hymns. They are Smriti, remembered tradition, composed and expanded by many hands. They teach by narrative: what a person does when duty, love, and power collide.",
      "The Ramayana follows Rama’s exile and return. The Mahabharata follows a dynastic war and includes the Bhagavad Gita. Both epics became public scripture, recited in homes as much as studied in schools.",
      "Philosophically, the epics ask a harder question than the forest Upanishads: how does insight survive in a world of promises, violence, and grief?",
    ],
    asks: [
      "What is dharma when every choice wounds someone?",
      "Can a king, a wife, a warrior, or a servant realize the highest?",
    ],
    later: [
      "Puranas expand epic characters into cosmic biographies.",
      "Bhakti poets retell Rama and Krishna in regional languages.",
    ],
    relatedIdeas: ["rita-dharma", "bhakti", "karma-rebirth"],
    relatedTexts: ["ramayana", "mahabharata", "bhagavad-gita"],
  },
  {
    slug: "ramayana",
    title: "Ramayana",
    sanskrit: "रामायण",
    iast: "rāmāyaṇa",
    kind: "epic",
    era: "core composition in the last centuries BCE; later retellings continue",
    plain:
      "A prince accepts exile, his wife is taken, and he goes to war to bring her back. Keeping his word has a cost.",
    next: {
      slug: "mahabharata",
      why: "The other great epic, where right and wrong are harder to tell apart.",
    },
    summary:
      "Valmiki’s epic of Rama: exile, abduction of Sita, alliance, war, and the cost of keeping a word.",
    body: [
      "The Ramayana is often called the first poem, adikavya. Its plot is known across Asia: a prince accepts exile, his wife is taken, a search and a war follow, and the kingdom is restored.",
      "The philosophical weight sits in character. Rama is maryada purushottama, the ideal of measured conduct. Sita, Lakshmana, Hanuman, and even Ravana force questions about loyalty, power, and the danger of a perfect rule.",
      "Later bhakti does not leave Rama as only a moral example. He becomes a beloved Lord. Tulsidas and countless regional poets make the epic a path of devotion, not only a lesson in kingship.",
    ],
    asks: [
      "What does it cost to keep dharma in public life?",
      "How do love and duty bind a household and a kingdom?",
    ],
    later: [
      "Bhakti Ramayanas turn the story into worship.",
      "Puranic and dramatic traditions keep expanding Sita’s and Hanuman’s roles.",
    ],
    relatedIdeas: ["rita-dharma", "bhakti"],
    relatedTexts: ["itihasa", "mahabharata", "bhagavata-purana"],
  },
  {
    slug: "mahabharata",
    title: "Mahabharata",
    sanskrit: "महाभारत",
    iast: "mahābhārata",
    kind: "epic",
    era: "long composition, roughly 400 BCE–400 CE",
    plain:
      "Cousins go to war over a kingdom, and every choice wounds someone. Many smaller stories are folded inside.",
    next: {
      slug: "bhagavad-gita",
      why: "The most famous conversation inside this epic.",
    },
    summary:
      "The longer epic: a war of cousins, a library of side-stories, and a sustained inquiry into dharma under pressure.",
    body: [
      "The Mahabharata is encyclopedic. It holds law, pilgrimage, kingship, women’s vows, animal fables, and the Gita. Tradition says Vyasa compiled it; historically it grew over centuries.",
      "Its famous claim is that what is here may be found elsewhere, and what is not here is nowhere. That is literary pride, and also a map of Smriti: the epic wants to be a complete education.",
      "Dharma in this text is subtle, sukshma. Yudhishthira’s truthfulness, Draupadi’s questions in the assembly hall, Bhishma’s deathbed teaching, and Krishna’s counsel all refuse a one-line rulebook.",
    ],
    asks: [
      "Can a just war still be a moral disaster?",
      "Who is allowed to question dharma in public?",
    ],
    later: [
      "The Gita becomes the epic’s most widely read philosophical core.",
      "Puranas and later law digests keep mining Mahabharata stories.",
    ],
    relatedIdeas: ["rita-dharma", "karma-rebirth", "moksha"],
    relatedTexts: ["itihasa", "bhagavad-gita", "ramayana"],
  },
  {
    slug: "bhagavad-gita",
    title: "Bhagavad Gita",
    sanskrit: "भगवद्गीता",
    iast: "bhagavadgītā",
    kind: "gita",
    era: "often placed c. 2nd century BCE–2nd century CE, within the Mahabharata",
    plain:
      "A warrior does not want to fight his own family. Krishna, his guide, talks him through what to do, and why.",
    next: {
      slug: "yoga",
      why: "The Gita uses the word yoga in many ways. Here it means training the mind.",
    },
    summary:
      "A dialogue on the battlefield: Krishna teaches Arjuna how to act without clinging, and gathers karma, jnana, and bhakti into one path.",
    body: [
      "Arjuna drops his bow. He will not fight his kin. Krishna does not answer with a slogan. Over eighteen chapters he teaches the deathless self, the discipline of action, the vision of the cosmic form, and devotion to a personal Lord who is also the ground of all.",
      "The Gita is Smriti, yet Vedanta counts it with the Upanishads and Brahma Sutras. That is a historical decision of enormous importance: a battlefield conversation becomes a root text of philosophy.",
      "Its samanvaya is explicit. Yoga here is not one technique. It is karma yoga, jnana yoga, dhyana, and bhakti, offered to a person who still has a duty to perform.",
    ],
    asks: [
      "How can one act fully and still be inwardly free?",
      "Is the highest path knowledge, action, or love?",
    ],
    later: [
      "Almost every later Hindu philosopher writes a Gita commentary.",
      "Modern readers from many countries treat it as a portable scripture of work and conscience.",
    ],
    relatedIdeas: [
      "yajna-jnana-bhakti",
      "karma-rebirth",
      "moksha",
      "bhakti",
      "yoga-mind",
      "atman-brahman",
    ],
    relatedTexts: ["mahabharata", "upanishads", "vedanta", "yoga"],
    quote: {
      devanagari: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
      iast: "karmaṇy evādhikāras te mā phaleṣu kadācana",
      english: "Your claim is to the action alone, never to its fruits.",
      citation: "Bhagavad Gita 2.47",
    },
  },
  {
    slug: "mahapuranas",
    title: "The Mahapuranas",
    sanskrit: "महापुराण",
    iast: "mahāpurāṇa",
    kind: "family",
    era: "mostly c. 300–1000 CE, with later layers",
    plain:
      "Big, popular collections of stories about gods, the universe, festivals and holy places, meant for a wide public.",
    next: {
      slug: "bhagavata-purana",
      why: "One of the most loved, centered on Krishna.",
    },
    summary:
      "Eighteen great Puranas: encyclopedias of cosmos, genealogy, sacred places, vows, and devotion, written for a wider public than the Vedic schools.",
    body: [
      "Purana means “ancient lore.” A classic Purana is supposed to speak of creation, re-creation, genealogies, ages of Manu, and the histories of royal lines. In practice the Puranas also teach festivals, temples, pilgrimage, and love of a chosen deity.",
      "They are Smriti, and they are sectarian in a generous sense: Vishnu, Shiva, Devi, and other forms become centers of whole worlds. The same cosmos can be told from more than one altar.",
      "For correlation, the Puranas matter because they carry Upanishadic and epic ideas into story, image, and community. Abstract Brahman becomes a Lord with names; dharma becomes a calendar of vows.",
    ],
    asks: [
      "How does a village, not only a forest school, receive the highest teaching?",
      "Can many divine forms be true without collapsing into one story?",
    ],
    later: [
      "Bhakti movements treat Puranic narrative as living scripture.",
      "Temple culture, festival, and regional retellings grow from this soil.",
    ],
    relatedIdeas: ["bhakti", "rita-dharma", "karma-rebirth"],
    relatedTexts: [
      "vishnu-purana",
      "bhagavata-purana",
      "shiva-purana",
      "markandeya-purana",
    ],
  },
  {
    slug: "vishnu-purana",
    title: "Vishnu Purana",
    sanskrit: "विष्णुपुराण",
    iast: "viṣṇupurāṇa",
    kind: "purana",
    era: "early centuries CE, with later additions",
    plain:
      "The story of the universe, with the god Vishnu holding it together.",
    next: {
      slug: "bhagavata-purana",
      why: "A later Purana from the same tradition, with more focus on love.",
    },
    summary:
      "A relatively systematic Purana of Vishnu: creation, cosmic time, royal genealogies, and the presence of the Lord in the world.",
    body: [
      "The Vishnu Purana is often treated as a clear example of the five-mark Purana pattern. It tells how the universe emerges, how ages turn, and how lineages carry memory.",
      "Vishnu here is not only a heroic god of the epics. He is the supporter of order, entered into creation without being exhausted by it.",
      "Read beside the Gita, this Purana shows the same Lord becoming the subject of a whole cosmology, not only a battlefield teaching.",
    ],
    asks: [
      "How does a personal Lord relate to cosmic time?",
      "What is the purpose of remembering royal and sage lineages?",
    ],
    later: [
      "Later Vaishnava theology and the Bhagavata’s richer devotion build on this ground.",
    ],
    relatedIdeas: ["bhakti", "rita-dharma"],
    relatedTexts: ["mahapuranas", "bhagavata-purana", "bhagavad-gita"],
  },
  {
    slug: "bhagavata-purana",
    title: "Bhagavata Purana",
    sanskrit: "भागवतपुराण",
    iast: "bhāgavatapurāṇa",
    kind: "purana",
    era: "c. 9th–10th century CE, drawing on older Krishna lore",
    plain:
      "Stories of Krishna as a playful child and as the beloved, told to show that love can be a path to God.",
    next: {
      slug: "shiva-purana",
      why: "A different god at the center, and a very different mood.",
    },
    summary:
      "The great Krishna Purana: creation, avatars, and an intense bhakti theology, especially in the tenth book’s life of Krishna.",
    body: [
      "If the Gita is Krishna as teacher, the Bhagavata is Krishna as the beloved center of a cosmos. It retells creation with a devotional accent and then spends its most famous book on childhood, play, and the longing of the gopis.",
      "Philosophically it is not anti-knowledge. It argues that loving devotion can be the ripest form of knowing. Liberation is not only isolation of the self; it can be participation in divine life.",
      "This Purana shaped medieval and modern Vaishnava cultures more than almost any other single text after the Gita.",
    ],
    asks: [
      "Can love of God be a complete path, not a lesser one?",
      "How do stories of divine play teach what argument cannot?",
    ],
    later: [
      "Chaitanya traditions, many poets, and popular Krishna devotion treat the Bhagavata as central.",
    ],
    relatedIdeas: ["bhakti", "moksha", "atman-brahman"],
    relatedTexts: ["mahapuranas", "bhagavad-gita", "vishnu-purana"],
  },
  {
    slug: "shiva-purana",
    title: "Shiva Purana",
    sanskrit: "शिवपुराण",
    iast: "śivapurāṇa",
    kind: "purana",
    era: "medieval compilation with older Shaiva materials",
    plain:
      "Stories of Shiva, who is both a hermit and a husband, both destroyer and refuge.",
    next: {
      slug: "markandeya-purana",
      why: "Here the highest power is a Goddess.",
    },
    summary:
      "A Shaiva Purana of Shiva’s forms, myths, vows, and the claim that the fierce and the gracious Lord are one.",
    body: [
      "The Shiva Purana gathers stories of marriage with Parvati, the linga, ascetic fire, and household grace. Shiva is yogi and husband, destroyer and refuge.",
      "Like other Puranas, it teaches through narrative excess: the point is not a single plot but a world in which the Lord can be approached by vow, pilgrimage, mantra, and love.",
      "Set beside the Shvetashvatara Upanishad, it shows a long Shaiva arc from terse theistic hymn to public mythology.",
    ],
    asks: [
      "How can destruction be a sacred function?",
      "What does it mean to worship a Lord who lives outside ordinary order?",
    ],
    later: [
      "Shaiva bhakti, temple rites, and later Tantric Shaiva streams all converse with this story-world.",
    ],
    relatedIdeas: ["bhakti", "yoga-mind"],
    relatedTexts: ["mahapuranas", "shvetashvatara-upanishad"],
  },
  {
    slug: "markandeya-purana",
    title: "Markandeya Purana",
    sanskrit: "मार्कण्डेयपुराण",
    iast: "mārkaṇḍeyapurāṇa",
    kind: "purana",
    era: "early to middle first millennium CE; Devi Mahatmya often dated later within it",
    plain:
      "Best known for its praise of the great Goddess, whose power rescues the world.",
    next: {
      slug: "samkhya",
      why: "A school whose idea of nature some Goddess traditions later reread.",
    },
    summary:
      "A Purana famous for the Devi Mahatmya, in which the Goddess is praised as the supreme power who restores the worlds.",
    body: [
      "The Markandeya Purana contains dialogues on dharma and death, and it holds the Devi Mahatmya, also called the Durga Saptashati. In that section the Goddess is not a helper of male gods. She is Mahadevi, the great Goddess.",
      "This matters for the map of Indian thought. Ultimate reality is not only Brahman without qualities, or Vishnu, or Shiva. In Shakta traditions it is the Mother’s power, shakti.",
      "The text shows correlation again: Vedic speech-goddess and battle-goddess, epic crisis, and Puranic praise become one theology of rescue.",
    ],
    asks: [
      "Can the highest be praised as Goddess?",
      "What kind of power restores a world that has been overrun?",
    ],
    later: [
      "Navaratri worship and Shakta theology treat the Devi Mahatmya as a living liturgy.",
    ],
    relatedIdeas: ["bhakti", "purusha-prakriti"],
    relatedTexts: ["mahapuranas", "samkhya"],
  },
  {
    slug: "six-darshanas",
    title: "The Six Darshanas",
    sanskrit: "षड्दर्शन",
    iast: "ṣaḍdarśana",
    kind: "family",
    era: "sutra texts mostly c. 2nd century BCE–5th century CE; commentaries continue much later",
    plain:
      "Six schools of thought, each with its own way of asking what is real, how we know it, and how to be free.",
    next: {
      slug: "yoga",
      why: "The most familiar name of the six, though it may not be what you expect.",
    },
    summary:
      "Six classical schools that accept Vedic authority in some form: Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, and Vedanta.",
    body: [
      "Darshana means a way of seeing. These schools are not six religions. They are disciplined viewpoints, each with a root sutra, commentaries, and a favorite set of questions.",
      "They often pair: Nyaya with Vaisheshika, Samkhya with Yoga, Mimamsa with Vedanta. One pair stresses logic and atoms, one pair stresses consciousness and practice, one pair stresses Vedic duty and Vedic knowledge.",
      "Calling them astika usually means they grant the Veda some authority. They still disagree fiercely. Samanvaya here is not pretending they say the same thing. It is seeing how they divide the labor of Indian philosophy.",
    ],
    asks: [
      "What counts as a reliable means of knowledge?",
      "Is liberation freedom of the self from nature, or knowledge of Brahman?",
    ],
    later: [
      "Medieval debate among these schools, and with Buddhists and Jains, sharpens every major doctrine.",
    ],
    relatedIdeas: ["moksha", "purusha-prakriti", "yoga-mind", "atman-brahman"],
    relatedTexts: ["nyaya", "vaisheshika", "samkhya", "yoga", "mimamsa", "vedanta"],
  },
  {
    slug: "nyaya",
    title: "Nyaya",
    sanskrit: "न्याय",
    iast: "nyāya",
    kind: "darshana",
    era: "Nyaya Sutras c. 2nd century CE; rich later logic",
    plain:
      "The school of logic. It asks how you know something is true, and how to argue fairly.",
    next: {
      slug: "buddhism",
      why: "Rivals who debated knowledge with these logicians.",
    },
    summary:
      "The school of logic and debate: how to know truly, how to argue fairly, and how right knowledge loosens suffering.",
    body: [
      "Nyaya begins from a practical hope. Suffering continues while false knowledge continues. So the first task is pramana, the means of valid knowing: perception, inference, comparison, and testimony.",
      "The school builds a careful account of inference, fallacy, and debate. Later Navya-Nyaya becomes one of the most technical philosophical languages in the world.",
      "Nyaya is a gift to every other school. Even Vedanta and Buddhist logicians must answer its demand: show your means of knowledge.",
    ],
    asks: [
      "How do we know that we know?",
      "What makes an argument fail?",
    ],
    later: [
      "Nyaya pairs with Vaisheshika’s atomism and becomes a shared realist toolkit.",
    ],
    relatedIdeas: ["moksha"],
    relatedTexts: ["six-darshanas", "vaisheshika", "buddhism"],
  },
  {
    slug: "vaisheshika",
    title: "Vaisheshika",
    sanskrit: "वैशेषिक",
    iast: "vaiśeṣika",
    kind: "darshana",
    era: "early centuries CE for the sutras; older roots likely",
    plain:
      "A school that tried to list the basic kinds of things that exist, down to atoms.",
    next: {
      slug: "nyaya",
      why: "Its partner school, which asks how we know any of it.",
    },
    summary:
      "The school of distinction: a realist inventory of substances, qualities, motions, universals, and atoms.",
    body: [
      "Vaisheshika tries to list what there is. Earth, water, fire, air, ether, time, space, self, and mind are substances. Qualities such as color and number inhere in them. Atoms combine; worlds form and dissolve.",
      "The self here is a real substance, not a bundle. Liberation comes when the self is no longer entangled with qualities produced by karma.",
      "Read with Nyaya, this is classical Indian realism: the world is structured, knowable, and not merely a projection of mind.",
    ],
    asks: [
      "What are the basic kinds of things?",
      "How do atoms and unseen moral force shape experience?",
    ],
    later: [
      "Nyaya-Vaisheshika becomes the standard opponent and partner of Buddhist and Vedanta metaphysics.",
    ],
    relatedIdeas: ["karma-rebirth", "moksha"],
    relatedTexts: ["six-darshanas", "nyaya"],
  },
  {
    slug: "samkhya",
    title: "Samkhya",
    sanskrit: "सांख्य",
    iast: "sāṃkhya",
    kind: "darshana",
    era: "classical form by the early centuries CE; older roots in Upanishads and epic",
    plain:
      "A school that divides everything in two: nature, which moves and changes, and awareness, which only watches.",
    next: {
      slug: "yoga",
      why: "A similar picture, turned into a practice.",
    },
    summary:
      "The school of enumeration: two principles, purusha and prakriti, and liberation as seeing that consciousness is not the busy world of nature.",
    body: [
      "Samkhya counts tattvas, principles. Prakriti is nature, unmanifest then evolved into intellect, ego, mind, senses, and elements. Purusha is consciousness, many according to classical Samkhya, inactive, witnessing.",
      "Suffering happens when the witness is confused with nature’s dance. Liberation is isolation, kaivalya: seeing clearly that the seer is not the seen.",
      "The Gita, the Yoga Sutras, and many Puranas borrow Samkhya’s map even when they add a Lord or a different metaphysics.",
    ],
    asks: [
      "What in me is aware, and what in me is only nature moving?",
      "How does the world evolve from an unmanifest source?",
    ],
    later: [
      "Yoga takes Samkhya’s map and adds practice and, in Patanjali, Ishvara.",
      "Shakta thought often rereads prakriti as living Goddess rather than inert nature.",
    ],
    relatedIdeas: ["purusha-prakriti", "moksha"],
    relatedTexts: ["six-darshanas", "yoga", "bhagavad-gita", "markandeya-purana"],
  },
  {
    slug: "yoga",
    title: "Yoga Darshana",
    sanskrit: "योगदर्शन",
    iast: "yogadarśana",
    kind: "darshana",
    era: "Yoga Sutras of Patanjali, early centuries CE",
    plain:
      "Training the mind to become still. The postures most people know are only one part of eight.",
    next: {
      slug: "buddhism",
      why: "Another Indian path that trains the mind, with a different view of the self.",
    },
    summary:
      "The school of practice: stilling the movements of mind so that the seer rests in its own nature.",
    body: [
      "Patanjali defines yoga as the cessation of the turnings of awareness, citta-vritti-nirodha. The eight limbs run from ethical restraints to absorption. Asana is one limb, not the whole.",
      "The metaphysics is close to Samkhya, with an added place for Ishvara, a special purusha untouched by affliction. Practice, not only theory, is the road.",
      "Yoga as a darshana is narrower than the many yogas of the Gita. Correlation means holding both: a technical psychology of mind, and a wider name for disciplined paths.",
    ],
    asks: [
      "What is the mind doing when it is not free?",
      "How do ethics, breath, and attention belong to one training?",
    ],
    later: [
      "Medieval and modern yoga cultures expand asana and devotion far beyond the sutras, while still quoting Patanjali.",
    ],
    relatedIdeas: ["yoga-mind", "moksha", "purusha-prakriti"],
    relatedTexts: ["six-darshanas", "samkhya", "bhagavad-gita", "katha-upanishad"],
    quote: {
      devanagari: "योगश्चित्तवृत्तिनिरोधः",
      iast: "yogaś citta-vṛtti-nirodhaḥ",
      english: "Yoga is the stilling of the movements of the mind.",
      citation: "Yoga Sutra 1.2",
    },
  },
  {
    slug: "mimamsa",
    title: "Mimamsa",
    sanskrit: "मीमांसा",
    iast: "mīmāṃsā",
    kind: "darshana",
    era: "Mimamsa Sutras c. 3rd–1st century BCE; major commentaries later",
    plain:
      "A school that reads the Vedas as instructions, and works out exactly what they ask people to do.",
    next: {
      slug: "vedanta",
      why: "The school that answers: the Vedas are also about knowing.",
    },
    summary:
      "The school of Vedic interpretation: dharma is known from injunction, and the Veda is a reliable command to act.",
    body: [
      "Mimamsa, especially Purva Mimamsa, asks what the Veda wants done. Dharma is not first a mystical insight. It is duty disclosed by Vedic command.",
      "The school develops a sophisticated philosophy of language. Words have eternal relation to meanings; a sentence’s force lies in what it enjoins. Ritual action yields an unseen potency, apurva, that later fruits.",
      "Vedanta is sometimes called Uttara Mimamsa, the later inquiry. The pair shows the tradition splitting a question: is the Veda mainly for doing, or for knowing?",
    ],
    asks: [
      "How should a sacred sentence be interpreted?",
      "Does liberation require knowledge, or is heaven won by rite?",
    ],
    later: [
      "Vedanta inherits Mimamsa’s interpretive tools and then argues that the Upanishads teach a fact, not only a command.",
    ],
    relatedIdeas: ["rita-dharma", "yajna-jnana-bhakti", "karma-rebirth"],
    relatedTexts: ["six-darshanas", "yajurveda", "vedanta"],
  },
  {
    slug: "vedanta",
    title: "Vedanta",
    sanskrit: "वेदान्त",
    iast: "vedānta",
    kind: "darshana",
    era: "Brahma Sutras early centuries CE; great commentaries from Shankara onward",
    plain:
      "Thinkers who share the same root texts but disagree on what they mean. Are you and the ultimate reality the same?",
    next: {
      slug: "buddhism",
      why: "A tradition that denies there is a permanent self at all.",
    },
    summary:
      "The end of the Veda: schools that read the Upanishads, Gita, and Brahma Sutras as teaching the nature of Brahman, the self, and liberation.",
    body: [
      "Vedanta means the conclusion of the Veda. Its root text, the Brahma Sutras, is terse almost to the point of code. Commentators supply the system.",
      "The great split is interpretive. Advaita, classically associated with Shankara, teaches non-duality: the self is Brahman, and difference is ultimately superimposed. Vishishtadvaita, associated with Ramanuja, teaches a qualified unity: souls and world are real modes of a personal Brahman. Dvaita, associated with Madhva, teaches eternal difference between God, souls, and matter.",
      "This is Samanvaya under pressure. The same Upanishadic sentences are harmonized in more than one way. A good reader learns the shared texts first, then the commentarial forks.",
    ],
    asks: [
      "Is the self identical with Brahman, dependent on Brahman, or forever distinct?",
      "Is the world appearance, real transformation, or real difference?",
    ],
    later: [
      "Bhakti Vedantas make devotion central without leaving the Upanishadic teachings.",
      "Modern Hindu philosophy is still largely a conversation with these commentaries.",
    ],
    relatedIdeas: ["atman-brahman", "moksha", "bhakti"],
    relatedTexts: [
      "six-darshanas",
      "upanishads",
      "bhagavad-gita",
      "mimamsa",
      "chandogya-upanishad",
    ],
  },
  {
    slug: "buddhism",
    title: "Buddhist Schools",
    sanskrit: "बौद्ध दर्शन",
    iast: "bauddha darśana",
    kind: "related",
    era: "Buddha c. 5th century BCE; philosophical schools for the next millennium and beyond",
    plain:
      "The Buddha taught that suffering has a cause and can end, and that there is no permanent self to hold on to.",
    next: {
      slug: "jainism",
      why: "Another path from the same period, which does believe in souls.",
    },
    summary:
      "A related Indian path that rejects Vedic authority, analyzes suffering and no-self, and becomes a major partner in classical debate.",
    body: [
      "Indian philosophy is larger than the Vedic schools. The Buddha teaches a middle way: suffering has a cause, and the cause can end. Early teachings analyze experience as impermanent, unsatisfactory, and not-self.",
      "Later Buddhist philosophers — Madhyamaka, Yogacara, and logicians such as Dignaga and Dharmakirti — debate emptiness, mind, and valid knowledge with Nyaya and Vedanta.",
      "Correlation here is honest difference. Buddhists and Upanishadic teachers share a world of karma, meditation, and liberation, and they refuse each other’s account of the self.",
    ],
    asks: [
      "If there is no permanent self, who is liberated?",
      "What remains when clinging ends?",
    ],
    later: [
      "Buddhist logic reshapes Indian epistemology; Buddhist missions carry Indian thought across Asia.",
    ],
    relatedIdeas: ["karma-rebirth", "moksha", "yoga-mind"],
    relatedTexts: ["jainism", "nyaya", "vedanta", "carvaka"],
  },
  {
    slug: "jainism",
    title: "Jain Philosophy",
    sanskrit: "जैन दर्शन",
    iast: "jaina darśana",
    kind: "related",
    era: "Mahavira, contemporary with the Buddha; classical Jain philosophy thereafter",
    plain:
      "A path built on not harming living beings, and on the idea that no single viewpoint holds the whole truth.",
    next: {
      slug: "carvaka",
      why: "The skeptics, who doubted karma and an afterlife.",
    },
    summary:
      "A related path of radical non-harm, many-sided truth, and liberation of the jiva from karmic matter.",
    body: [
      "Jain thought treats the soul, jiva, as real and numerous. Karma is subtle matter that sticks to the soul through passion and action. Liberation requires ethics, especially ahimsa, and ascetic purification.",
      "Anekantavada, the many-sidedness of truth, and syadvada, the discipline of “in some respect,” are Jain gifts to Indian debate. A thing can be permanent in one sense and changing in another.",
      "Like Buddhism, Jainism does not take the Veda as final authority. Like the Upanishads, it takes liberation seriously. The shared Indian question remains: how does a living being become free?",
    ],
    asks: [
      "How far must non-harm go?",
      "Can truth be spoken without pretending a single standpoint is complete?",
    ],
    later: [
      "Jain logic and ethics remain a distinct classical school beside the six darshanas.",
    ],
    relatedIdeas: ["karma-rebirth", "moksha", "rita-dharma"],
    relatedTexts: ["buddhism", "carvaka", "six-darshanas"],
  },
  {
    slug: "carvaka",
    title: "Charvaka",
    sanskrit: "चार्वाक",
    iast: "cārvāka",
    kind: "related",
    era: "known mainly through opponents’ reports; classical period",
    plain:
      "The skeptics. Trust what you can perceive, they said, and doubt the talk of another life.",
    next: {
      slug: "nyaya",
      why: "The logicians, who had to defend knowing things we cannot see.",
    },
    summary:
      "The materialist critique: trust perception, doubt unseen karma and afterlife, and take this life as the field of meaning.",
    body: [
      "Charvaka, also called Lokayata, survives mostly in the summaries of its critics. That is a historical caution. Still, the position is clear enough: perception is the reliable means of knowledge; consciousness arises from the body; there is no Vedic heaven to purchase with ritual.",
      "Every tradition needs its sharpest opponent. Charvaka forces Nyaya to defend inference and testimony, and forces religious schools to say why unseen karma should be believed.",
      "Including Charvaka on this map is part of intellectual honesty. Indian philosophy was never a single pious chorus.",
    ],
    asks: [
      "What if only this life can be known?",
      "Why trust scriptures about an unseen result?",
    ],
    later: [
      "Later schools keep answering Charvaka even when few Charvaka texts remain.",
    ],
    relatedIdeas: ["karma-rebirth", "moksha"],
    relatedTexts: ["nyaya", "buddhism", "jainism", "mimamsa"],
  },
];

export const textBySlug = Object.fromEntries(texts.map((text) => [text.slug, text]));
