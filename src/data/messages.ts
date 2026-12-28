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
  from: "From Me to You",
  folio: "A PERSONAL LETTER FOR YOU ♡",
  greeting: "HAPPY BIRTHDAY MONIKAAA 😭❤️",
  paragraphs: [
    "It’s actually so funny how we met online and how our friendship literally started with an argument, yet somehow you ended up becoming one of the people I cherish the most in my life. I genuinely never would’ve expected that, but I’m so glad things turned out the way they did.",
    "I’m really grateful to have met you, and I hope we can keep this friendship alive for a very long time because you’re genuinely someone I wouldn’t want to lose. Even though we met online, you’ve become someone who means a lot to me, and I hope you know that.",
    "I hope this new chapter of your life brings you nothing but happiness, good memories, success and everything you could possibly wish for. May all your wishes come true, may life treat you kindly, and may you continue mogging everyone as always 🙏😭.",
    "Here’s to many more years of friendship, more memories and hopefully fewer arguments (although I can’t promise anything).",
  ],
  closing: "HAPPY BIRTHDAY AGAIN MONIKA, YOU DESERVE THE BEST!! ❤️",
  signature: "",
};

/**
 * Starts completely empty — only real wishes from Monika's friends appear here.
 */
export const INITIAL_FRIEND_MESSAGES: FriendMessage[] = [];
