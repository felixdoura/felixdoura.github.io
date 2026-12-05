import React, { useEffect, useRef } from "react";
import { useLang } from "../i18n";
import s from "./SpaceGame.module.css";

// "Bug Hunter": a tiny shooter in the spirit of Felix Starship.
// Everything runs on one canvas; game state lives in a ref so React
// never re-renders mid-game.

const W = 360;
const H = 540;
const NEON = "#00ffb4";
const BUG = "#ff4d8d";
const BEST_KEY = "bugHunterBest";

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(v) {
  try {
    localStorage.setItem(BEST_KEY, String(v));
  } catch {}
}

function newGame(best) {
  return {
    mode: "ready", // ready | playing | over
    x: W / 2,
    targetX: null,
    bullets: [],
    bugs: [],
    sparks: [],
    stars: Array.from({ length: 60 }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 20 + Math.random() * 60 })),
    score: 0,
    lives: 3,
    best,
    fireT: 0,
    spawnT: 0,
    time: 0,
    hurtT: 0,
  };
}

function drawShip(ctx, x, y, blink) {
  if (blink) return;
  ctx.fillStyle = NEON;
  ctx.beginPath();
  ctx.moveTo(x, y - 14);
  ctx.lineTo(x + 12, y + 10);
  ctx.lineTo(x, y + 4);
  ctx.lineTo(x - 12, y + 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(0,255,180,0.35)";
  ctx.fillRect(x - 3, y + 10, 6, 4 + Math.random() * 5);
}

// A little pixel bug: body, head and six legs that wiggle.
function drawBug(ctx, b, t) {
  const p = 3;
  const wig = Math.sin(t * 12 + b.seed) > 0 ? 1 : 0;
  ctx.fillStyle = BUG;
  const px = (dx, dy) => ctx.fillRect(Math.round(b.x + dx * p), Math.round(b.y + dy * p), p, p);
  for (let dx = -2; dx <= 1; dx++) for (let dy = -1; dy <= 2; dy++) px(dx, dy);
  px(-1, -2);
  px(0, -2);
  px(-2, -3);
  px(1, -3);
  for (const dy of [-1, 0.5, 2]) {
    px(-3 - wig, dy);
    px(2 + wig, dy);
  }
}

export default function SpaceGame({ onClose }) {
  const { t } = useLang();
  const canvasRef = useRef(null);
  const game = useRef(newGame(readBest()));
  const keys = useRef({});
  const text = useRef(t.game);
  text.current = t.game;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const start = () => {
      const g = game.current;
      if (g.mode !== "playing") {
        game.current = { ...newGame(g.best), mode: "playing", x: g.x };
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        start();
      }
      if (["ArrowLeft", "ArrowRight", "a", "d", "A", "D"].includes(e.key)) {
        e.preventDefault();
        keys.current[e.key.toLowerCase()] = true;
        game.current.targetX = null;
      }
    };
    const onKeyUp = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    const toCanvasX = (clientX) => {
      const r = canvas.getBoundingClientRect();
      return ((clientX - r.left) / r.width) * W;
    };
    const onPointerDown = (e) => {
      start();
      game.current.targetX = toCanvasX(e.clientX);
    };
    const onPointerMove = (e) => {
      if (e.pointerType === "mouse" || e.buttons || e.pressure > 0) {
        game.current.targetX = toCanvasX(e.clientX);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);

    let raf;
    let last = performance.now();

    const update = (dt) => {
      const g = game.current;
      g.time += dt;
      for (const st of g.stars) {
        st.y += st.v * dt;
        if (st.y > H) {
          st.y = 0;
          st.x = Math.random() * W;
        }
      }
      for (const sp of g.sparks) {
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.life -= dt;
      }
      g.sparks = g.sparks.filter((sp) => sp.life > 0);
      if (g.mode !== "playing") return;

      // Movement
      const speed = 260;
      const k = keys.current;
      if (k.arrowleft || k.a) g.x -= speed * dt;
      if (k.arrowright || k.d) g.x += speed * dt;
      if (g.targetX != null) g.x += (g.targetX - g.x) * Math.min(1, dt * 12);
      g.x = Math.max(14, Math.min(W - 14, g.x));

      // Auto fire
      g.fireT -= dt;
      if (g.fireT <= 0) {
        g.bullets.push({ x: g.x, y: H - 60 });
        g.fireT = 0.22;
      }
      for (const b of g.bullets) b.y -= 480 * dt;
      g.bullets = g.bullets.filter((b) => b.y > -10);

      // Spawn bugs faster as the score grows
      const level = 1 + g.score / 15;
      g.spawnT -= dt;
      if (g.spawnT <= 0) {
        g.bugs.push({
          x: 20 + Math.random() * (W - 40),
          y: -12,
          vy: 45 + Math.random() * 30 + level * 12,
          zig: Math.random() < Math.min(0.6, 0.1 * level) ? 40 + Math.random() * 40 : 0,
          seed: Math.random() * 10,
          x0: 0,
        });
        g.bugs[g.bugs.length - 1].x0 = g.bugs[g.bugs.length - 1].x;
        g.spawnT = Math.max(0.32, 1.1 - level * 0.08);
      }
      for (const b of g.bugs) {
        b.y += b.vy * dt;
        if (b.zig) b.x = Math.max(12, Math.min(W - 12, b.x0 + Math.sin(g.time * 2.5 + b.seed) * b.zig));
      }

      // Bullet hits
      for (const b of g.bugs) {
        for (const bl of g.bullets) {
          if (!b.dead && !bl.dead && Math.abs(b.x - bl.x) < 12 && Math.abs(b.y - bl.y) < 12) {
            b.dead = bl.dead = true;
            g.score += 1;
            for (let i = 0; i < 10; i++) {
              const a = Math.random() * Math.PI * 2;
              const v = 40 + Math.random() * 120;
              g.sparks.push({ x: b.x, y: b.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.4, color: i % 2 ? BUG : NEON });
            }
          }
        }
      }

      // Bugs that reach production (or the ship)
      g.hurtT = Math.max(0, g.hurtT - dt);
      for (const b of g.bugs) {
        const hitsShip = Math.abs(b.x - g.x) < 16 && Math.abs(b.y - (H - 50)) < 16;
        if (!b.dead && (b.y > H + 10 || hitsShip)) {
          b.dead = true;
          if (g.hurtT === 0) {
            g.lives -= 1;
            g.hurtT = 1;
          }
        }
      }
      g.bugs = g.bugs.filter((b) => !b.dead);
      g.bullets = g.bullets.filter((b) => !b.dead);

      if (g.lives <= 0) {
        g.mode = "over";
        if (g.score > g.best) {
          g.best = g.score;
          saveBest(g.score);
        }
      }
    };

    const centerText = (str, y, size, color, font = "JetBrains Mono, monospace") => {
      ctx.font = `${size}px ${font}`;
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.fillText(str, W / 2, y);
    };

    const wrap = (str, y, size, color) => {
      ctx.font = `${size}px JetBrains Mono, monospace`;
      const words = str.split(" ");
      let line = "";
      const lines = [];
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > W - 40) {
          lines.push(line);
          line = w;
        } else line = test;
      }
      lines.push(line);
      lines.forEach((l, i) => centerText(l, y + i * (size + 6), size, color));
      return y + lines.length * (size + 6);
    };

    const draw = () => {
      const g = game.current;
      const tx = text.current;
      ctx.fillStyle = "#080b14";
      ctx.fillRect(0, 0, W, H);
      for (const st of g.stars) {
        ctx.fillStyle = `rgba(226,232,240,${0.15 + st.v / 200})`;
        ctx.fillRect(st.x, st.y, 1.5, 1.5);
      }
      for (const b of g.bugs) drawBug(ctx, b, g.time);
      ctx.fillStyle = NEON;
      for (const b of g.bullets) ctx.fillRect(b.x - 1.5, b.y - 6, 3, 10);
      for (const sp of g.sparks) {
        ctx.globalAlpha = Math.max(0, sp.life / 0.4);
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x, sp.y, 3, 3);
      }
      ctx.globalAlpha = 1;
      if (g.mode !== "over") drawShip(ctx, g.x, H - 50, g.hurtT > 0 && Math.floor(g.hurtT * 10) % 2 === 0);

      // HUD
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.textAlign = "left";
      ctx.fillStyle = NEON;
      ctx.fillText(`${tx.score}: ${g.score}`, 12, 22);
      ctx.textAlign = "right";
      ctx.fillText(`${tx.lives}: ${"♥".repeat(Math.max(0, g.lives))}`, W - 12, 22);
      ctx.fillStyle = "rgba(226,232,240,0.4)";
      ctx.fillText(`${tx.best}: ${g.best}`, W - 12, 38);

      if (g.mode === "ready") {
        ctx.fillStyle = "rgba(8,11,20,0.7)";
        ctx.fillRect(0, 0, W, H);
        centerText(tx.title, 190, 30, NEON, "Space Grotesk, sans-serif");
        let y = wrap(tx.intro, 232, 12, "rgba(226,232,240,0.8)");
        y = wrap(tx.controls, y + 14, 10, "rgba(226,232,240,0.45)");
        centerText(tx.start, y + 34, 12, Math.floor(g.time * 2) % 2 === 0 ? NEON : "rgba(0,255,180,0.45)");
      }
      if (g.mode === "over") {
        ctx.fillStyle = "rgba(8,11,20,0.75)";
        ctx.fillRect(0, 0, W, H);
        centerText("GAME OVER", 200, 30, BUG, "Space Grotesk, sans-serif");
        let y = wrap(tx.over, 240, 12, "rgba(226,232,240,0.8)");
        centerText(`${tx.score}: ${g.score}  |  ${tx.best}: ${g.best}`, y + 20, 13, NEON);
        centerText(tx.restart, y + 56, 11, "rgba(226,232,240,0.6)");
      }
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      update(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className={s.overlay} role="dialog" aria-modal="true" aria-label={t.game.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={s.frame}>
        <div className={s.bar}>
          <span className={s.barTitle}>~/felixdoura/bug-hunter</span>
          <button className={s.close} onClick={onClose} aria-label={t.game.close} title={t.game.close}>
            ✕
          </button>
        </div>
        <canvas ref={canvasRef} className={s.canvas} />
      </div>
    </div>
  );
}
