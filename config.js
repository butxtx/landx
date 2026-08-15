/* ============================================================
   77CK — CONFIG FILE
   এখানে টেক্সট, লোগো, লিংক, গেম লিস্ট এসব বদলান।
   অন্য কোনো ফাইল (HTML/CSS/JS) ঘাঁটাঘাঁটির দরকার নেই।

   ছবি রাখার ৩টা ফোল্ডার:
   - assets/logo/         → হেডার লোগো (১টা ছবি)
   - assets/hero-slides/  → হিরো সেকশনের ৩D স্ট্যাক (৫টা ছবি)
   - assets/games/        → নিচের স্ক্রলিং স্ট্রিপ (২০-৩০টা ছবি)
   ============================================================ */

window.SITE_CONFIG = {

  // ---------------- ব্র্যান্ড ----------------
  appName: "77CK7",
  logoImage: "assets/logo/logo.png", // খালি রাখলে টেক্সট-লোগো (77CK) দেখাবে

  // ---------------- হিরো সেকশন টেক্সট ----------------
  eyebrow: "বাংলাদেশের বিশ্বস্ত গেমিং প্ল্যাটফর্ম",
  tagline: "Shuffle. Play. Win Points.",
  subTagline: "বাংলাদেশের স্মার্টেস্ট স্কিল-বেজড কার্ড গেম — ৬০+ টেবিল, রিয়েল-টাইম রিওয়ার্ড",
  bonusText: "নতুন খেলোয়াড়দের জন্য ১০০ বোনাস পয়েন্ট",

  // ---------------- বাটন: রেজিস্টার (হেডারে) ----------------
  registerUrl: "#",
  registerLabel: "Register",

  // ---------------- বাটন: ডাউনলোড (হিরো + বটম স্টিকি বার) ----------------
  downloadUrl: "#",
  downloadLabel: "Download App",

  // ---------------- হিরো ৩D কার্ড স্ট্যাক — ৫টা ছবি ----------------
  heroSlides: [
    "assets/hero-slides/slide-1.png",
    "assets/hero-slides/slide-2.png",
    "assets/hero-slides/slide-3.png",
    "assets/hero-slides/slide-4.png",
    "assets/hero-slides/slide-5.png",
  ],
  heroSlideInterval: 3000, // মিলিসেকেন্ড

  // ---------------- গেমস সেকশন (মার্কি স্ট্রিপ) ----------------
  gamesEyebrow: "টেবিলে বসুন",
  gamesTitle: "ইনসাইড 77CK",
  // এখানে ২০-৩০টা ছবির পাথ দিন — ২ সারিতে ভাগ হয়ে উল্টো দিকে অটো-স্ক্রল করবে
  games: [
    "assets/games/game-01.png",
    "assets/games/game-02.png",
    "assets/games/game-03.png",
    "assets/games/game-04.png",
    "assets/games/game-05.png",
    "assets/games/game-06.png",
    "assets/games/game-07.png",
    "assets/games/game-08.png",
    "assets/games/game-09.png",
    "assets/games/game-10.png",
  ],

  // ---------------- স্ট্যাটস প্যানেল ----------------
  whyEyebrow: "কেন 77CK",
  whyTitle: "প্লেয়াররা যা পছন্দ করেন",
  stats: [
    { number: 60,  suffix: "+",  label: "গেম মোড",         icon: "🎮", suit: "♠" },
    { number: 100, suffix: "%",  label: "সিকিউর প্লাটফর্ম", icon: "🛡️", suit: "♦" },
    { number: 24,  suffix: "/7", label: "কাস্টমার সাপোর্ট",  icon: "🎧", suit: "♣" },
    { number: 10,  suffix: "K+", label: "একটিভ প্লেয়ার",    icon: "👥", suit: "♥" },
  ],

  // ---------------- বটম স্টিকি বার ----------------
  bottomBarBonusText: "🎁 ১০০ বোনাস পয়েন্ট",

  // ---------------- উইনার টিকার (স্ক্রলিং স্ট্রিপ) ----------------
  // এখানে র‍্যান্ডম নাম যোগ/বাদ দিতে পারেন — স্ক্রিপ্ট নিজে থেকে র‍্যান্ডম পয়েন্ট বসিয়ে নাম আর অ্যামাউন্ট মিলিয়ে টিকার বানাবে
  winnerTicker: {
    enabled: true,
    names: [
      "Rahim", "Karim", "Sumaiya", "Tanvir", "Nusrat", "Habib", "Farhana",
      "Shakil", "Mim", "Rakib", "Jannat", "Emon", "Priya", "Sohel",
      "Afsana", "Rifat", "Lamia", "Nayeem", "Sadia", "Imran",
    ],
    minPoints: 50,
    maxPoints: 5000,
    count: 16, // টিকারে একসাথে কতটা এন্ট্রি দেখাবে
    speed: 35, // সেকেন্ড, কম মানে দ্রুত স্ক্রল
  },

  // ---------------- ফুটার ----------------
  footerNote: "77CK একটি স্কিল-বেজড এন্টারটেইনমেন্ট অ্যাপ। কোনো রিয়েল-মানি জুয়া এখানে অন্তর্ভুক্ত নয়।",
  social: {
    whatsapp:  "",
    telegram:  "",
    facebook:  "",
    youtube:   "",
    instagram: "",
  },
};
