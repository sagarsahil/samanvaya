export type GuideStep = {
  href: string;
  /** Short name for the progress list and the Next and Back buttons. */
  label: string;
  title: string;
  intro: string;
};

export const guideSteps: GuideStep[] = [
  {
    href: "/start/",
    label: "What these are",
    title: "What are these writings?",
    intro: "Not one book, and not one voice. Think of a very long conversation that you can join anywhere.",
  },
  {
    href: "/start/one-story/",
    label: "One story",
    title: "A boy asks Death a question",
    intro: "Before any big words, here is one story. It comes from a text called the Katha Upanishad.",
  },
  {
    href: "/start/five-words/",
    label: "Five words",
    title: "Five words to know",
    intro: "These five come up again and again. You don’t need to memorize them. Just meet them once.",
  },
  {
    href: "/start/how-they-fit/",
    label: "How they fit",
    title: "How the writings fit together",
    intro: "Each group picks up questions from the ones before it and takes them somewhere new.",
  },
  {
    href: "/start/first-question/",
    label: "Your question",
    title: "Pick your first question",
    intro: "You know enough to begin. Choose the question you care about most.",
  },
];

export const fiveWords: {
  slug: string;
  short: string;
  body: string;
  journey: string;
}[] = [
  {
    slug: "dharma",
    short: "The right thing to do",
    body: "Your duty, and also the order that holds a life or a world together. The hard part is that two duties can pull against each other.",
    journey: "rita-dharma",
  },
  {
    slug: "karma",
    short: "What you do, and what follows from it",
    body: "The word simply means action. Many of these writers thought actions leave a trace that shapes who you become, even in another life.",
    journey: "karma-rebirth",
  },
  {
    slug: "atman",
    short: "Your innermost self",
    body: "Not your body, your job or your mood, but whatever is there underneath. This is what Death teaches Nachiketas about. Buddhists said there is no permanent self to find.",
    journey: "atman-brahman",
  },
  {
    slug: "brahman",
    short: "The reality behind everything",
    body: "The ground that everything rests on. Is it the same as your innermost self? Schools argued about that for centuries. Don’t mix it up with Brahma, a god, or Brahmin, a social group.",
    journey: "atman-brahman",
  },
  {
    slug: "moksha",
    short: "Freedom",
    body: "Release from what binds us, often from being born and dying again and again. Many schools aim for it, and each describes it differently.",
    journey: "moksha",
  },
];
