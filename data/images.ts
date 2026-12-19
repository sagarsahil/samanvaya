export type SiteImage = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  source: string;
};

export const images = {
  gangaSunrise: {
    src: "/images/ganga-sunrise.jpg",
    alt: "Sunrise over the Ganga, with the sun reflected on the water",
    credit: "Nico Crisafulli",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Sunrise_on_the_Ganga_(5581402600).jpg",
  },
  varanasi: {
    src: "/images/varanasi-ganges.jpg",
    alt: "Boats on the Ganges at Varanasi in low sunlight",
    credit: "Uli@wiki",
    license: "CC BY 2.5",
    source: "https://commons.wikimedia.org/wiki/File:Ganges_varanasi.jpg",
  },
  himalayas: {
    src: "/images/himalayas.jpg",
    alt: "Himalayan mountain ranges seen from above",
    credit: "NASA",
    license: "Public domain",
    source: "https://commons.wikimedia.org/wiki/File:Himalayas.jpg",
  },
  rigvedaManuscript: {
    src: "/images/rigveda-manuscript.jpg",
    alt: "A nineteenth-century Rigveda manuscript page in Devanagari",
    credit: "Unknown author, Schoyen Collection / Wikimedia Commons",
    license: "Public domain",
    source: "https://commons.wikimedia.org/wiki/File:Rigveda_MS2097.jpg",
  },
  palmLeaf: {
    src: "/images/palm-leaf-manuscript.jpg",
    alt: "A Sanskrit palm-leaf manuscript in Brahmi script",
    credit: "International Dunhuang Project",
    license: "Public domain",
    source:
      "https://commons.wikimedia.org/wiki/File:A_palm_leaf_Sanskrit_manuscript_in_Brahmi_script_from_Miran_China.jpg",
  },
  lotus: {
    src: "/images/lotus.jpg",
    alt: "A white lotus flower on water",
    credit: "Steve from washington, dc, usa",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Lotus_flower.jpg",
  },
} as const satisfies Record<string, SiteImage>;

export const imageCredits = Object.values(images);
