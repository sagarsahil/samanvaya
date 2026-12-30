import type { LineEntry } from "@/lib/types";

export const lines: LineEntry[] = [
  {
    slug: "tat-tvam-asi",
    title: "Tat tvam asi",
    summary:
      "A father says three words to his son. Three schools of Vedanta hear three different truths about the self and God.",
    quote: {
      devanagari: "स आत्मा तत्त्वमसि श्वेतकेतो",
      iast: "sa ātmā tat tvam asi śvetaketo",
      english: "That is the self. That you are, Shvetaketu.",
      citation: "Chandogya Upanishad 6.8.7, repeated through 6.16.3",
    },
    textSlug: "chandogya-upanishad",
    setting: [
      "Shvetaketu comes home after twelve years of study, proud of what he knows. His father, Uddalaka, asks whether he has learned the one thing by which everything else is known. He has not.",
      "So Uddalaka teaches him with ordinary things: a bird tied to a string, honey gathered from many flowers, rivers entering the sea, a seed too small to see into, salt dissolved in water. Each time he points to a subtle essence that everything depends on. Each time he ends with the same line. He says it nine times.",
      "No Vedanta school could pass over a line repeated nine times. But what does it say about the student and the source of all things?",
    ],
    hinge: {
      title: "The same sound, divided two ways",
      body: "Sanskrit runs words together. When ātmā is followed by tat or by atat, the ending and the beginning merge into the same sound. The ear cannot tell the two apart. Most readers divide the line the first way. Madhva divides it the second way.",
      splits: [
        {
          devanagari: "आत्मा + तत् + त्वम् + असि",
          iast: "ātmā + tat + tvam + asi",
          english: "the self; that you are",
        },
        {
          devanagari: "आत्मा + अतत् + त्वम् + असि",
          iast: "ātmā + atat + tvam + asi",
          english: "the self; not that you are",
        },
      ],
    },
    readings: [
      {
        id: "shankara",
        teacher: "Shankara",
        school: "Advaita, non-dual Vedanta",
        era: "c. 8th century CE",
        rendering: "You are that, with no difference at all.",
        that: "Brahman, the one reality",
        you: "Your true self, once body, senses, and mind are no longer mistaken for it",
        relation: "Identity",
        body: [
          "For Shankara the line states a fact that is already so. The self does not travel to Brahman or grow into it. It has only been mistaken for something smaller.",
          "His comparison is a rope taken for a snake. When you see the rope, nothing happens to the snake. It was never there. In the same way, knowing Brahman ends the belief in a separate individual self.",
          "What seems to divide the self from Brahman comes from limiting conditions such as the body and mind, and he says these do not belong to its real nature.",
        ],
        challenge:
          "Ramanuja objects: if Brahman is perfect knowledge, how could ignorance ever belong to it? And if the two words mean exactly the same thing, why use two?",
        source: {
          label: "Vedanta-Sutras with Shankara’s commentary",
          detail: "George Thibaut, 1890. See the comments on 1.1.6, 1.3.19, and 2.1.14.",
          href: "https://www.gutenberg.org/ebooks/16295",
          host: "Project Gutenberg",
        },
      },
      {
        id: "ramanuja",
        teacher: "Ramanuja",
        school: "Vishishtadvaita, qualified non-dual Vedanta",
        era: "11th–12th century CE",
        rendering: "You belong to that, as a body belongs to its self.",
        that: "Brahman, the all-knowing Lord and cause of the world",
        you: "The same Brahman, as the inner self of your individual soul",
        relation: "One reality, with real distinctions inside it",
        body: [
          "Ramanuja begins with grammar. When two words are set side by side to name one thing, each should add something. “That” and “you” name one Brahman under two aspects.",
          "“That” points to the Lord who made the world. “You” points to the same Lord, who has the individual soul as his body and rules it from within. The soul is real, and it never exists apart from him.",
          "He also looks back to the start of the lesson, where Being thinks, “may I be many.” A teaching of bare oneness, he says, would contradict it.",
        ],
        challenge:
          "Shankara’s commentary presses the other way: in the clay example only the clay is called true. If the many things were just as real, how could knowing the one set anyone free?",
        source: {
          label: "Vedanta-Sutras with Ramanuja’s commentary",
          detail: "George Thibaut, 1904. See the comments on 1.1.1 and 1.1.13.",
          href: "https://www.gutenberg.org/ebooks/7297",
          host: "Project Gutenberg",
        },
      },
      {
        id: "madhva",
        teacher: "Madhva",
        school: "Dvaita, dualist Vedanta",
        era: "13th century CE",
        rendering: "You are not that.",
        that: "Vishnu, independent and perfect",
        you: "The individual soul, always dependent on him",
        relation: "Real and lasting difference",
        body: [
          "Madhva divides the sounds as atat tvam asi: not that, you are. The line then corrects Shvetaketu’s pride. A student who thinks he knows everything is told that he is not God.",
          "He reads the lesson’s examples as pictures of dependence. In deep sleep even a proud person is helpless and rests in the Lord. The tied bird, however far it flies, comes back to what holds it.",
          "Freedom, for Madhva, comes from knowing the Lord’s greatness and one’s own difference from him, and from worship.",
        ],
        challenge:
          "Many readers find this division of the words strained. Later writers in Madhva’s own school also offered ways to keep “that” and still avoid identity, such as “you are like that” or “you depend on that.”",
        source: {
          label: "Chandogya Upanishad with Madhva’s commentary",
          detail:
            "Srisa Chandra Vasu, 1909. See 6.8.7. The translator’s own notes are mixed in with the commentary.",
          href: "https://www.wisdomlib.org/hinduism/book/chandogya-upanishad-madhva-commentary/d/doc626614.html",
          host: "Wisdom Library",
        },
      },
    ],
    modern: {
      title: "A modern question about the grammar",
      body: [
        "In 1986 the Sanskrit scholar Joel Brereton asked what the line meant before the schools took it up. In the prose of this period, he argued, “you are that” should be sa tvam asi. The neuter tat works better as “in that way.”",
        "On his reading the father says: everything lives by this invisible essence, and that is how you are too. The line does not name Brahman directly. It tells Shvetaketu to see himself as he has just learned to see the tree and the whole world.",
      ],
      source: {
        label: "“Tat Tvam Asi” in Context",
        detail:
          "Joel P. Brereton, Zeitschrift der Deutschen Morgenländischen Gesellschaft 136 (1986), pages 98–108.",
      },
    },
    shared:
      "The three commentators disagree about the answer, but they share a great deal. Each treats the Upanishad as authoritative. Each says that ordinary self-importance is a mistake. And each believes that hearing this line rightly matters for liberation.",
    questions: [
      "When salt dissolves in water, has it become the water, or is it present everywhere within it?",
      "Does the line comfort Shvetaketu, or humble him?",
      "Which reading makes best sense of all nine repetitions, not only the first?",
    ],
    relatedIdeas: ["atman-brahman", "moksha", "bhakti"],
    relatedTexts: ["chandogya-upanishad", "vedanta", "upanishads"],
  },
];

export const lineBySlug = Object.fromEntries(lines.map((line) => [line.slug, line]));
