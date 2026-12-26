import type { ReadingLink, TextReadings } from "@/lib/types";

const historicalEnglish =
  "This is one historical English reading. Older translations can sound Victorian, and later scholars sometimes choose different words.";

function english(
  label: string,
  href: string,
  translator: string,
  year: string,
  source: string,
  note?: string,
): ReadingLink {
  return { label, href, language: "english", translator, year, source, note };
}

function original(
  label: string,
  href: string,
  language: Exclude<ReadingLink["language"], "english">,
  source: string,
  note?: string,
): ReadingLink {
  return { label, href, language, source, note };
}

const sbe1 = "https://sacred-texts.com/book/the-upanishads-part-1-sbe01";
const sbe15 = "https://sacred-texts.com/book/the-upanishads-part-ii";

export const readingsBySlug: Record<string, TextReadings> = {
  "four-vedas": {
    intro: "Open one Veda at a time. Each link below is a public-domain English translation of that collection.",
    memberSlugs: ["rigveda", "yajurveda", "samaveda", "atharvaveda"],
    links: [
      english(
        "The Hymns of the Rigveda",
        "https://en.wikisource.org/wiki/The_Hymns_of_the_Rigveda",
        "Ralph T. H. Griffith",
        "1896",
        "Wikisource",
      ),
      english(
        "The Texts of the White Yajurveda",
        "https://sacred-texts.com/book/the-texts-of-the-white-yajurveda",
        "Ralph T. H. Griffith",
        "1899",
        "sacred-texts",
        "White Yajurveda only. The Black Yajurveda is linked from the Yajurveda page.",
      ),
      english(
        "The Hymns of the Samaveda",
        "https://en.wikisource.org/wiki/The_Hymns_of_the_Samaveda",
        "Ralph T. H. Griffith",
        "1895",
        "Wikisource",
      ),
      english(
        "Hymns of the Atharva-Veda",
        "https://en.wikisource.org/wiki/Hymns_of_the_Atharva-Veda",
        "Ralph T. H. Griffith",
        "1896",
        "Wikisource",
      ),
    ],
  },
  rigveda: {
    intro: historicalEnglish,
    links: [
      english(
        "The Hymns of the Rigveda",
        "https://en.wikisource.org/wiki/The_Hymns_of_the_Rigveda",
        "Ralph T. H. Griffith",
        "1896",
        "Wikisource",
      ),
      english(
        "The Rig Veda, hymn by hymn",
        "https://sacred-texts.com/book/the-rig-veda",
        "Ralph T. H. Griffith",
        "1896",
        "sacred-texts",
        "A second public-domain copy of the same Griffith translation, arranged hymn by hymn.",
      ),
    ],
  },
  yajurveda: {
    intro:
      "The Yajurveda survives in White and Black recensions. These are public-domain English readings of both.",
    links: [
      english(
        "The Texts of the White Yajurveda",
        "https://sacred-texts.com/book/the-texts-of-the-white-yajurveda",
        "Ralph T. H. Griffith",
        "1899",
        "sacred-texts",
        "White Yajurveda.",
      ),
      english(
        "The Veda of the Black Yajus School",
        "https://en.wikisource.org/wiki/The_Veda_of_the_Black_Yajus_School",
        "Arthur Berriedale Keith",
        "1914",
        "Wikisource",
        "Black Yajurveda, Taittiriya Samhita.",
      ),
    ],
  },
  samaveda: {
    intro: historicalEnglish,
    links: [
      english(
        "The Hymns of the Samaveda",
        "https://en.wikisource.org/wiki/The_Hymns_of_the_Samaveda",
        "Ralph T. H. Griffith",
        "1895",
        "Wikisource",
      ),
    ],
  },
  atharvaveda: {
    intro: historicalEnglish,
    links: [
      english(
        "Hymns of the Atharva-Veda",
        "https://en.wikisource.org/wiki/Hymns_of_the_Atharva-Veda",
        "Ralph T. H. Griffith",
        "1896",
        "Wikisource",
      ),
    ],
  },
  "vedic-layers": {
    intro:
      "The four layers are a teaching map. These links open one mantra collection and one Brahmana, so the movement from hymn to ritual explanation is visible.",
    memberSlugs: ["four-vedas", "upanishads"],
    links: [
      english(
        "The Hymns of the Rigveda",
        "https://en.wikisource.org/wiki/The_Hymns_of_the_Rigveda",
        "Ralph T. H. Griffith",
        "1896",
        "Wikisource",
        "A Samhita, the mantra layer.",
      ),
      english(
        "Satapatha Brahmana, Part 1",
        "https://archive.org/details/wg912",
        "Julius Eggeling",
        "1882",
        "Internet Archive",
        "Sacred Books of the East, Volume 12. One Brahmana, the ritual-explanation layer.",
      ),
    ],
  },
  upanishads: {
    intro:
      "Start with a short Upanishad, then a longer one. Müller’s two Sacred Books of the East volumes cover most of the principal texts on this map. Mandukya is linked from its own page.",
    memberSlugs: [
      "isha-upanishad",
      "kena-upanishad",
      "katha-upanishad",
      "mundaka-upanishad",
      "mandukya-upanishad",
      "taittiriya-upanishad",
      "chandogya-upanishad",
      "brihadaranyaka-upanishad",
      "shvetashvatara-upanishad",
    ],
    links: [
      english(
        "The Upanishads, Part 1",
        sbe1,
        "F. Max Müller",
        "1879",
        "sacred-texts",
        "Sacred Books of the East, Volume 1: Chandogya, Kena, and Isha.",
      ),
      english(
        "The Upanishads, Part 2",
        sbe15,
        "F. Max Müller",
        "1884",
        "sacred-texts",
        "Sacred Books of the East, Volume 15: Katha, Mundaka, Taittiriya, Brihadaranyaka, and Shvetashvatara.",
      ),
    ],
  },
  "isha-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "Vajasaneyi Samhita Upanishad, or Isha Upanishad",
        "https://en.wikisource.org/wiki/Sacred_Books_of_the_East/Volume_1/V%C3%A2gasaneyi-samhit%C3%A2-upanishad",
        "F. Max Müller",
        "1879",
        "Wikisource",
      ),
    ],
  },
  "kena-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "Talavakara Upanishad, or Kena Upanishad",
        "https://en.wikisource.org/wiki/Sacred_Books_of_the_East/Volume_1/Talavak%C3%A2ra-upanishad",
        "F. Max Müller",
        "1879",
        "Wikisource",
      ),
    ],
  },
  "katha-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "Katha Upanishad",
        "https://en.wikisource.org/wiki/Sacred_Books_of_the_East/Volume_15/Katha-upanishad",
        "F. Max Müller",
        "1884",
        "Wikisource",
      ),
    ],
  },
  "mundaka-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "Mundaka Upanishad",
        "https://en.wikisource.org/wiki/Sacred_Books_of_the_East/Volume_15/Mundaka-upanishad",
        "F. Max Müller",
        "1884",
        "Wikisource",
      ),
    ],
  },
  "mandukya-upanishad": {
    intro:
      "Mandukya is not in Müller’s two Upanishad volumes. Hume’s 1921 English is a public-domain reading; the Sanskrit is linked for readers who want the twelve verses themselves.",
    links: [
      english(
        "The Thirteen Principal Upanishads",
        "https://archive.org/details/in.ernet.dli.2015.536563",
        "Robert Ernest Hume",
        "1921",
        "Internet Archive",
        "Open the scan and go to the Mandukya section.",
      ),
      original(
        "Mandukya Upanishad, Sanskrit",
        "https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/1_veda/4_upa/mandup_u.htm",
        "sanskrit",
        "GRETIL",
        "Scholarly e-text of the Sanskrit verses.",
      ),
    ],
  },
  "taittiriya-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "Taittiriya Upanishad",
        "https://en.wikisource.org/wiki/Taittiriya_Upanishad",
        "F. Max Müller",
        "1884",
        "Wikisource",
      ),
    ],
  },
  "chandogya-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "The Upanishads, Part 1",
        sbe1,
        "F. Max Müller",
        "1879",
        "sacred-texts",
        "Open The Khândogya-Upanishad from the contents.",
      ),
    ],
  },
  "brihadaranyaka-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "The Upanishads, Part 2",
        sbe15,
        "F. Max Müller",
        "1884",
        "sacred-texts",
        "Open The Brihadâranyaka Upanishad from the contents.",
      ),
    ],
  },
  "shvetashvatara-upanishad": {
    intro: historicalEnglish,
    links: [
      english(
        "Shvetashvatara Upanishad",
        "https://sacred-texts.com/book/the-upanishads-part-ii/v-the-svetasvatara-upanishad",
        "F. Max Müller",
        "1884",
        "sacred-texts",
      ),
    ],
  },
  itihasa: {
    intro: "The two epics are long. These pages open public-domain English translations of each.",
    memberSlugs: ["ramayana", "mahabharata", "bhagavad-gita"],
    links: [
      english(
        "The Ramayana",
        "https://en.wikisource.org/wiki/The_Ramayana",
        "Ralph T. H. Griffith",
        "1870–1874",
        "Wikisource",
      ),
      english(
        "The Mahabharata",
        "https://sacred-texts.com/categories/mahabharata",
        "Kisari Mohan Ganguli",
        "1883–1896",
        "sacred-texts",
      ),
    ],
  },
  ramayana: {
    intro: historicalEnglish,
    links: [
      english(
        "The Ramayana of Valmiki",
        "https://en.wikisource.org/wiki/The_Ramayana",
        "Ralph T. H. Griffith",
        "1870–1874",
        "Wikisource",
      ),
    ],
  },
  mahabharata: {
    intro: historicalEnglish,
    links: [
      english(
        "The Mahabharata",
        "https://sacred-texts.com/categories/mahabharata",
        "Kisari Mohan Ganguli",
        "1883–1896",
        "sacred-texts",
        "The only complete public-domain English translation. The Gita sits in Book 6.",
      ),
    ],
  },
  "bhagavad-gita": {
    intro:
      "Read a full public-domain translation, or take one verse a day on the companion site.",
    links: [
      english(
        "The Bhagavadgita",
        "https://sacred-texts.com/book/the-bhagavadgita",
        "Kashinath Trimbak Telang",
        "1882",
        "sacred-texts",
        "Sacred Books of the East, Volume 8.",
      ),
      {
        label: "Gita Verse of the Day",
        href: "https://www.gitaverseofday.com",
        language: "english",
        source: "Gita Verse of the Day",
        note: "A daily verse with Sanskrit and English. This is a companion reader, not a full translation of the Gita.",
      },
    ],
  },
  mahapuranas: {
    intro:
      "The Puranas on this map do not all have the same kind of public-domain English. Open each Purana page for the reading that is actually available.",
    memberSlugs: [
      "vishnu-purana",
      "bhagavata-purana",
      "shiva-purana",
      "markandeya-purana",
    ],
    links: [
      english(
        "The Vishnu Purana",
        "https://sacred-texts.com/book/the-vishnu-purana",
        "Horace Hayman Wilson",
        "1840",
        "sacred-texts",
      ),
    ],
  },
  "vishnu-purana": {
    intro: historicalEnglish,
    links: [
      english(
        "The Vishnu Purana",
        "https://sacred-texts.com/book/the-vishnu-purana",
        "Horace Hayman Wilson",
        "1840",
        "sacred-texts",
      ),
    ],
  },
  "bhagavata-purana": {
    intro: historicalEnglish,
    links: [
      english(
        "A prose English translation of Shrimad Bhagavatam",
        "https://archive.org/details/proseenglishtran12dutt",
        "Manmatha Nath Dutt",
        "1895–1896",
        "Internet Archive",
      ),
    ],
  },
  "shiva-purana": {
    intro:
      "A clearly public-domain complete English translation of the Shiva Purana is not linked here. The Sanskrit text is available on Wikisource.",
    links: [
      original(
        "Shiva Purana, Sanskrit",
        "https://sa.wikisource.org/wiki/%E0%A4%B6%E0%A4%BF%E0%A4%B5%E0%A4%AA%E0%A5%81%E0%A4%B0%E0%A4%BE%E0%A4%A3%E0%A4%AE%E0%A5%8D",
        "sanskrit",
        "Sanskrit Wikisource",
      ),
    ],
  },
  "markandeya-purana": {
    intro: historicalEnglish,
    links: [
      english(
        "The Markandeya Purana",
        "https://archive.org/details/cu31924022991974",
        "F. Eden Pargiter",
        "1904",
        "Internet Archive",
        "Includes the Devi Mahatmya.",
      ),
    ],
  },
  "six-darshanas": {
    intro: "Each school has a root text. Open the school page for the public-domain reading of that text.",
    memberSlugs: ["nyaya", "vaisheshika", "samkhya", "yoga", "mimamsa", "vedanta"],
    links: [],
  },
  nyaya: {
    intro: historicalEnglish,
    links: [
      english(
        "The Nyaya Sutras of Gotama",
        "https://archive.org/details/TheNyayaSutrasOfGotama",
        "Satis Chandra Vidyabhusana",
        "1913",
        "Internet Archive",
      ),
    ],
  },
  vaisheshika: {
    intro: historicalEnglish,
    links: [
      english(
        "The Vaisesika Sutras of Kanada",
        "https://archive.org/details/thevaiasesikasut00kanauoft",
        "Nandalal Sinha",
        "1923",
        "Internet Archive",
      ),
    ],
  },
  samkhya: {
    intro:
      "Classical Samkhya is best approached through the Karika, the memorial verses. Ballantyne’s later Aphorisms are a second public-domain reading.",
    links: [
      english(
        "The Sankhya Karika",
        "https://archive.org/details/bub_gb_NNLyzf70cl8C",
        "Henry Thomas Colebrooke and Horace Hayman Wilson",
        "1837",
        "Internet Archive",
      ),
      english(
        "The Sankhya Aphorisms of Kapila",
        "https://sacred-texts.com/book/the-sankhya-aphorisms-of-kapila",
        "James R. Ballantyne",
        "1885",
        "sacred-texts",
        "A later Samkhya sutra text, not the Karika.",
      ),
    ],
  },
  yoga: {
    intro: historicalEnglish,
    links: [
      english(
        "Yoga Sutras of Patanjali",
        "https://en.wikisource.org/wiki/Yoga_Sutras_(Johnson)",
        "Charles Johnston",
        "1912",
        "Wikisource",
      ),
      english(
        "The Yoga-System of Patanjali",
        "https://archive.org/details/yogasystemofpata00wooduoft",
        "James Haughton Woods",
        "1914",
        "Internet Archive",
        "A more scholarly reading, with the Yoga-bhashya.",
      ),
    ],
  },
  mimamsa: {
    intro: historicalEnglish,
    links: [
      english(
        "The Purva Mimamsa Sutras of Jaimini",
        "https://archive.org/details/in.ernet.dli.2015.283649",
        "Ganganatha Jha",
        "1916",
        "Internet Archive",
        "This 1916 volume covers the opening chapters.",
      ),
    ],
  },
  vedanta: {
    intro:
      "Vedanta’s root text is the Brahma Sutras. Thibaut’s translation follows Shankara’s commentary.",
    links: [
      english(
        "Vedanta-Sutras with Shankara’s commentary",
        "https://sacred-texts.com/book/vedanta-sutras",
        "George Thibaut",
        "1890",
        "sacred-texts",
        "Sacred Books of the East. This HTML edition covers the four adhyayas of the Shankara commentary.",
      ),
    ],
  },
  buddhism: {
    intro:
      "These are public-domain English readings from the Pali canon, not a complete Tripitaka.",
    links: [
      english(
        "The Dhammapada",
        "https://en.wikisource.org/wiki/Dhammapada_(Muller)",
        "F. Max Müller",
        "1881",
        "Wikisource",
      ),
      english(
        "Buddhist Suttas",
        "https://sacred-texts.com/book/buddhist-suttas",
        "T. W. Rhys Davids",
        "1881",
        "sacred-texts",
        "Sacred Books of the East, Volume 11.",
      ),
    ],
  },
  jainism: {
    intro: historicalEnglish,
    links: [
      english(
        "Jaina Sutras, Part 1",
        "https://en.wikisource.org/wiki/Sacred_Books_of_the_East/Volume_22",
        "Hermann Jacobi",
        "1884",
        "Wikisource",
        "Akaranga Sutra and Kalpa Sutra.",
      ),
      english(
        "Jaina Sutras, Part 2",
        "https://sacred-texts.com/book/jaina-sutras-part-ii",
        "Hermann Jacobi",
        "1895",
        "sacred-texts",
        "Uttaradhyayana Sutra and Sutrakritanga.",
      ),
    ],
  },
  carvaka: {
    intro:
      "No Charvaka book survives. The usual source is a later opponent’s report, which should be read as hostile summary rather than as Charvaka’s own voice.",
    links: [
      english(
        "The Sarva-Darsana-Samgraha",
        "https://www.gutenberg.org/ebooks/34125",
        "E. B. Cowell and A. E. Gough",
        "1882",
        "Project Gutenberg",
        "Chapter 1 reports the Charvaka system.",
      ),
    ],
  },
};

export function getReadings(slug: string) {
  return readingsBySlug[slug];
}

export function allReadingHrefs() {
  return [...new Set(Object.values(readingsBySlug).flatMap((entry) => entry.links.map((link) => link.href)))];
}
