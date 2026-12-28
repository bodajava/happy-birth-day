export interface PortraitFrame {
  id: string;
  src: string;
  orientation: "landscape" | "portrait";
}

export const MONIKA_META = {
  name: "Monika",
  age: 18,
  birthdayLabel: "31 / 12",
  birthdayFull: "December 31",
  issueNumber: "ISSUE NO. 18",
  editionTag: "NEW YEAR'S EVE SPECIAL · 31.12",
};

export const PORTRAIT_FRAMES: PortraitFrame[] = [
  { id: "frame-01", src: "/images/monika-1.jpg", orientation: "landscape" },
  { id: "frame-02", src: "/images/monika-6.jpg", orientation: "portrait" },
  { id: "frame-03", src: "/images/monika-2.jpg", orientation: "landscape" },
  { id: "frame-04", src: "/images/monika-4.jpg", orientation: "landscape" },
  { id: "frame-05", src: "/images/monika-5.jpg", orientation: "portrait" },
  { id: "frame-06", src: "/images/monika-3.jpg", orientation: "landscape" },
];

export const SECOND_VIP_PHOTOS = [
  {
    id: "stage",
    label: "Stage Close-up",
    src: "/images/vip-guest-1.jpg",
    tag: "SPECIAL VIP ♡",
    caption: "Dropping by to wish Monika the best 18th! ✨",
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
  "Reminder: You make everyone's life lighter and brighter just by being in it. ♡",
  "May your 18th year bring endless happiness, good memories, and success.",
  "Whenever a day feels heavy, open this page and remember how deeply loved you are.",
  "Here is to spontaneous coffees, louder laughs, and zero regrets at 18.",
  "December 31st belongs to you — never shrink your sparkle for anyone.",
  "May you continue mogging everyone as always 🙏😭❤️",
  "Here's to many more years of friendship, more memories, and fewer arguments!",
  "Keep chasing everything that makes your heart glow — we're cheering for you.",
  "Eighteen looks unreal on you, Monika. Buon compleanno! ♡",
  "May all your wishes come true and may life treat you kindly this year.",
];
