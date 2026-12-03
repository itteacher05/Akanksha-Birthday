/* ==========================================================
   AKANKSHA · THE BIRTHDAY EXPERIENCE  —  PERSONALISATION FILE
   Saari text, photos aur music yahin se change hoti hai.
   Placeholders you can use inside any text:
     {name}  -> full name          {NAME}  -> FULL NAME
     {short} -> short name         {SHORT} -> SHORT NAME
     {sender}-> your name
   ========================================================== */
const birthdayConfig = {
  /* ---- People ---- */
  name: "Akanksha Yadav",
  shortName: "Akanksha",
  sender: "Aman Kumar",
  signature: "Aman Kumar",
  theme: "black-gold",
  birthdayDate: "",                       // left empty on purpose — add when known (not displayed)
  watermark: "Crafted with ❤️ by Aman Kumar",

  /* ---- Music: put a licensed mp3 at this path. If the file is missing,
         the site plays a built-in synthesised instrumental instead. ---- */
  music: "assets/music/birthday.mp3",

  /* ---- Scene 1 ---- */
  openingMessage: "Some days are special...",
  openingLine2: "But some people make every day special.",
  openingLine3: "{SHORT}, THIS ONE IS FOR YOU.",
  openButton: "OPEN YOUR SURPRISE ✨",

  /* ---- Scene 2 ---- */
  birthdayTitle: "HAPPY BIRTHDAY",
  birthdayMessage: "Today is all about YOU.",
  nextButton: "Continue",

  /* ---- Scene 3 ---- */
  galleryHeading: "Every Picture Has A Story...",
  swipeHint: "Swipe or scroll, and tap a photo to see it full screen",

  /* ---- Scene 4 ---- */
  letterHeading: "A Few Words From The Heart...",
  letterButton: "OPEN YOUR LETTER 💌",
  letter: `Dear Akanksha,

On your special day, I just want to wish you endless happiness, beautiful opportunities and success in everything you do.

May your life always be filled with smiles, positivity and wonderful memories.

Keep shining, keep smiling and never stop believing in yourself.

You deserve all the good things life has to offer.

Wishing you a truly wonderful birthday!

Warm wishes,
Aman ❤️`,

  /* ---- Scene 5 ---- */
  wishText: "Close your eyes and make a wish.",
  blowButton: "BLOW THE CANDLES",
  micButton: "🎤 Use microphone",
  wishDone: "May all your wishes come true!",

  /* ---- Scene 6 ---- */
  giftHeading: "Wait... Your surprise isn't over yet!",
  giftButton: "OPEN YOUR GIFT 🎁",
  gift: {
    photo: "assets/photos/photo3.jpg",    // gift photo (change freely)
    pos: "50% 15%",
    title: "Made just for you",
    message: "Here's to a year with more reasons to smile than you can count. Happy Birthday, {short}!"
  },

  /* ---- Scene 7 ---- */
  memoriesHeading: "Some People Make Life More Beautiful.",
  memoriesMessage: `Life becomes more beautiful when we have people around us who bring happiness, positivity and wonderful memories.

May your journey ahead be filled with new opportunities, beautiful experiences and countless reasons to smile.

Keep shining and always stay amazing.`,
  memoryPhotos: [1, 4, 6],               // positions (0 = first photo) from the list below

  /* ---- Scene 8 ---- */
  finaleWish1: "May every new chapter of your life bring happiness, success and beautiful surprises.",
  finaleWish2: "Stay Blessed. Keep Smiling. Keep Shining.",
  finaleSign: "Warm Wishes,\nAMAN ❤️",
  replayButton: "EXPERIENCE THE SURPRISE AGAIN ↻",

  /* ---- Photos (add as many as you like; 20+ is fine) ----
     src: file path in assets/photos/        caption: text under the photo
     pos: which part stays visible in the portrait crop ("x% y%")
     placeholder: true  -> shows a clearly-labelled placeholder card instead   */
  photos: [
    { src: "assets/photos/photo1.jpg", caption: "Some moments deserve to last forever.", pos: "47% 40%" },
    { src: "assets/photos/photo2.jpg", caption: "Beautiful memories, endless smiles.",   pos: "30% 20%" },
    { src: "assets/photos/photo3.jpg", caption: "Every picture holds a little happiness.", pos: "50% 15%" },
    { src: "assets/photos/photo4.jpg", caption: "Moments that make life special.",       pos: "59% 0%" },
    { src: "assets/photos/photo5.jpg", caption: "A beautiful memory.",                   pos: "50% 10%" },
    { src: "assets/photos/photo6.jpg", caption: "Moments worth remembering.",            pos: "50% 50%" },
    { src: "assets/photos/photo7.jpg", caption: "Some moments deserve to last forever.", pos: "50% 30%" }
  ]
};

/* expose to the other scripts (do not remove) */
window.birthdayConfig = birthdayConfig;
