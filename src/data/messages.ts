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
 * Starts completely empty (no fake placeholder comments).
 * Friends can post real wishes live on the wall (or you can paste exported JSON here
 * to bake collected real wishes permanently into the repo).
 */
export const INITIAL_FRIEND_MESSAGES: FriendMessage[] = [];
