import type { IdeaEntry } from "@/lib/types";

export const ideas: IdeaEntry[] = [
  {
    slug: "rita-dharma",
    title: "Rita and Dharma",
    sanskrit: "ऋत धर्म",
    iast: "ṛta dharma",
    question: "What is the right thing to do?",
    plain:
      "From keeping the world in order to making a painful choice: how ideas of duty grew, and why they were never simple.",
    goodFirst: true,
    summary:
      "From cosmic order to lived duty: the thread that asks what holds a world, a rite, and a life together.",
    body: [
      "In the Rigveda, rita is the fit of things: dawn arrives, rivers keep course, a hymn is spoken in the right way. Truth-telling and ritual accuracy belong to the same order.",
      "Dharma grows from that root and becomes wider. It can mean the sustaining law of a being, the duty of a role, the teaching of a path, or justice in a court. The Mahabharata keeps saying dharma is subtle because a rule that saves one person can wound another.",
      "Later schools do not drop the question. Mimamsa locates dharma in Vedic command. Buddhists speak of dhamma as the teaching and the way things are. The Gita tells Arjuna that his own dharma, even poorly done, is better than another’s well performed.",
    ],
    acrossTime: [
      {
        era: "Vedic hymns",
        textSlug: "rigveda",
        note: "Rita names the order that gods and rites are meant to protect.",
      },
      {
        era: "Student instruction",
        textSlug: "taittiriya-upanishad",
        note: "The graduate is told to speak truth and practice dharma as daily work.",
      },
      {
        era: "Epic crisis",
        textSlug: "mahabharata",
        note: "Dharma becomes a public argument, not only a cosmic pattern.",
      },
      {
        era: "Battlefield teaching",
        textSlug: "bhagavad-gita",
        note: "Svadharma, one’s own duty, is joined to action without clinging.",
      },
      {
        era: "Classical school",
        textSlug: "mimamsa",
        note: "Dharma is defined as the good disclosed by Vedic injunction.",
      },
    ],
    relatedIdeas: ["karma-rebirth", "yajna-jnana-bhakti"],
    relatedTexts: ["rigveda", "mahabharata", "bhagavad-gita", "mimamsa", "ramayana"],
  },
  {
    slug: "atman-brahman",
    title: "Atman and Brahman",
    sanskrit: "आत्मन् ब्रह्मन्",
    iast: "ātman brahman",
    question: "Who am I, really?",
    plain:
      "Is there something in you that never changes, and is it connected to everything else? These writers give very different answers.",
    summary:
      "The self and the vast: the Upanishadic pair that later Vedanta never stops interpreting.",
    body: [
      "Atman begins as breath or self, the living center of a person. Brahman begins as sacred utterance or swelling power, then becomes the name for the ground of all. The Upanishads bring the two words into one inquiry.",
      "The great sayings are short enough to memorize and deep enough to divide schools. Consciousness is Brahman. This self is Brahman. That you are. I am Brahman. Each sentence can be read as identity, as dependence, or as a likeness that still leaves room for a Lord.",
      "Not every Indian school accepts a permanent atman. Buddhism’s anatta is a direct counter-teaching. Jainism keeps many souls. Samkhya keeps many purushas. The correlation is a debate, not a merger.",
    ],
    acrossTime: [
      {
        era: "Rigvedic hint",
        textSlug: "rigveda",
        note: "The real is one, even when sages name it variously.",
      },
      {
        era: "Forest teaching",
        textSlug: "chandogya-upanishad",
        note: "Uddalaka tells Shvetaketu that the subtle essence is the self, and that is what he is.",
      },
      {
        era: "Court dialogue",
        textSlug: "brihadaranyaka-upanishad",
        note: "Yajnavalkya refuses to objectify the self, then identifies it with Brahman.",
      },
      {
        era: "Gita",
        textSlug: "bhagavad-gita",
        note: "The self is unborn; the Lord is the self seated in all beings.",
      },
      {
        era: "Vedanta",
        textSlug: "vedanta",
        note: "Commentators harmonize the sayings as non-dual, qualified, or dual.",
      },
    ],
    relatedIdeas: ["moksha", "bhakti", "purusha-prakriti"],
    relatedTexts: [
      "upanishads",
      "chandogya-upanishad",
      "brihadaranyaka-upanishad",
      "vedanta",
      "buddhism",
    ],
  },
  {
    slug: "karma-rebirth",
    title: "Karma and Rebirth",
    sanskrit: "कर्म पुनर्जन्म",
    iast: "karma punarjanma",
    question: "What happens after death?",
    plain:
      "Many of these writers thought our actions shape another life. Others said there is no proof of one. Hear both sides.",
    goodFirst: true,
    summary:
      "Action that leaves a trace: from ritual result to a moral cosmos of repeated birth.",
    body: [
      "Karma first means action, especially ritual action. In the Brahmanas, a correctly performed rite has a result. The Upanishads begin to moralize and interiorize that logic: as one acts and behaves, so one becomes.",
      "Rebirth, samsara, becomes a shared Indian background. A life is not a single closed room. Desire, ignorance, and unfinished action carry a being onward. Liberation is then not only heaven after a good rite, but release from the round itself.",
      "The schools disagree about the mechanism. Mimamsa speaks of apurva, unseen ritual potency. Nyaya and Vaisheshika speak of adrsta. Jainism treats karma as subtle matter. Buddhism denies a permanent self yet keeps karmic continuity. Charvaka rejects the whole unseen ledger.",
    ],
    acrossTime: [
      {
        era: "Ritual Veda",
        textSlug: "yajurveda",
        note: "Action is exact, and its result is trusted even when delayed.",
      },
      {
        era: "Upanishads",
        textSlug: "brihadaranyaka-upanishad",
        note: "A person becomes what desire and action shape.",
      },
      {
        era: "Gita",
        textSlug: "bhagavad-gita",
        note: "Action continues, but clinging to fruit is what binds.",
      },
      {
        era: "Jain path",
        textSlug: "jainism",
        note: "Karma is described as matter that binds the soul until purified.",
      },
      {
        era: "Materialist critique",
        textSlug: "carvaka",
        note: "If only perception counts, rebirth is an unproved story.",
      },
    ],
    relatedIdeas: ["moksha", "rita-dharma", "yajna-jnana-bhakti"],
    relatedTexts: ["yajurveda", "bhagavad-gita", "jainism", "buddhism", "carvaka"],
  },
  {
    slug: "moksha",
    title: "Moksha",
    sanskrit: "मोक्ष",
    iast: "mokṣa",
    question: "What would it mean to be free?",
    plain:
      "Many of these schools want freedom. They disagree about what traps us, and about what being free is like.",
    summary:
      "Release: the shared name for freedom from bondage, even when schools disagree about what is bound and what freedom feels like.",
    body: [
      "Moksha means release. Other names sit beside it: mukti, nirvana, kaivalya, apavarga. The shared intuition is that ordinary life, however pleasant, is not the last word if ignorance or bondage remains.",
      "The Upanishads often speak of knowing the self and becoming fearless. Samkhya and Yoga speak of isolation of the seer from nature. Nyaya speaks of freedom from pain after false knowledge ends. Vedanta speaks of realizing Brahman. Bhakti texts may speak of dwelling near the Lord.",
      "A useful way to read these writings is to ask each text two questions. What binds? What frees? The answers change. The seriousness of the question does not.",
    ],
    acrossTime: [
      {
        era: "Katha",
        textSlug: "katha-upanishad",
        note: "Nachiketas wants the secret of death, not a longer pleasant life.",
      },
      {
        era: "Mundaka",
        textSlug: "mundaka-upanishad",
        note: "Higher knowledge of the imperishable is what actually frees.",
      },
      {
        era: "Gita",
        textSlug: "bhagavad-gita",
        note: "Liberation can be taught to a person who still has a duty in the world.",
      },
      {
        era: "Yoga",
        textSlug: "yoga",
        note: "Freedom is the seer resting in its own nature when mental movements still.",
      },
      {
        era: "Bhagavata",
        textSlug: "bhagavata-purana",
        note: "Devotion itself can be liberation, not only a means to a later exit.",
      },
    ],
    relatedIdeas: ["atman-brahman", "karma-rebirth", "yoga-mind", "bhakti"],
    relatedTexts: ["upanishads", "bhagavad-gita", "yoga", "vedanta", "buddhism"],
  },
  {
    slug: "yajna-jnana-bhakti",
    title: "Yajna, Jnana, and Bhakti",
    sanskrit: "यज्ञ ज्ञान भक्ति",
    iast: "yajña jñāna bhakti",
    question: "Is it better to act, to know, or to love?",
    plain:
      "Ritual, insight and devotion: three ways to live a spiritual life, and a long argument about which comes first.",
    summary:
      "Three offerings: the outer rite, the inner knowing, and the loving gift of the self. Later teachers keep rearranging their rank.",
    body: [
      "Yajna is sacrifice, the Vedic act of offering into fire with mantra. It trains a culture to give, to speak precisely, and to see the world as interconnected exchange.",
      "Jnana, in the Upanishads, is not information. It is knowing the self or Brahman so thoroughly that the old fear loosens. Ritual knowledge becomes lower knowledge if it never turns around to ask who offers.",
      "Bhakti is loving participation with a personal sacred. The Gita refuses to discard the earlier two. Sacrifice can become offering of action; knowledge can become clear seeing; devotion can become the easiest intimacy for many people. Later Puranas make bhakti public and musical.",
    ],
    acrossTime: [
      {
        era: "Vedic rite",
        textSlug: "four-vedas",
        note: "Yajna is the central religious practice of the early Vedic writings.",
      },
      {
        era: "Upanishadic turn",
        textSlug: "mundaka-upanishad",
        note: "Rites are called unsteady boats if higher knowledge is missing.",
      },
      {
        era: "Gita synthesis",
        textSlug: "bhagavad-gita",
        note: "Action, knowledge, and devotion are gathered for Arjuna’s actual life.",
      },
      {
        era: "Mimamsa",
        textSlug: "mimamsa",
        note: "The rite remains central; the Veda is first a command to do.",
      },
      {
        era: "Puranic bhakti",
        textSlug: "bhagavata-purana",
        note: "Loving remembrance of Krishna becomes a complete path.",
      },
    ],
    relatedIdeas: ["rita-dharma", "moksha", "bhakti"],
    relatedTexts: ["four-vedas", "mundaka-upanishad", "bhagavad-gita", "mimamsa", "bhagavata-purana"],
  },
  {
    slug: "yoga-mind",
    title: "Yoga and the Mind",
    sanskrit: "योग चित्त",
    iast: "yoga citta",
    question: "How can I steady my mind?",
    plain:
      "Long before yoga classes, one of these texts compared the senses to horses that need a steady driver. Others worked out the training.",
    goodFirst: true,
    summary:
      "Training attention: from Upanishadic chariot imagery to Patanjali’s limbs and the Gita’s many yogas.",
    body: [
      "Long before yoga became a global fitness word, Indian texts treated the mind as something that can be educated. Katha’s chariot says the senses are horses; without a steady intellect they run wild.",
      "Patanjali’s Yoga is a darshana of practice. Ethical restraints, observances, posture, breath, withdrawal, concentration, meditation, and absorption form one ladder. The goal is not flexibility. It is the stilling of mental fluctuations so the seer can rest.",
      "The Gita uses yoga more widely: a skill in action, a path of knowledge, a discipline of meditation, a devotion of the heart. Correlation means not collapsing these uses into one modern studio definition.",
    ],
    acrossTime: [
      {
        era: "Katha",
        textSlug: "katha-upanishad",
        note: "Yoga is named as firm holding of the senses.",
      },
      {
        era: "Shvetashvatara",
        textSlug: "shvetashvatara-upanishad",
        note: "Posture, breath, and meditation appear in a theistic Upanishad.",
      },
      {
        era: "Gita",
        textSlug: "bhagavad-gita",
        note: "Yoga is equanimity, skill in action, and many paths of discipline.",
      },
      {
        era: "Patanjali",
        textSlug: "yoga",
        note: "Yoga is defined as stilling the movements of citta.",
      },
      {
        era: "Buddhist training",
        textSlug: "buddhism",
        note: "Meditation and ethics form a parallel Indian science of mind.",
      },
    ],
    relatedIdeas: ["moksha", "purusha-prakriti"],
    relatedTexts: ["katha-upanishad", "bhagavad-gita", "yoga", "samkhya", "buddhism"],
  },
  {
    slug: "purusha-prakriti",
    title: "Purusha and Prakriti",
    sanskrit: "पुरुष प्रकृति",
    iast: "puruṣa prakṛti",
    question: "What in me is watching?",
    plain:
      "Thoughts and moods keep changing. Some thinkers said the part of you that notices them is something else entirely.",
    summary:
      "Seer and nature: Samkhya’s pair, borrowed and revised by Yoga, the Gita, and Goddess traditions.",
    body: [
      "Purusha is the person or consciousness. Prakriti is nature, the source of body, mind, and world-process. Samkhya’s bold claim is that liberation comes from discriminating the two.",
      "The pair is powerful because it is simple. Much of what we call “me” — mood, memory, even intellect — is prakriti moving. The witness is not that movement.",
      "Other schools revise the picture. The Gita speaks of a highest purusha, the Lord, beyond the perishable and the imperishable. Shakta texts may treat prakriti not as a blind source but as living shakti. Advaita may refuse two ultimate principles altogether. The map is still worth learning, because so many later texts assume it.",
    ],
    acrossTime: [
      {
        era: "Late Upanishad",
        textSlug: "shvetashvatara-upanishad",
        note: "Unborn nature and the enjoyer appear beside a ruling Lord.",
      },
      {
        era: "Samkhya",
        textSlug: "samkhya",
        note: "The classical dualism of witness and evolving nature is stated in full.",
      },
      {
        era: "Yoga",
        textSlug: "yoga",
        note: "Practice is how the confusion of seer and seen is undone.",
      },
      {
        era: "Gita",
        textSlug: "bhagavad-gita",
        note: "Field and knower of the field recast the same distinction.",
      },
      {
        era: "Devi Mahatmya",
        textSlug: "markandeya-purana",
        note: "Power, shakti, is praised as the Goddess who acts in the world.",
      },
    ],
    relatedIdeas: ["atman-brahman", "yoga-mind", "moksha"],
    relatedTexts: ["samkhya", "yoga", "bhagavad-gita", "shvetashvatara-upanishad", "markandeya-purana"],
  },
  {
    slug: "bhakti",
    title: "Bhakti",
    sanskrit: "भक्ति",
    iast: "bhakti",
    question: "Can love be a path to God?",
    plain:
      "How devotion moved from a few old verses into stories, songs and everyday life.",
    summary:
      "Loving participation: a thread from late Upanishads through the Gita into Puranas, temples, and regional poetry.",
    body: [
      "Bhakti means sharing or devotion. It is not only emotion. It is a relationship in which the sacred is approached as personal: named, loved, served, remembered.",
      "The Shvetashvatara Upanishad already speaks of devotion to the Lord. The Gita makes bhakti a complete path and shows Krishna as teacher, friend, and cosmic form. The Puranas then give bhakti a narrative world: Krishna’s play, Rama’s reign, Shiva’s grace, Devi’s rescue.",
      "Medieval bhakti poets carry this into Tamil, Hindi, Marathi, Bengali, and other languages. Philosophy does not end when the language becomes song. For many communities, song is how the older Sanskrit arguments become livable.",
    ],
    acrossTime: [
      {
        era: "Theistic Upanishad",
        textSlug: "shvetashvatara-upanishad",
        note: "Devotion to the Lord appears beside knowledge and yoga.",
      },
      {
        era: "Gita",
        textSlug: "bhagavad-gita",
        note: "Bhakti is offered as a direct path, open beyond priestly expertise.",
      },
      {
        era: "Epic memory",
        textSlug: "ramayana",
        note: "Rama becomes both moral exemplar and beloved Lord in later tellings.",
      },
      {
        era: "Bhagavata",
        textSlug: "bhagavata-purana",
        note: "Krishna bhakti is given a full cosmology and a theology of love.",
      },
      {
        era: "Goddess praise",
        textSlug: "markandeya-purana",
        note: "Bhakti also turns toward Devi as supreme refuge.",
      },
    ],
    relatedIdeas: ["moksha", "yajna-jnana-bhakti", "atman-brahman"],
    relatedTexts: [
      "bhagavad-gita",
      "bhagavata-purana",
      "ramayana",
      "shiva-purana",
      "markandeya-purana",
    ],
  },
];

export const ideaBySlug = Object.fromEntries(ideas.map((idea) => [idea.slug, idea]));
