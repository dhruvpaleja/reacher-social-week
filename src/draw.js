import { BEAT, duration } from "../kit/posts.js";

const F = `"Inter Display", "Segoe UI", sans-serif`;
const M = `"JBMono", ui-monospace, monospace`;
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
export const BLUE = "#2f5fd0", NAVY = "#0b1b3f", ORANGE = "#f36523";

export async function fontsReady() {
  if (!document.fonts) return;
  await Promise.all([document.fonts.load(`700 40px "Inter Display"`), document.fonts.load(`500 40px "Inter Display"`), document.fonts.load(`400 40px "JBMono"`)]).catch(() => {});
}

function bg(ctx, W, H, t = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#cfe3ff"); g.addColorStop(0.55, "#eaf2ff"); g.addColorStop(1, "#ffffff");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // drifting soft orbs, like the creator network on reacherapp.com
  for (let i = 0; i < 5; i++) {
    const x = W * (0.15 + 0.18 * i) + Math.sin(t * 0.7 + i) * W * 0.03, y = H * (0.76 + 0.05 * Math.cos(t * 0.5 + i * 1.7));
    const r = W * (0.05 + 0.012 * (i % 3));
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? "rgba(47,95,208,.14)" : "rgba(164,200,255,.5)"; ctx.fill();
  }
  ctx.strokeStyle = "rgba(47,95,208,.18)"; ctx.lineWidth = W * 0.002;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) { const x = W * (0.15 + 0.18 * i) + Math.sin(t * 0.7 + i) * W * 0.03, y = H * (0.76 + 0.05 * Math.cos(t * 0.5 + i * 1.7)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
}

function mark(ctx, x, y, s) {
  ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(x, y, s, s, s * 0.26); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = `700 ${s * 0.62}px ${F}`; ctx.textBaseline = "middle"; ctx.textAlign = "center"; ctx.fillText("R", x + s / 2, y + s * 0.54); ctx.textAlign = "left";
  ctx.fillStyle = NAVY; ctx.font = `600 ${s * 0.7}px ${F}`; ctx.fillText("Reacher", x + s * 1.3, y + s * 0.54);
}

function line(ctx, text, x, y, size, p, color, weight = 700, u = 1) {
  if (!text || p <= 0) return;
  ctx.save();
  ctx.globalAlpha = p; ctx.filter = `blur(${(1 - p) * 12 * u}px)`;
  ctx.font = `${weight} ${size}px ${F}`; ctx.letterSpacing = `${-size * 0.045}px`; ctx.fillStyle = color; ctx.textBaseline = "alphabetic";
  ctx.fillText(text, x, y + (1 - p) * 26 * u);
  ctx.restore();
}

function fit(ctx, text, max, size, weight = 700) {
  ctx.font = `${weight} ${size}px ${F}`; ctx.letterSpacing = `${-size * 0.045}px`;
  let s = size; while (ctx.measureText(text).width > max && s > 20) { s -= 4; ctx.font = `${weight} ${s}px ${F}`; ctx.letterSpacing = `${-s * 0.045}px`; }
  ctx.letterSpacing = "0px"; return s;
}

export function drawShort(ctx, W, H, post, t) {
  const u = W / 1080, pad = 88 * u;
  bg(ctx, W, H, t);
  mark(ctx, pad, pad, 56 * u);
  ctx.font = `400 ${24 * u}px ${M}`; ctx.fillStyle = "rgba(11,27,63,.55)"; ctx.textBaseline = "alphabetic";
  ctx.fillText(`${post.kind.toUpperCase()} · ${post.brand.toUpperCase()}`, pad, pad + 140 * u);
  const i = Math.min(post.beats.length - 1, Math.floor(t / BEAT)), local = t - i * BEAT;
  const [a, b] = post.beats[i];
  const big = i === 1 || i === 2;
  const y0 = H * 0.36;
  if (big) {
    const s = fit(ctx, a, W - pad * 2, 330 * u);
    line(ctx, a, pad, y0 + s * 0.4, s, ease(local / 0.45), BLUE, 700, u);
    line(ctx, b, pad, y0 + s * 0.4 + 96 * u, fit(ctx, b, W - pad * 2, 70 * u, 600), ease((local - 0.2) / 0.45), NAVY, 600, u);
  } else {
    const s = Math.min(fit(ctx, a, W - pad * 2, 104 * u), b ? fit(ctx, b, W - pad * 2, 104 * u) : 999);
    line(ctx, a, pad, y0, s, ease(local / 0.45), NAVY, 700, u);
    line(ctx, b, pad, y0 + s * 1.02, s, ease((local - 0.25) / 0.45), i === post.beats.length - 1 ? BLUE : NAVY, 700, u);
  }
  if (i === post.beats.length - 1 && local > 0.5) {
    ctx.save(); ctx.globalAlpha = ease((local - 0.5) / 0.4);
    ctx.font = `600 ${32 * u}px ${F}`; const label = "reacherapp.com", w = ctx.measureText(label).width + 70 * u;
    ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(pad, H * 0.56, w, 84 * u, 16 * u); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.textBaseline = "middle"; ctx.fillText(label, pad + 35 * u, H * 0.56 + 43 * u); ctx.restore();
  }
  ctx.font = `400 ${22 * u}px ${M}`; ctx.fillStyle = "rgba(11,27,63,.45)"; ctx.textBaseline = "alphabetic";
  ctx.fillText("Result as published on reacherapp.com", pad, H - pad - 40 * u);
  ctx.fillText("Concept post by Dhruv Paleja", pad, H - pad);
  const prog = Math.min(1, t / duration(post));
  ctx.fillStyle = "rgba(47,95,208,.18)"; ctx.fillRect(pad, pad - 40 * u, W - pad * 2, 6 * u);
  ctx.fillStyle = BLUE; ctx.fillRect(pad, pad - 40 * u, (W - pad * 2) * prog, 6 * u);
}

// The cover frame: the result itself, for the grid / thumbnail.
export function drawCover(ctx, W, H, post) {
  const u = W / 1080, pad = 88 * u;
  bg(ctx, W, H, 1);
  mark(ctx, pad, pad, 56 * u);
  ctx.font = `400 ${26 * u}px ${M}`; ctx.fillStyle = "rgba(11,27,63,.55)"; ctx.textBaseline = "alphabetic";
  ctx.fillText(post.brand.toUpperCase(), pad, H * 0.3);
  const s = fit(ctx, post.big, W - pad * 2, 380 * u);
  ctx.font = `700 ${s}px ${F}`; ctx.letterSpacing = `${-s * 0.045}px`; ctx.fillStyle = BLUE; ctx.fillText(post.big, pad, H * 0.3 + s * 0.95);
  ctx.letterSpacing = "0px";
  const s2 = fit(ctx, post.unit, W - pad * 2, 76 * u, 600);
  ctx.font = `600 ${s2}px ${F}`; ctx.letterSpacing = `${-s2 * 0.04}px`; ctx.fillStyle = NAVY; ctx.fillText(post.unit, pad, H * 0.3 + s * 0.95 + 110 * u);
  ctx.letterSpacing = "0px";
  ctx.font = `400 ${22 * u}px ${M}`; ctx.fillStyle = "rgba(11,27,63,.45)";
  ctx.fillText("Concept post by Dhruv Paleja", pad, H - pad);
}
