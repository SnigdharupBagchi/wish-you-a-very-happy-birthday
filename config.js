/**
 * Birthday Wish Website Configuration
 * ----------------------------------
 * Customize the photos, written messages, optional song file, and finale text here.
 *
 * - Put your MP3 song at "assets/music.mp3" (or update `musicSrc` below).
 *   If no audio file is found, a gentle built-in music-box Birthday melody plays automatically!
 * - Put your photos in "assets/photos/" (e.g., "assets/photos/photo1.jpg") and update `photo` below.
 *   If a photo file isn't added yet, a soft illustrated placeholder frame is shown automatically.
 * - Leave `writing` empty ("") to keep the right page clean and vacant like stationery paper,
 *   or type your personal birthday wish inside the quotes (use \n for new lines).
 */
window.BIRTHDAY_CONFIG = {
  // Song settings:
  // 1. Place your "Falak Tak" MP3 at "assets/falak-tak.mp3" and set musicSrc: "assets/falak-tak.mp3".
  // 2. `musicStartTime` is in seconds (52 = 0:52, right where "Falak tak chal saath mere" lyrics begin).
  // 3. When `musicSrc` is empty (""), the built-in romantic synth plays the "Falak Tak" chorus melody directly!
  musicSrc: "assets/falak-tak.mp3",
  musicStartTime: 52,
  musicTitle: "Falak Tak",

  // Card front cover
  cover: {
    badge: "For Someone Special",
    title: "Happy Birthday",
    subtitle: "Open slowly & turn each page",
  },

  // Multiple spreads inside the card:
  // Left page = photo (set e.g. "assets/photos/photo1.jpg" once you add photos)
  // Right page = clean, spacious writing side (vacant by default, or add your wish in `writing`)
  pages: [
    {
      blankLeft: true,
      leftNote: "For Pechi ❤️",
      writing:
        "Happy Birthday pechi ❤️..\nI hope you have a wonderful birthday and a very happy year ahead..\nI really wish you all the best for the upcoming part.. we all are growing up.. suddenly our college life is also coming to an end.. the next part is about to begin.. somehow 2027 came faster than expected.. the year that felt so far is somehow coming in just a few days.. many things changed.. I hope you got everything you dreamed for.. and cheers to many more to come\nI wish you all the best for the life ahead..\n\nHere are some of the moments which may bring that smile on that pretty face.. enjoy the trip <3",
      date: "",
    },
    {
      photo: "assets/photos/photo1.jpg",
      caption: "Memory 01",
      writing:
        "the sweet innocent girl just sitting in the corner.. not knowing this girl is going to be the biggest part of my life",
      date: "",
    },
    {
      photo: "assets/photos/photo2.jpg",
      caption: "Memory 02",
      writing:
        "the girl who just asked to not block her view, the girl who does possess the capability to knock anyone out of their senses :)",
      date: "",
    },
    {
      photo: "assets/photos/photo4.jpg",
      caption: "Memory 03",
      writing: "The pretty girl casually flexing her jawline :)",
      date: "",
    },
    {
      photo: "assets/photos/photo3.jpg",
      caption: "Memory 04",
      writing: "jekhane dekhe tule ney kole :)\nthe first love of this pechi",
      date: "",
    },
    {
      photo: "assets/photos/photo5.jpg",
      caption: "Memory 05",
      writing:
        "The picture says it all...\nGirl and her love for momos and all other foods",
      date: "",
    },
    {
      video: "assets/video/ending-video.mp4",
      caption: "Memory 06",
      writing: "gubluu baccha <3",
      date: "",
    },
    {
      blankLeft: true,
      leftNote: "Happy Birthday",
      leftOrnament: true,
      writing:
        "Bhalo thak.. fun kor.. enjoy your life.. ik you will achieve all the dreams you have seen.. My strong baccha.. you really deserve to be the happiest..\nI really hope you well..\nHappy birthday once again sonai ❤️ \nMaybe we will come across each other someday down the path.. but I am and will always there as your loudest cheerleader.. maybe the sound won't reach you.. but I am and will be always there... Have a great life ahead gubluu\nWishing you the happiest birthday of all pechi",
      date: "",
    },
  ],

  // Back cover shown briefly when the card closes
  backCover: {
    note: "Made with love, sunflowers & roses",
  },

  // Final Bouquet (Sunflowers & Roses) + Dairy Milk Bubbly Pop-up Message
  finale: {
    heading: "A Little Something For You",
    message:
      "I really wish you a very good HAPPY BIRTHDAY\nand i just wanna thank you for everything,\nHappy 22 pechi.. buri hoye jacchis :)\nReally miss you a lot re kiddo\nLove you ♡",
    signature: "-Rup",
    continueButtonText: "Continue",
  },

  // Final black screen prompt
  replay: {
    title: "The End",
    prompt: "Would you like to repeat it?",
    buttonText: "Repeat",
  },
};
