export interface PortraitFrame {
  id: string;
  folio: string;
  src: string;
  title: string;
  subtitle: string;
  caption: string;
  dateTag: string;
  tiltDeg: number;
  mood: "golden" | "warm" | "midnight";
  orientation: "landscape" | "portrait";
  featured?: boolean;
}

export interface TraitCard {
  id: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  stamp: string;
  accent: "primary" | "pink" | "violet" | "teal";
}

export const MONIKA_META = {
  name: "Monika",
  age: 18,
  birthdayLabel: "31 / 12",
  birthdayFull: "December 31",
  issueNumber: "ISSUE NO. 18",
  editionTag: "NEW YEAR'S EVE SPECIAL · LIMITED PRINT",
};

export const PORTRAIT_FRAMES: PortraitFrame[] = [
  {
    id: "frame-01",
    folio: "FRAME 01 / 06",
    src: "/images/monika-1.jpg",
    title: "Golden Hour Poise",
    subtitle: "Natural light, effortless main-character presence.",
    caption:
      "The kind of quiet confidence that turns an ordinary Tuesday into a magazine cover without even trying.",
    dateTag: "CHAPTER 18 · DAYLIGHT",
    tiltDeg: -1.1,
    mood: "golden",
    orientation: "landscape",
    featured: true,
  },
  {
    id: "frame-02",
    folio: "FRAME 02 / 06",
    src: "/images/monika-6.jpg",
    title: "Milan Street Editorial",
    subtitle: "Black cap, mirror frame, pure Italian chic.",
    caption:
      "Effortless styling, sharp silhouette, and that unmistakable cool energy that belongs straight on a Vogue Italia spread.",
    dateTag: "LOOKBOOK · ISSUE 18",
    tiltDeg: 1.2,
    mood: "warm",
    orientation: "portrait",
    featured: true,
  },
  {
    id: "frame-03",
    folio: "FRAME 03 / 06",
    src: "/images/monika-2.jpg",
    title: "Warmth & Glow",
    subtitle: "Soft light, sharp wit, unforgettable energy.",
    caption:
      "Every room gets warmer the second you walk in — and somehow every story gets ten times funnier when you tell it.",
    dateTag: "31.12 · ARCHIVE PRINT",
    tiltDeg: -0.9,
    mood: "warm",
    orientation: "landscape",
    featured: true,
  },
  {
    id: "frame-04",
    folio: "FRAME 04 / 06",
    src: "/images/monika-4.jpg",
    title: "Golden Hour Glamour",
    subtitle: "Gold watch, effortless pose, timeless aura.",
    caption:
      "Poised, radiant, and stepping into eighteen with the confidence of someone who owns every second.",
    dateTag: "EVENING PRINT · 18",
    tiltDeg: -1.3,
    mood: "golden",
    orientation: "landscape",
  },
  {
    id: "frame-05",
    folio: "FRAME 05 / 06",
    src: "/images/monika-5.jpg",
    title: "Midnight Smile",
    subtitle: "Soft shadows, bright eyes, fearless charm.",
    caption:
      "Always ready to bring warmth, laughter, and iconic energy long after the sun goes down.",
    dateTag: "NIGHT PRINT · 31.12",
    tiltDeg: 1.1,
    mood: "midnight",
    orientation: "portrait",
  },
  {
    id: "frame-06",
    folio: "FRAME 06 / 06",
    src: "/images/monika-3.jpg",
    title: "After-Dark Edition",
    subtitle: "Iconic night-print drama & fearless creativity.",
    caption:
      "Unapologetically bold, always down for the aesthetic, and effortlessly iconic even in low light.",
    dateTag: "COLLECTOR'S FRAME",
    tiltDeg: -0.8,
    mood: "midnight",
    orientation: "landscape",
  },
];

export const MONIKA_TRAITS: TraitCard[] = [
  {
    id: "nye-icon",
    number: "01",
    tag: "31 DECEMBER",
    title: "The World Literally Counts Down For You",
    description:
      "Being born on December 31st means every city on earth throws fireworks at midnight just to welcome your new chapter.",
    stamp: "NYE ROYALTY",
    accent: "pink",
  },
  {
    id: "real-one",
    number: "02",
    tag: "DAY-ONE LOYALTY",
    title: "The Friend Everyone Wishes They Had",
    description:
      "First to listen, first to hype you up, and the one person you can call at 2 AM knowing she will actually show up.",
    stamp: "100% REAL",
    accent: "primary",
  },
  {
    id: "eighteen",
    number: "03",
    tag: "TURNING 18",
    title: "Officially Entering Your Main-Character Era",
    description:
      "Eighteen is not just a number — it is bigger dreams, late-night adventures, fresh freedom, and everything you deserve.",
    stamp: "ERA NO. 18",
    accent: "violet",
  },
  {
    id: "belligol",
    number: "04",
    tag: "CERTIFIED #5 FAN",
    title: "Clutch 90+5' Winner Energy",
    description:
      "Just like Jude Bellingham under the Bernabéu lights: composed under pressure, effortless style, arms wide open for greatness.",
    stamp: "BELLIGOL #5",
    accent: "teal",
  },
];

export const JUDE_PHOTOS = [
  {
    id: "fc25",
    label: "Riso Blue Fit",
    src: "/images/jude-fc25.jpg",
    tag: "ROYAL BLUE EDITION · FC25",
    caption: "Matching Monika's Risograph Blue palette — certified iconic.",
  },
  {
    id: "matchday",
    label: "Matchday Portrait",
    src: "/images/jude-bellingham.jpg",
    tag: "ENGLAND & MADRID #5",
    caption: "Locked in for the 90th-minute birthday winner.",
  },
] as const;

export const WISH_JAR_NOTES: string[] = [
  "Reminder: You make everyone's life lighter just by being in it.",
  "May your 18th year bring as many clutch moments as a 90+5' Bellingham winner.",
  "Whenever a day feels heavy, come back to this page and read how deeply loved you are.",
  "Here is to spontaneous coffees, louder laughs, and zero regrets at 18.",
  "December 31st belongs to you — never shrink your sparkle for anyone.",
  "Your friends are endlessly proud of the woman you are becoming.",
  "May every single photo you take at 18 look like an editorial cover.",
  "Keep chasing the things that make your heart race — we are cheering from the front row.",
  "Eighteen looks unreal on you, Monika. Buon compleanno, legend!",
  "Arms wide open to 18: embrace every wild, beautiful chapter ahead.",
];
