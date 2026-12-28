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
  issueNumber: "SWEET EIGHTEEN",
  editionTag: "NEW YEAR'S EVE PRINCESS · 31.12",
};

export const PORTRAIT_FRAMES: PortraitFrame[] = [
  {
    id: "frame-01",
    folio: "MEMORY 01 / 06",
    src: "/images/monika-1.jpg",
    title: "Golden Hour Poise",
    subtitle: "Natural light, effortless main-character presence.",
    caption:
      "The kind of quiet confidence and natural beauty that turns an ordinary day into a magazine moment without even trying.",
    dateTag: "CHAPTER 18 · DAYLIGHT",
    tiltDeg: -0.9,
    mood: "golden",
    orientation: "landscape",
    featured: true,
  },
  {
    id: "frame-02",
    folio: "MEMORY 02 / 06",
    src: "/images/monika-6.jpg",
    title: "Milan Street Chic",
    subtitle: "Black cap, mirror glam, pure Italian IT-girl energy.",
    caption:
      "Effortless styling, timeless vibe, and that unmistakable cool energy that belongs straight on a Vogue Italia cover.",
    dateTag: "IT-GIRL ERA · 18",
    tiltDeg: 1.0,
    mood: "warm",
    orientation: "portrait",
    featured: true,
  },
  {
    id: "frame-03",
    folio: "MEMORY 03 / 06",
    src: "/images/monika-2.jpg",
    title: "Warmth & Glow",
    subtitle: "Soft blush light, sweet heart, unforgettable charm.",
    caption:
      "Every room gets warmer the second you walk in — and somehow every story gets ten times funnier when you tell it.",
    dateTag: "31.12 · BLUSH GLOW",
    tiltDeg: -0.8,
    mood: "warm",
    orientation: "landscape",
    featured: true,
  },
  {
    id: "frame-04",
    folio: "MEMORY 04 / 06",
    src: "/images/monika-4.jpg",
    title: "Golden Hour Glamour",
    subtitle: "Gold watch, effortless pose, timeless aura.",
    caption:
      "Poised, radiant, and stepping into eighteen with the grace of someone who owns every single moment.",
    dateTag: "EVENING GLAM · 18",
    tiltDeg: -0.9,
    mood: "golden",
    orientation: "landscape",
  },
  {
    id: "frame-05",
    folio: "MEMORY 05 / 06",
    src: "/images/monika-5.jpg",
    title: "Midnight Smile",
    subtitle: "Soft shadows, bright eyes, fearless charm.",
    caption:
      "Always ready to bring warmth, laughter, and iconic energy long after the sun goes down.",
    dateTag: "AFTER DARK · 31.12",
    tiltDeg: 0.8,
    mood: "midnight",
    orientation: "portrait",
  },
  {
    id: "frame-06",
    folio: "MEMORY 06 / 06",
    src: "/images/monika-3.jpg",
    title: "Velvet Night Edition",
    subtitle: "Bold look, artistic energy, effortlessly iconic.",
    caption:
      "Unapologetically creative, always down for the aesthetic, and glowing even in midnight light.",
    dateTag: "STARLIGHT FRAME",
    tiltDeg: -0.7,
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
      "Being born on December 31st means every city on earth lights up the sky with fireworks just to celebrate your new chapter.",
    stamp: "NYE PRINCESS ♡",
    accent: "pink",
  },
  {
    id: "real-one",
    number: "02",
    tag: "PURE HEART",
    title: "The Best Friend Everyone Dreams Of",
    description:
      "First to listen, first to hype you up, and the one soul you can call at 2 AM knowing she will always be there with love.",
    stamp: "100% ANGEL",
    accent: "primary",
  },
  {
    id: "eighteen",
    number: "03",
    tag: "SWEET EIGHTEEN",
    title: "Officially Entering Your Main-Character Era",
    description:
      "Eighteen is not just a number — it is bigger dreams, prettier memories, fresh freedom, and everything magical you deserve.",
    stamp: "ERA NO. 18 ✦",
    accent: "violet",
  },
  {
    id: "belligol",
    number: "04",
    tag: "CERTIFIED #5 FAN",
    title: "Clutch 90+5' Winner Energy",
    description:
      "Just like Jude Bellingham under the stadium lights: graceful under pressure, iconic style, arms wide open for greatness.",
    stamp: "BELLIGOL #5",
    accent: "teal",
  },
];

export const JUDE_PHOTOS = [
  {
    id: "fc25",
    label: "Street Style",
    src: "/images/jude-fc25.jpg",
    tag: "VIP GUEST · #5",
    caption: "Showing up exclusively for Monika's 18th birthday.",
  },
  {
    id: "matchday",
    label: "Matchday Look",
    src: "/images/jude-bellingham.jpg",
    tag: "ENGLAND & MADRID #5",
    caption: "Locked in for the 90th-minute birthday winner.",
  },
] as const;

export const SECOND_VIP_PHOTOS = [
  {
    id: "stage",
    label: "Stage Close-up",
    src: "/images/vip-guest-1.jpg",
    tag: "SPECIAL VIP ♡",
    caption: "Dropping by to wish Monika the prettiest 18th! ✨",
  },
  {
    id: "night",
    label: "Night Walk",
    src: "/images/vip-guest-2.jpg",
    tag: "MAIN CHARACTER ♡",
    caption: "Midnight birthday energy for December 31st.",
  },
] as const;

export const WISH_JAR_NOTES: string[] = [
  "Reminder: You make everyone's world softer and brighter just by being in it. ♡",
  "May your 18th year bring as many magical wins as a 90+5' Bellingham goal.",
  "Whenever a day feels heavy, open this page and remember how deeply loved you are.",
  "Here is to spontaneous iced coffees, endless giggles, and zero regrets at 18.",
  "December 31st belongs to you — never dim your sparkle for anyone.",
  "Your friends are endlessly proud of the radiant woman you are becoming.",
  "May every single photo you take at 18 look straight out of Vogue Italia.",
  "Keep chasing everything that makes your heart glow — we are cheering in the front row.",
  "Eighteen looks unreal on you, Monika. Buon compleanno, bellissima! ♡",
  "Arms wide open to 18: embrace every sweet, dreamy chapter ahead.",
];
