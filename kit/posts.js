// A week of Reacher social posts, built only from customer results published on reacherapp.com (read 10 Dec 2026).
// check() fails any post that uses a number the site doesn't publish or runs past what a feed shows before truncating.

export const READ_ON = "10 Dec 2026";
export const SOURCE = "https://reacherapp.com/";

// Every figure a post may use, as written on reacherapp.com.
export const FACTS = ["2.7×", "17", "$2.62M", "14.8×", "65", "1,908", "8×", "£600.5K", "25,802", "3.2×", "458", "1,100", "3,000+", "10,000", "18", "11", "6", "1", "2", "3", "T1", "T2"];

// Characters each feed shows before "more" (or the hard cap, for X and YouTube titles).
export const PLATFORMS = {
  tiktok: { label: "TikTok", fold: 150 },
  ig: { label: "Instagram Reels", fold: 125 },
  linkedin: { label: "LinkedIn", fold: 210 },
  x: { label: "X", fold: 280 },
  yt: { label: "YouTube Shorts title", fold: 100 },
};

export const POSTS = [
  {
    id: "colourpop", day: "Mon", brand: "ColourPop", kind: "Customer win",
    big: "2.7×", unit: "GMV in 17 days",
    beats: [["ColourPop wanted more", "TikTok Shop sales."], ["2.7×", "GMV in 17 days"], ["$2.62M", "in creator GMV"], ["Run your creator", "program on Reacher."]],
    captions: {
      tiktok: "ColourPop hit 2.7× GMV in 17 days on TikTok Shop. Here's what changed when creators did the selling. #tiktokshop",
      ig: "2.7× GMV in 17 days. How ColourPop scaled TikTok Shop with creators, and $2.62M in creator GMV so far.",
      linkedin: "ColourPop reached 2.7× GMV in 17 days on TikTok Shop, and $2.62M in cumulative creator GMV.\n\nThe lesson for TikTok Shop brands: creators are the sales team. Reacher Plus ran the program end to end.",
      x: "ColourPop: 2.7× GMV in 17 days on TikTok Shop, $2.62M cumulative creator GMV.\n\nCreators are the sales team now.",
      yt: "ColourPop: 2.7× TikTok Shop GMV in 17 days",
    },
  },
  {
    id: "pooper", day: "Tue", brand: "Accelerator by Dr. Pooper", kind: "Customer win",
    big: "14.8×", unit: "creator GMV in six months",
    beats: [["65 active creators.", "Six months later?"], ["1,908", "active creators"], ["14.8×", "creator GMV"], ["Scale creators", "with Reacher."]],
    captions: {
      tiktok: "65 creators → 1,908 creators in six months. Creator GMV went 14.8×. This is what TikTok Shop scale looks like.",
      ig: "From 65 to 1,908 active creators in six months, and 14.8× creator GMV. Save this for your next program.",
      linkedin: "Accelerator by Dr. Pooper went from 65 active creators to 1,908 in six months, and creator GMV grew 14.8×.\n\nOutreach volume moved it: Reacher can reach up to 10,000 creators a day.",
      x: "65 → 1,908 active creators in six months.\n14.8× creator GMV.\n\nAccelerator by Dr. Pooper on TikTok Shop, with Reacher Plus.",
      yt: "65 to 1,908 creators: 14.8× TikTok Shop GMV",
    },
  },
  {
    id: "sunny", day: "Wed", brand: "Sunny Isle", kind: "Customer win",
    big: "8×", unit: "creator GMV in two months",
    beats: [["Two months", "on TikTok Shop."], ["8×", "creator GMV"], ["T1 Rising", "to T2 Pro"], ["Level up", "with Reacher."]],
    captions: {
      tiktok: "8× creator GMV in two months. Sunny Isle went from T1 Rising to T2 Pro on TikTok Shop. #tiktokshopseller",
      ig: "Sunny Isle: 8× creator GMV in two months, T1 Rising to T2 Pro. Which tier is your shop on?",
      linkedin: "Sunny Isle grew creator GMV 8× in two months and moved from T1 Rising to T2 Pro on TikTok Shop.\n\nTier jumps come from consistent creator output, week after week.",
      x: "Sunny Isle: 8× creator GMV in two months.\nT1 Rising → T2 Pro on TikTok Shop.",
      yt: "8× creator GMV in 2 months: T1 to T2 on TikTok Shop",
    },
  },
  {
    id: "freesoul", day: "Thu", brand: "Free Soul", kind: "Customer win",
    big: "#1", unit: "wellness brand on UK TikTok Shop",
    beats: [["One Super Brand Day.", ""], ["25,802", "videos"], ["£600.5K", "creator GMV"], ["#1 wellness brand", "on UK TikTok Shop"]],
    captions: {
      tiktok: "25,802 videos. £600.5K in creator GMV. One Super Brand Day. Free Soul became the #1 wellness brand on UK TikTok Shop.",
      ig: "One day, 25,802 creator videos, £600.5K creator GMV. Free Soul's Super Brand Day on UK TikTok Shop.",
      linkedin: "Free Soul's Super Brand Day: £600.5K in creator GMV across 25,802 videos, and the #1 wellness brand on UK TikTok Shop.\n\nBig days are won weeks before, in creator recruiting.",
      x: "Free Soul, Super Brand Day on UK TikTok Shop:\n25,802 videos\n£600.5K creator GMV\n#1 wellness brand",
      yt: "25,802 videos in one day: Free Soul on UK TikTok Shop",
    },
  },
  {
    id: "momofuku", day: "Fri", brand: "Momofuku Goods", kind: "Customer win",
    big: "3.2×", unit: "earned media value in one month",
    beats: [["458 sample requests.", "One month later?"], ["1,100", "sample requests"], ["3.2×", "earned media value"], ["Get creators asking", "for your product."]],
    captions: {
      tiktok: "Sample requests went from 458 to 1,100 in one month. Momofuku Goods saw 3.2× earned media value. #tiktokshop",
      ig: "458 → 1,100 sample requests in a month, and 3.2× earned media value for Momofuku Goods.",
      linkedin: "Momofuku Goods took sample requests from 458 to 1,100 in one month, and earned media value grew 3.2×.\n\nWhen creators ask for your product, the outreach is working.",
      x: "Momofuku Goods in one month:\nSample requests 458 → 1,100\nEarned media value 3.2×",
      yt: "458 to 1,100 sample requests: Momofuku Goods on TikTok Shop",
    },
  },
];

export const numbersIn = (s) => s.match(/[£$#]?\d[\d,.]*[×%KM]?/g) || [];

export function check(post) {
  const out = [];
  for (const [k, p] of Object.entries(PLATFORMS)) {
    const text = post.captions[k] || "";
    const first = k === "x" || k === "yt" ? text : text.split("\n")[0];
    if (!text) out.push(`${p.label}: missing`);
    else if (first.length > p.fold) out.push(`${p.label}: first line is ${first.length} chars, feed shows ${p.fold}`);
  }
  const all = [post.big, post.unit, ...post.beats.flat(), ...Object.values(post.captions)].join(" ");
  for (const n of numbersIn(all)) {
    const bare = n.replace(/^#/, "");
    if (!FACTS.includes(n) && !FACTS.includes(bare) && n !== "#1") out.push(`"${n}" is not on reacherapp.com`);
  }
  return out;
}

export const BEAT = 1.9;
export const duration = (post) => post.beats.length * BEAT + 0.6;

const ts = (x) => { const ms = Math.round(x * 1000); return `00:00:${String(Math.floor(ms / 1000)).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
export function captionsSrt(post) {
  return post.beats.map((b, i) => `${i + 1}\n${ts(i * BEAT)} --> ${ts((i + 1) * BEAT)}\n${b.filter(Boolean).join(" ")}\n`).join("\n");
}
