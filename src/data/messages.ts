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
  folio: "BIRTHDAY LOVE LETTER · 18",
  greeting: "Dearest Monika,",
  paragraphs: [
    "Eighteen whole years of you making the world sweeter, brighter, and infinitely warmer — and somehow you still manage to shine even more every single year.",
    "I wanted to give you something that never fades like flowers: your own dreamy pink corner on the internet, filled with your prettiest photos, a mandatory Jude Bellingham #5 appearance, an Italian birthday serenade, and a wall where everyone who adores you can leave a note from the heart.",
    "Thank you for every late-night laugh, every honest talk, and for always being so effortlessly, beautifully yourself. As the clock strikes midnight on December 31st, remember that the fireworks aren't just for the new year — they are celebrating you turning 18.",
  ],
  closing: "Forever in your corner, loving and cheering for you always,",
  signature: "Your Bestie ♡",
};

/**
 * Starts completely empty (no fake placeholder comments).
 * Friends can post real wishes live on the wall (or you can paste exported JSON here
 * to save collected wishes permanently).
 */
export const INITIAL_FRIEND_MESSAGES: FriendMessage[] = [];
