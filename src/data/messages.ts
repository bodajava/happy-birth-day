export type FriendCategory = "Bestie" | "Squad" | "Day One" | "VIP";
export type InkTheme = "pink" | "berry" | "plum";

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
  isLongLetter?: boolean;
}

export const FEATURED_LETTER = {
  from: "From Me to You",
  folio: "EDITION NO. 18 · FEATURED LETTER",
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
 * Real birthday wishes from Monika's friends so everyone can see them across all devices!
 */
export const INITIAL_FRIEND_MESSAGES: FriendMessage[] = [
  {
    id: "friend-kj",
    author: "Kj",
    role: "Friends",
    category: "Bestie",
    ink: "pink",
    message:
      "Daniela, I hope you have a fantastic birthday 🎂 and that all your wishes come true!",
    date: "28.12",
    likes: 1,
  },
  {
    id: "friend-lychee",
    author: "Lychee",
    role: "Gypsy twin",
    category: "Bestie",
    ink: "berry",
    message:
      "I'll never forget our HelloTalk trolling days 😂. Everything is just more fun and lighthearted with you, and I'm genuinely glad we crossed paths. Here's to more stupid conversations, endless laughter and many more memories together",
    date: "28.12",
    likes: 2,
  },
  {
    id: "friend-marco",
    author: "Marco",
    role: "Victim",
    category: "VIP",
    ink: "plum",
    message:
      "Happy 18th birthday, Daniela!! 🎉🥳🎂 Congratulations on officially becoming an auntie, even though I'm sure you'll still act brain rotted. I hope your day is filled with happiness, lots of sweets, and people pretending you're not annoying for once 😂",
    date: "28.12",
    likes: 1,
  },
  {
    id: "friend-taro",
    author: "Taro ~x~",
    role: "Sugar mama",
    category: "Day One",
    ink: "pink",
    message:
      "Happy 18th Birthday ~ 🎉🥳🎉 finally legal!!!! Thank god you were born cos my eyes has been blessed by that fine ass face card 😍. Literally met you on my first days on HT, went through random shenanigans and the era we got catfished 😂😂. Girll you crack me up so much, literally by serotonin ~ wishing you the best and many more to come!",
    date: "28.12",
    likes: 1,
  },
  {
    id: "friend-poki",
    author: "Poki",
    role: "Friend",
    category: "Squad",
    ink: "berry",
    message:
      "I wish you get super rich and your bank accounts has more than 7 numbers",
    date: "29.12",
    likes: 1,
  },
  {
    id: "friend-camille",
    author: "Camille",
    role: "Friend",
    category: "Squad",
    ink: "plum",
    message:
      "congratulations on reaching adulthood and i wish her more birthdays to come. and that i hope i get to know her more too since she was pretty cool when i last talked to her!!!",
    date: "30.12",
    likes: 1,
  },
  {
    id: "friend-james",
    author: "James",
    role: "Friend",
    category: "Squad",
    ink: "pink",
    isLongLetter: true,
    message:
      "Dear Daniela,\n\nI’m writing to wish you a happy birthday, and, with hope, share with you a warmth you may carry forward. Recall always your heart is worthy, and that you were born close to God. Where you exist, art has birthed a beauty men will pursue. To this end, you are a great prize in the eyes of the many, but also, a great threat to the jealous few. To protect your soul is a lifelong mission, best preserved in the gratitudes of what leads you to a life you feel you could live forever, for that gratitude is nothing more than your will to multiply what you treasure. I know that you’re silly and full of the want to play, and I’m confirming for you that these are qualities which ought to stay. From this day until the day you love yourself enough to have a child, and find that God has smiled enough to give you a man which confirms this love, I hope that you appreciate in others what you wish to make excellent within yourself. I hope for you an eternity of good health, a steadfast sense of self, and the greatest wealth you might yet want. If ever your body grows gaunt, or you wish to flaunt with delusions to escape a human pain, recall always that it is driest before the rain. That those who know you will love you, and find you, and keep you from that pain. The truth is that a girl doesn’t ever need to be alone, and can always, even by herself, plant the seeds of home. It only takes one good reason to live with fortune at your side, and modesty with grace and gratitude will ensure this reason may never hide. So, with the skeleton of new life in some small way described, I hope that your memory and future, as they are within myself, are always blessed and alive.\n\nSincerely, James.",
    date: "30.12",
    likes: 1,
  },
];
