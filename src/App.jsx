import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SmoothScroll, Reveal, Arrow, easeOut } from "./motion";
import { drawShort, drawCover, fontsReady } from "./draw.js";
import { POSTS, PLATFORMS, READ_ON, check, duration, captionsSrt } from "../kit/posts.js";

const REPO = "https://github.com/dhruvpaleja/reacher-social-week";
const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const word = (w, i, cls = "") => (
  <motion.span key={i} className={`inline-block mr-[0.22em] ${cls}`} initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.15 + i * 0.07, ease: easeOut }}>{w}</motion.span>
);

function download(name, blob) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function Short({ post, scale = 0.4, t: tOut, playing = true, onTime, className = "" }) {
  const ref = useRef(null);
  const st = useRef({ t: 0, last: 0 });
  useEffect(() => {
    let id = 0, live = true;
    const c = ref.current, ctx = c.getContext("2d"), total = duration(post);
    st.current = { t: 0, last: 0 };
    fontsReady().then(() => {
      if (reduce() && tOut == null) { drawShort(ctx, c.width, c.height, post, 1.9 * 1.3); return; }
      const loop = (now) => {
        if (!live) return;
        const s = st.current;
        if (tOut != null) s.t = tOut; else if (playing) s.t = (s.t + (s.last ? (now - s.last) / 1000 : 0)) % total;
        s.last = now;
        drawShort(ctx, c.width, c.height, post, s.t);
        onTime?.(s.t);
        id = requestAnimationFrame(loop);
      };
      id = requestAnimationFrame(loop);
    });
    return () => { live = false; cancelAnimationFrame(id); };
  }, [post, tOut, playing, onTime]);
  return <canvas ref={ref} width={1080 * scale} height={1920 * scale} className={className} role="img" aria-label={`Short-form post: ${post.brand}, ${post.big} ${post.unit}`} />;
}

async function record(post, onProgress) {
  await fontsReady();
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const ctx = c.getContext("2d"), total = duration(post);
  const type = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  if (!type) throw new Error("This browser can't record video. Chrome or Edge can.");
  const rec = new MediaRecorder(c.captureStream(30), { mimeType: type, videoBitsPerSecond: 8_000_000 });
  const chunks = []; rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const done = new Promise((r) => (rec.onstop = r));
  rec.start(250);
  const t0 = performance.now();
  await new Promise((resolve) => {
    const step = () => { const t = (performance.now() - t0) / 1000; drawShort(ctx, 1080, 1920, post, Math.min(t, total - 0.001)); onProgress(Math.min(1, t / total)); if (t < total + 0.2) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  rec.stop(); await done;
  return new Blob(chunks, { type: "video/webm" });
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const [i, setI] = useState(0);
  useEffect(() => { if (reduce()) return; const id = setInterval(() => setI((x) => (x + 1) % POSTS.length), duration(POSTS[0]) * 1000); return () => clearInterval(id); }, []);
  return (
    <section ref={ref} className="relative overflow-hidden bg-[linear-gradient(180deg,#cfe3ff_0%,#eaf2ff_60%,#fff_100%)]">
      <motion.div style={{ y: y1 }} className="pointer-events-none absolute -top-20 right-[8%] w-[420px] h-[420px] rounded-full bg-[#a4c8ff]/60 blur-[80px]" />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-20 md:pb-24 grid grid-cols-1 lg:grid-cols-[1.3fr_.7fr] gap-12 items-center">
        <div>
          <motion.p className="mono text-[12px] uppercase text-blue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>For Reacher's Social Media Marketer role</motion.p>
          <h1 className="kin mt-5 text-[clamp(46px,6.8vw,100px)] text-navy">
            {"Next week's posts,".split(" ").map((w, k) => word(w, k))}
            <br />
            {"already made.".split(" ").map((w, k) => word(w, k + 3, "text-blue"))}
          </h1>
          <motion.p className="mt-7 text-[18px] md:text-[20px] text-mute max-w-[54ch] leading-relaxed" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .7, ease: easeOut }}>
            Five customer wins from your own site, turned into a Monday-to-Friday calendar: a short for each, plus captions for TikTok, Instagram, LinkedIn, X and YouTube, each cut to what the feed shows before "more". Every short renders live here and saves as a video.
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .85, ease: easeOut }}>
            <a href="#week" className="btn btn-p">Open the week <Arrow className="w-4 h-4" /></a>
            <a href="#me" className="btn btn-ghost">About me</a>
          </motion.div>
        </div>
        <motion.div style={{ y: y2 }} className="mx-auto" initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: .4, ease: easeOut }}>
          <div className="w-[min(68vw,300px)] rounded-[18px] overflow-hidden ring-1 ring-[#2f5fd0]/20 shadow-[0_30px_80px_-30px_rgba(11,27,63,.45)]"><Short post={POSTS[i]} className="w-full h-auto block" /></div>
          <p className="mt-3 mono text-[11px] text-mute text-center">Live: {POSTS[i].day}, {POSTS[i].brand}</p>
        </motion.div>
      </div>
    </section>
  );
}

const SHOTS = [["r1", "reacherapp.com"], ["r4", "Results"], ["r2", "For creators"], ["r5", "Platform"], ["r3", "Pricing"], ["r6", "AI workflows"]];
function Marquee() {
  const row = [...SHOTS, ...SHOTS];
  return (
    <section className="border-y border-line py-10 overflow-hidden">
      <p className="max-w-[1320px] mx-auto px-5 md:px-8 mono text-[12px] uppercase text-mute">Every number in the posts comes from these pages</p>
      <div className="mt-6 flex w-max gap-5 marq">
        {row.map(([f, l], k) => (
          <figure key={k} className="w-[300px] md:w-[420px] shrink-0">
            <img src={`./img/${f}.jpg`} alt={k < SHOTS.length ? `Reacher page: ${l}` : ""} loading="lazy" className="w-full aspect-[16/10] object-cover object-top rounded-lg border border-line" />
            <figcaption className="mt-2 text-[13px] text-mute">{l}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Caption({ k, text }) {
  const p = PLATFORMS[k];
  const first = k === "x" || k === "yt" ? text : text.split("\n")[0];
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1400); } catch {} };
  return (
    <div className="py-4 border-b border-line">
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-[14px] font-semibold">{p.label}</h4>
        <div className="flex items-baseline gap-4">
          <span className={`mono text-[12px] ${first.length > p.fold ? "text-[#c2410c]" : "text-mute"}`}>{first.length}/{p.fold} before the fold</span>
          <button onClick={copy} className="text-[13px] font-semibold text-blue hover:underline w-[52px] text-right">{ok ? "Copied" : "Copy"}</button>
        </div>
      </div>
      <p className="mt-1.5 text-[15px] leading-relaxed whitespace-pre-line">{text}</p>
    </div>
  );
}

function Week() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [scrub, setScrub] = useState(null);
  const [now, setNow] = useState(0);
  const [rec, setRec] = useState(null);
  const tRef = useRef(0);
  const onTime = useRef((t) => { tRef.current = t; }).current;
  useEffect(() => { const id = setInterval(() => setNow(tRef.current), 120); return () => clearInterval(id); }, []);
  const post = POSTS[i], total = duration(post), warn = check(post);
  const exp = async () => { try { setRec(0); download(`reacher-${post.id}-short.webm`, await record(post, setRec)); } catch (e) { alert(e.message); } setRec(null); };
  const cover = async () => { await fontsReady(); const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; drawCover(c.getContext("2d"), 1080, 1920, post); c.toBlob((b) => download(`reacher-${post.id}-cover.png`, b), "image/png"); };
  return (
    <section id="week" className="border-b border-line">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-blue">The week</p>
          <h2 className="kin mt-4 text-[clamp(36px,5.2vw,70px)] text-navy max-w-[17ch]">One customer win a day, on five platforms.</h2>
          <p className="mt-5 text-[17px] text-mute max-w-[62ch] leading-relaxed">Pick a day. The short plays, and the five captions underneath are written for how each feed reads: a hook on TikTok, a save-worthy line on Instagram, the lesson on LinkedIn, the numbers on X, a search-friendly title on YouTube.</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-5 border border-line rounded-[14px] overflow-hidden" role="tablist">
          {POSTS.map((p, k) => (
            <button key={p.id} role="tab" aria-selected={k === i} onClick={() => { setI(k); setScrub(null); }}
              className={`text-left px-3 md:px-5 py-3 md:py-4 border-r last:border-r-0 border-line transition-colors ${k === i ? "bg-[#2f5fd0] text-white" : "hover:bg-[#eef4ff]"}`}>
              <span className={`mono text-[11px] uppercase ${k === i ? "text-white/75" : "text-mute"}`}>{p.day}</span>
              <span className="block mt-1 text-[clamp(18px,2.4vw,30px)] font-bold tracking-[-0.04em] leading-none">{p.big}</span>
              <span className={`hidden md:block mt-1.5 text-[13px] truncate ${k === i ? "text-white/85" : "text-mute"}`}>{p.brand}</span>
            </button>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 lg:gap-14 items-start">
          <div className="mx-auto lg:mx-0">
            <div className="w-[min(78vw,330px)] rounded-[16px] overflow-hidden border border-line"><Short post={post} scale={0.5} className="w-full h-auto block" playing={playing && scrub == null} t={scrub} onTime={onTime} /></div>
            <div className="mt-4 flex items-center gap-3">
              <button onClick={() => setPlaying((p) => !p)} className="btn btn-ghost !py-2 !px-3 w-[78px] justify-center">{playing ? "Pause" : "Play"}</button>
              <input type="range" min={0} max={total} step={0.05} value={Math.min(scrub ?? now, total)} aria-label="Scrub the short" onChange={(e) => setScrub(+e.target.value)} onPointerUp={() => setScrub(null)} onKeyUp={() => setScrub(null)} className="flex-1 accent-[#2f5fd0]" />
              <span className="mono text-[12px] text-mute w-[40px] text-right">{(scrub ?? now).toFixed(1)}s</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={exp} disabled={rec != null} className="btn btn-p !py-2.5">{rec != null ? `Recording ${Math.round(rec * 100)}%` : "Save video"}</button>
              <button onClick={cover} className="btn btn-ghost !py-2.5">Cover PNG</button>
              <button onClick={() => download(`reacher-${post.id}.srt`, new Blob([captionsSrt(post)], { type: "text/plain" }))} className="btn btn-ghost !py-2.5">.srt</button>
            </div>
          </div>
          <div className="min-w-0">
            <p className="mono text-[12px] uppercase text-mute">{post.day} · {post.brand} · {post.big} {post.unit}</p>
            <div className="mt-2 border-t border-line">
              {Object.keys(PLATFORMS).map((k) => <Caption key={post.id + k} k={k} text={post.captions[k]} />)}
            </div>
            <p className={`mt-3 mono text-[12px] ${warn.length ? "text-[#c2410c]" : "text-[#047857]"}`}>{warn.length ? warn.join("; ") : "Every caption fits before the fold · every number is on reacherapp.com"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Grid() {
  const refs = useRef([]);
  useEffect(() => { fontsReady().then(() => POSTS.forEach((p, k) => { const c = refs.current[k]; if (c) drawCover(c.getContext("2d"), c.width, c.height, p); })); }, []);
  return (
    <section className="border-b border-line bg-[#f4f8ff]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <Reveal>
          <p className="mono text-[12px] uppercase text-blue">The covers</p>
          <h2 className="kin mt-4 text-[clamp(34px,4.6vw,60px)] text-navy max-w-[18ch]">Your grid, if this ran next week.</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3">
          {POSTS.map((p, k) => (
            <Reveal key={p.id} delay={k * .05}>
              <canvas ref={(el) => (refs.current[k] = el)} width={360} height={640} className="w-full h-auto rounded-[12px] border border-line bg-white" role="img" aria-label={`Cover: ${p.brand} ${p.big}`} />
              <p className="mt-2 text-[13px] text-mute">{p.day} · {p.brand}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const HOW = [
  ["Only your numbers", `Every figure is a customer result published on reacherapp.com (read ${READ_ON}). A test fails if a post uses any other number.`],
  ["Written for the fold", "Each caption's first line fits what that feed shows before \"more\": 150 on TikTok, 125 on Instagram, 210 on LinkedIn. X stays under 280 and YouTube titles under 100."],
  ["One idea per platform", "TikTok gets the hook, Instagram the save, LinkedIn the lesson for brands and agencies, X the raw numbers, YouTube the search title."],
  ["Short and silent-safe", "Each short is four beats in under ten seconds with all the meaning on screen, so it works with the sound off, and it ships with an .srt file."],
];
function How() {
  return (
    <section className="border-b border-line">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <Reveal><h2 className="kin text-[clamp(34px,4.6vw,60px)] text-navy max-w-[18ch]">Rules I held the week to.</h2></Reveal>
        <ol className="mt-10 border-t border-line">
          {HOW.map(([h, t], k) => (
            <Reveal key={h} delay={k * .04}>
              <li className="grid grid-cols-[44px_1fr] md:grid-cols-[80px_320px_1fr] gap-x-4 gap-y-1 py-6 border-b border-line">
                <span className="mono text-[13px] text-blue pt-1">0{k + 1}</span>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{h}</h3>
                <p className="col-start-2 md:col-start-3 text-[16px] text-mute leading-relaxed">{t}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const ROLE = [
  ["I make short-form", "I edit short-form video and make AI UGC ads with Google Flow. My editing portfolio is at yatrimedia.com."],
  ["I run the ads too", "I run Meta, Google and LinkedIn campaigns hands-on and have four years of SEO, so posts can turn into demos and trials, not just views."],
  ["I build", "Five years of building for the web, including the Jyotish app at Soul Yatri, now used by 5,000 astrologers. This page and its video renderer are mine."],
  ["I sell", "I started in sales at Go Shoonya at 15 and have done 20,000+ one-to-one consultations, which helps when you're working with sales on social selling."],
];
function Role() {
  return (
    <section id="me" className="border-b border-line bg-[#f4f8ff]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <p className="mono text-[12px] uppercase text-blue">Why me</p>
          <h2 className="kin mt-4 text-[clamp(36px,5.2vw,70px)] text-navy max-w-[17ch]">Plan it, make it, post it, measure it.</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ROLE.map(([h, t], k) => (
            <Reveal key={h} delay={k * .05} className="rounded-[14px] border border-line bg-white p-6 md:p-8">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{h}</h3>
              <p className="mt-2 text-[16px] text-mute leading-relaxed">{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="relative overflow-hidden bg-[#2f5fd0] text-white">
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-[520px] h-[520px] rounded-full bg-[#a4c8ff]/30 blur-[90px]" />
      <div className="relative max-w-[1320px] mx-auto px-5 md:px-8 py-24 md:py-32">
        <Reveal>
          <h2 className="kin text-[clamp(46px,7.6vw,112px)] max-w-[14ch]">Let me run Reacher's feed.</h2>
          <p className="mt-6 text-[18px] text-white/85 max-w-[58ch]">I'm Dhruv Paleja, 20, from Mumbai. I'm applying for the remote Social Media Marketer role on your Ashby page. I'm happy to work US hours, and I can join immediately.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="mailto:chindhru@gmail.com?subject=Reacher%20social" className="btn btn-w">chindhru@gmail.com <Arrow className="w-4 h-4" /></a>
            <a href={REPO} className="btn btn-line">The code</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <div className="bg-navy text-white text-[13px] text-center px-4 py-2.5 mono">Not Reacher's website or posts. A job sample by Dhruv Paleja for the Social Media Marketer role.</div>
      <div className="sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-line">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap">A social week <span className="hidden sm:inline text-mute font-normal">for Reacher</span></span>
          <nav className="flex items-center gap-5 text-[14px]">
            <a href="#week" className="hidden sm:inline text-mute hover:text-ink">The week</a>
            <a href="#me" className="btn btn-p !py-2 whitespace-nowrap">About me</a>
          </nav>
        </div>
      </div>
      <main>
        <Hero />
        <Marquee />
        <Week />
        <Grid />
        <How />
        <Role />
        <Final />
      </main>
      <footer className="max-w-[1320px] mx-auto px-5 md:px-8 py-8 mono text-[12px] text-mute">Made by Dhruv Paleja as a job sample. Not affiliated with Reacher. Customer results and screenshots are from reacherapp.com, read {READ_ON}.</footer>
    </>
  );
}
