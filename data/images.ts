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
  gangesRishikesh: {
    src: "/images/ganges-rishikesh.jpg",
    alt: "The Ganges flowing through the hills at Rishikesh",
    credit: "Sudhanshu",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Ganges_at_Rishikesh_from_Lakshman_Jhula.jpg",
  },
  raraLake: {
    src: "/images/rara-lake.jpg",
    alt: "Rara Lake with a still reflection of the surrounding hills",
    credit: "Shedeur",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Rara_lake_and_reflection.jpg",
  },
  pottersWheel: {
    src: "/images/potters-wheel.jpg",
    alt: "A traditional potter's wheel used for shaping clay",
    credit: "Snehrashmi",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Potter%27s_wheel-01.jpg",
  },
  holyFire: {
    src: "/images/holy-fire.jpg",
    alt: "A small sacred fire burning in a stone hearth",
    credit: "Ravidreams",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Holy_fire.jpeg",
  },
  sholaForest: {
    src: "/images/shola-forest.jpg",
    alt: "A road through Longwood Shola forest in the Nilgiris",
    credit: "SeethaG",
    license: "CC BY-SA 4.0",
    source:
      "https://commons.wikimedia.org/wiki/File:Longwood_Shola_Reserve_Forest,_Kotagiri,_Tamil_Nadu.jpg",
  },
  templeLamps: {
    src: "/images/temple-lamps.jpg",
    alt: "Oil lamps burning in a large brass temple vessel",
    credit: "Ravindraboopathi",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Oil_lamps_in_a_hindu_temple.jpeg",
  },
} as const satisfies Record<string, SiteImage>;

export const journeyImages = {
  "rita-dharma": images.gangesRishikesh,
  "atman-brahman": images.himalayas,
  "karma-rebirth": images.pottersWheel,
  moksha: images.lotus,
  "yajna-jnana-bhakti": images.holyFire,
  "yoga-mind": images.raraLake,
  "purusha-prakriti": images.sholaForest,
  bhakti: images.templeLamps,
} as const satisfies Record<string, SiteImage>;

export const imageCredits = Object.values(images);

export function getJourneyImage(slug: string): SiteImage {
  return journeyImages[slug as keyof typeof journeyImages] ?? images.lotus;
}
