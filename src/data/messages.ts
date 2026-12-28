export type FriendCategory = "Bestie" | "Squad" | "Day One" | "Jude Club";
export type InkTheme = "blue" | "pink" | "night";

export interface FriendMessage {
  id: string;
  author: string;
  role: string;
  category: FriendCategory;
  ink: InkTheme;
  message: string;
  date: string;
  likes: number;
  isCustom?: boolean;
}

export const FEATURED_LETTER = {
  from: "Your Best Friend",
  folio: "EDITION NO. 18 · FEATURED LETTER",
  greeting: "Dearest Monika,",
  paragraphs: [
    "Eighteen whole years of you making the world brighter, funnier, and infinitely warmer — and somehow you still manage to top yourself every single year.",
    "I wanted to give you something that doesn't fade like flowers or sit forgotten in a drawer: a little digital zine printed just for you, filled with your portraits, a mandatory Jude Bellingham #5 appearance, and a wall where everyone who adores you can leave a piece of their heart.",
    "Thank you for every late-night laugh, every honest conversation, and for always being unmistakably, unapologetically yourself. As the clock hits midnight on December 31st, remember that the fireworks aren't just for the new year — they are celebrating you turning 18.",
  ],
  closing: "Forever in your corner, cheering louder than a full stadium,",
  signature: "Your Bestie",
};

/**
 * Default friends' messages baked into the zine.
 * You can edit or add more real messages directly here before deploying,
 * OR friends can post live using the "Write a Note" Liquid Glass composer on the page!
 */
export const INITIAL_FRIEND_MESSAGES: FriendMessage[] = [
  {
    id: "msg-1",
    author: "Sara",
    role: "Partner in Crime",
    category: "Bestie",
    ink: "pink",
    message:
      "Happy 18th Monika!! Being born on Dec 31st is literally the coolest flex ever. Can't wait for all the chaos and memories we're about to make this year!",
    date: "31.12",
    likes: 18,
  },
  {
    id: "msg-2",
    author: "Lina",
    role: "Day-One Friend",
    category: "Day One",
    ink: "blue",
    message:
      "From all our random talks to laughing until we couldn't breathe — watching you turn 18 feels surreal. Stay this kind, iconic, and glowing forever.",
    date: "31.12",
    likes: 12,
  },
  {
    id: "msg-3",
    author: "Nour",
    role: "Matchday Buddy",
    category: "Jude Club",
    ink: "night",
    message:
      "Happy 18th to the biggest Jude Bellingham fan alive! Wishing you a year full of 90+5' last-minute wins, arms-out celebrations, and pure trophy energy #5!",
    date: "31.12",
    likes: 15,
  },
  {
    id: "msg-4",
    author: "Maya",
    role: "The Squad",
    category: "Squad",
    ink: "pink",
    message:
      "كل سنة وإنتِ طيبة يا مونيكا وعقبال سنين كتير كلها نجاح وضحك وراحة بال! 18 سنة وبداية أحلى مرحلة في حياتك إن شاء الله.",
    date: "31.12",
    likes: 14,
  },
];
