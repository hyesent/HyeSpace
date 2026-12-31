import { useEffect, useRef, useState } from "react";

const STORE_APPS = [
  { name: "Hyescriptures", icon: "/assets/icons/hyescriptures.png", x: -148, y: -54, mx: -105, my: -44 },
  { name: "Zephye", icon: "/assets/icons/zephye.png", x: -74, y: -68, mx: -52, my: -56 },
  { name: "Hyelearner", icon: "/assets/icons/hyelearner.png", x: 0, y: -76, mx: 0, my: -62 },
  { name: "Discypln", icon: "/assets/icons/discypln.png", x: 74, y: -68, mx: 52, my: -56 },
  { name: "Hyezen", icon: "/assets/icons/hyezen.svg", x: 148, y: -54, mx: 105, my: -44 },
  { name: "HyecodeEditor", icon: "/assets/icons/hyecode.png", x: -148, y: 48, mx: -105, my: 40 },
  { name: "Hye Terminal", icon: "/assets/icons/hyeterminal.png", x: -74, y: 60, mx: -52, my: 50 },
  { name: "Hye Debugger", icon: "/assets/icons/hyedebugger.svg", x: 0, y: 66, mx: 0, my: 56 },
  { name: "Hye Arcade", icon: "/assets/icons/hyeArcade.svg", x: 74, y: 60, mx: 52, my: 50 },
  { name: "DevsLibrary", icon: "/assets/icons/devsLibrary.svg", x: 148, y: 48, mx: 105, my: 40 },
];

// Subtle SVG constellation edges linking the ecosystem icons in the gathering scene
const CONSTELLATION_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [5, 6], [6, 7], [7, 8], [8, 9],
  [0, 5], [1, 6], [2, 7], [3, 8], [4, 9],
  [1, 7], [3, 7], [2, 6], [2, 8],
];

// Slow, heavily blurred foreground bokeh embers for cinematic depth
const FOREGROUND_EMBERS = [
  { left: "12%", size: "6px", delay: "0s", dur: "14s", opacity: 0.28 },
  { left: "26%", size: "9px", delay: "-4s", dur: "18s", opacity: 0.18 },
  { left: "41%", size: "5px", delay: "-9s", dur: "13s", opacity: 0.24 },
  { left: "58%", size: "8px", delay: "-2s", dur: "17s", opacity: 0.2 },
  { left: "73%", size: "6px", delay: "-7s", dur: "15s", opacity: 0.26 },
  { left: "86%", size: "10px", delay: "-11s", dur: "20s", opacity: 0.16 },
  { left: "34%", size: "4px", delay: "-6s", dur: "12s", opacity: 0.3 },
];

/**
 * Atmospheric midnight fireworks canvas — slightly livelier cadence & glow.
 */
function FireworksSky({ duration }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let context;
    try {
      context = canvas.getContext("2d", { alpha: true });
    } catch {
      return undefined;
    }
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let nextLaunch = 0.7;
    let disposed = false;
    let rockets = [];
    let sparks = [];
    let flashes = [];
    let stars = [];

    const random = (min, max) => min + Math.random() * (max - min);
    const choose = (items) => items[Math.floor(Math.random() * items.length)];
    const palettes = [
      ["#fff4d6", "#f0c988", "#c9964e"],
      ["#f7f1e6", "#e2caa1", "#b89c70"],
      ["#e8f3ff", "#a9ccf2", "#6e9bd1"],
      ["#f4f0ff", "#c5b9f0", "#8e82c4"],
      ["#fff0f4", "#f0b4c4", "#cf7b96"],
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      stars = Array.from({ length: Math.max(48, Math.round((width * height) / 12000)) }, () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(0.35, 1.0),
        phase: random(0, Math.PI * 2),
        speed: random(0.3, 0.9),
      }));
    };

    const launch = () => {
      const startX = random(width * 0.1, width * 0.9);
      const targetX = Math.max(width * 0.08, Math.min(width * 0.92, startX + random(-width * 0.14, width * 0.14)));
      const targetY = random(height * 0.13, height * 0.46);
      const flight = random(0.95, 1.42);
      const palette = choose(palettes);
      rockets.push({
        x: startX,
        y: height + 10,
        startX,
        targetX,
        targetY,
        vx: (targetX - startX) / flight,
        vy: -(height + 10 - targetY) / flight,
        age: 0,
        flight,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    const burst = (rocket) => {
      const shellType = choose(["willow", "peony", "ring", "chrysanthemum"]);
      const palette = rocket.palette;
      const count = Math.round(random(58, 86));
      const offset = random(0, Math.PI * 2);
      const baseSpeed = random(76, 138);
      const shellLife = shellType === "willow" ? random(2.15, 2.75) : random(1.55, 2.15);

      flashes.push({ x: rocket.x, y: rocket.y, age: 0, life: 0.24, color: palette[0] });

      for (let i = 0; i < count; i += 1) {
        const angle = offset + (Math.PI * 2 * i) / count + random(-0.038, 0.038);
        let speed = baseSpeed * random(0.62, 1.18);
        if (shellType === "ring") speed = baseSpeed * random(0.94, 1.06);
        if (shellType === "willow") speed *= 0.7;
        const color = palette[Math.floor(random(0, palette.length))];
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: shellType === "willow" ? random(56, 84) : random(34, 54),
          drag: 0.985,
          age: 0,
          life: shellLife * random(0.78, 1.15),
          color,
          radius: random(0.75, 1.5),
          trail: [],
          glitter: Math.random() > 0.68,
          twinkle: random(6, 14),
        });
      }
    };

    const drawStars = (time, alpha) => {
      context.save();
      for (const star of stars) {
        const opacity = (0.11 + (Math.sin(time * star.speed + star.phase) + 1) * 0.11) * alpha;
        context.globalAlpha = opacity;
        context.fillStyle = "#e6e0d4";
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    };

    const drawRocket = (rocket, alpha) => {
      if (rocket.trail.length < 2) return;
      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = 0.48 * alpha;
      context.strokeStyle = rocket.color;
      context.lineWidth = 1.15;
      context.lineCap = "round";
      context.beginPath();
      rocket.trail.forEach((point, index) => {
        if (index === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.stroke();
      context.restore();
    };

    const drawSpark = (spark, alpha) => {
      const lifeRatio = Math.max(0, 1 - spark.age / spark.life);
      const pulse = spark.glitter ? 0.62 + Math.abs(Math.sin(spark.age * spark.twinkle)) * 0.38 : 1;
      const opacity = lifeRatio * pulse * alpha * 0.78;
      if (opacity <= 0.015) return;

      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = opacity;
      context.strokeStyle = spark.color;
      context.lineWidth = Math.max(0.5, spark.radius * 0.8);
      context.lineCap = "round";
      if (spark.trail.length > 1) {
        context.beginPath();
        spark.trail.forEach((point, index) => {
          if (index === 0) context.moveTo(point.x, point.y);
          else context.lineTo(point.x, point.y);
        });
        context.stroke();
      }
      context.fillStyle = spark.color;
      context.beginPath();
      context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawFlash = (flash, alpha) => {
      const progress = flash.age / flash.life;
      const radius = 3 + progress * 28;
      const gradient = context.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, radius);
      gradient.addColorStop(0, `rgba(255,248,230,${(1 - progress) * 0.36 * alpha})`);
      gradient.addColorStop(1, `${flash.color}00`);
      context.save();
      context.globalCompositeOperation = "lighter";
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(flash.x, flash.y, radius, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const render = (timestamp) => {
      if (disposed) return;
      if (!lastFrame) lastFrame = timestamp;
      const delta = Math.min(0.034, (timestamp - lastFrame) / 1000);
      lastFrame = timestamp;
      elapsed += delta;

      const progress = Math.min(1, elapsed / (duration / 1000));
      let intensity = 0.28;
      if (progress > 0.25 && progress < 0.46) intensity = 0.8;
      else if (progress >= 0.46 && progress < 0.76) intensity = 0.24;
      else if (progress >= 0.76) intensity = 0.58;

      context.save();
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0,0,0,0.17)";
      context.fillRect(0, 0, width, height);
      context.restore();

      drawStars(elapsed, 0.75);

      if (elapsed >= nextLaunch) {
        launch();
        const interval = progress > 0.25 && progress < 0.46
          ? random(0.7, 1.15)
          : random(1.45, 2.3);
        nextLaunch = elapsed + interval;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.age += delta;
        rocket.x += rocket.vx * delta;
        rocket.y += rocket.vy * delta;
        rocket.vy += 20 * delta;
        rocket.trail.push({ x: rocket.x, y: rocket.y });
        if (rocket.trail.length > 9) rocket.trail.shift();
        drawRocket(rocket, intensity);
        if (rocket.y <= rocket.targetY || rocket.age >= rocket.flight) {
          burst(rocket);
          rockets.splice(i, 1);
        }
      }

      for (let i = flashes.length - 1; i >= 0; i -= 1) {
        const flash = flashes[i];
        flash.age += delta;
        drawFlash(flash, intensity);
        if (flash.age >= flash.life) flashes.splice(i, 1);
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.age += delta;
        spark.x += spark.vx * delta;
        spark.y += spark.vy * delta;
        spark.vy += spark.gravity * delta;
        const friction = Math.pow(spark.drag, delta * 60);
        spark.vx *= friction;
        spark.vy *= friction;
        spark.trail.push({ x: spark.x, y: spark.y });
        if (spark.trail.length > 5) spark.trail.shift();
        drawSpark(spark, intensity);
        if (spark.age >= spark.life || spark.y > height + 35) sparks.splice(i, 1);
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
      frame = window.requestAnimationFrame(render);
    };

    resize();
    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }
    frame = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      rockets = [];
      sparks = [];
      flashes = [];
    };
  }, [duration]);

  return <canvas ref={canvasRef} className="ny26-fireworks" aria-hidden="true" />;
}

const NewYearIntro = ({
  onComplete,
  duration = 50000,
  secretNote = "You found it, Kendra. Didn’t need a whole spotlight—just wanted to say I’m really glad I’m stepping into 2027 with you.",
}) => {
  const [leaving, setLeaving] = useState(false);
  const [activeNote, setActiveNote] = useState(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const skipTimerRef = useRef(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    completedRef.current = false;
    const leaveTimer = window.setTimeout(() => setLeaving(true), Math.max(0, duration - 900));
    const completeTimer = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current?.();
    }, duration);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(completeTimer);
      window.clearTimeout(skipTimerRef.current);
    };
  }, [duration]);

  const toggleSecret = (key, e) => {
    e.stopPropagation();
    setActiveNote((prev) => (prev === key ? null : key));
  };

  const skipIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setLeaving(true);
    window.clearTimeout(skipTimerRef.current);
    skipTimerRef.current = window.setTimeout(() => onCompleteRef.current?.(), 720);
  };

  return (
    <section
      className={`ny26-intro${leaving ? " ny26-intro--leaving" : ""}`}
      style={{ "--ny26-duration": `${duration}ms`, "--ny26-time-scale": duration / 50000 }}
      aria-label="HyeSpace New Year 2027 celebration"
    >
      <style>{`
        /* Invisible secret trigger buttons across corners & edges */
        .ny26-secret-trigger {
          position:fixed; z-index:20;
          width:64px; height:64px; padding:0; margin:0;
          border:0; background:transparent; color:transparent;
          cursor:pointer; pointer-events:auto;
          -webkit-tap-highlight-color:transparent;
          touch-action:manipulation;
        }
        .ny26-secret-trigger:focus {
          outline:none;
        }
        .ny26-secret-trigger--kendra {
          left:0; bottom:0;
        }
        .ny26-secret-trigger--sylvia {
          left:50%; bottom:0; transform:translateX(-50%);
        }
        .ny26-secret-trigger--mum {
          left:auto; right:20px; bottom:54px;
        }
        .ny26-secret-trigger--temmy {
          left:0; top:0;
        }
        .ny26-secret-trigger--adunni {
          left:50%; top:0; transform:translateX(-50%);
        }
        .ny26-secret-trigger--betsy {
          right:0; top:0;
        }

        /* Secret note overlay — elevated midnight keepsake card with a touch of warmth & love */
        .ny26-secret-layer {
          position:fixed; inset:0; z-index:25;
          display:flex; align-items:center; justify-content:center;
          padding:24px; pointer-events:none;
          background:
            radial-gradient(circle at 50% 48%, rgba(235,168,188,.12) 0%, rgba(230,192,130,.08) 28%, rgba(4,4,8,.52) 60%, rgba(2,2,5,.78) 100%);
          opacity:0;
          transition:opacity .55s cubic-bezier(.2,.72,.2,1);
        }
        .ny26-secret-layer--visible {
          opacity:1; pointer-events:auto;
        }
        .ny26-secret-aura {
          position:absolute; width:min(480px, 92vw); height:280px;
          border-radius:50%; pointer-events:none;
          background:radial-gradient(ellipse at center, rgba(240,180,196,.22) 0%, rgba(244,214,165,.14) 42%, transparent 72%);
          filter:blur(42px);
          opacity:.7;
          animation:ny26-aura-breathe 5.5s ease-in-out infinite;
        }
        .ny26-secret-card {
          position:relative; z-index:1; max-width:min(440px, 90vw); padding:36px 34px 30px;
          border-radius:22px;
          border:1px solid rgba(244,214,165,.3);
          background:linear-gradient(
            158deg,
            rgba(30,22,25,.86) 0%,
            rgba(18,15,17,.88) 48%,
            rgba(10,10,14,.92) 100%
          );
          box-shadow:
            0 24px 70px rgba(0,0,0,.76),
            0 0 65px rgba(240,180,196,.12),
            0 0 40px rgba(230,192,130,.1),
            inset 0 1px 0 rgba(255,240,236,.18);
          backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px);
          text-align:center;
          transform:translateY(18px) scale(.95);
          transition:transform .6s cubic-bezier(.2,.8,.2,1);
        }
        .ny26-secret-layer--visible .ny26-secret-card {
          transform:translateY(0) scale(1);
        }
        .ny26-secret-card::before {
          content:""; position:absolute; inset:-1px; border-radius:22px; padding:1px;
          background:linear-gradient(
            135deg,
            rgba(255,220,228,.5),
            rgba(244,214,165,.28) 38%,
            rgba(255,255,255,.04) 65%,
            rgba(240,180,196,.34) 100%
          );
          -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite:xor;
          mask-composite:exclude;
          pointer-events:none;
        }
        .ny26-secret-tag {
          font-size:9px; letter-spacing:.42em; text-transform:uppercase;
          color:rgba(246,210,204,.84);
        }
        .ny26-secret-divider {
          display:flex; align-items:center; justify-content:center;
          gap:12px; margin:16px auto 20px; width:132px;
          color:rgba(244,186,200,.82); font-size:11px;
        }
        .ny26-secret-divider::before,
        .ny26-secret-divider::after {
          content:""; flex:1; height:1px;
          background:linear-gradient(90deg, transparent, rgba(244,214,165,.48), transparent);
        }
        .ny26-secret-heart {
          display:inline-block;
          animation:ny26-heart-pulse 2.4s ease-in-out infinite;
          filter:drop-shadow(0 0 8px rgba(244,180,196,.45));
        }
        .ny26-secret-msg {
          margin:0;
          font-family:Georgia, "Times New Roman", serif;
          font-style:italic;
          font-size:clamp(16px, 2.2vw, 19px);
          line-height:1.68; letter-spacing:.01em;
          color:#fdf8f5;
          text-shadow:0 2px 18px rgba(244,200,210,.15);
        }
        .ny26-secret-signoff {
          margin:20px 0 0; font-size:9.5px; letter-spacing:.3em;
          text-transform:uppercase; color:rgba(244,224,214,.54);
        }
        .ny26-secret-close {
          margin-top:22px; padding:7px 22px; border-radius:999px;
          border:1px solid rgba(244,214,165,.24);
          background:rgba(255,255,255,.04);
          color:rgba(248,244,235,.76); font:inherit;
          font-size:9.5px; letter-spacing:.24em; text-transform:uppercase;
          cursor:pointer;
          transition:color .25s, border-color .25s, background .25s;
        }
        .ny26-secret-close:hover {
          color:#fff; border-color:rgba(244,190,204,.55);
          background:rgba(244,190,204,.12);
        }
        @keyframes ny26-aura-breathe {
          0%,100% { transform:scale(.96); opacity:.58; }
          50% { transform:scale(1.06); opacity:.86; }
        }
        @keyframes ny26-heart-pulse {
          0%,100% { transform:scale(1); opacity:.8; }
          50% { transform:scale(1.18); opacity:1; }
        }

        .ny26-intro {
          position:fixed; inset:0; z-index:100000; overflow:hidden; isolation:isolate;
          color:#f8f4eb; background:#030305; font-family:inherit;
          opacity:1; transform:scale(1);
          touch-action:manipulation;
          transition:opacity .85s cubic-bezier(.2,.72,.2,1),transform .85s cubic-bezier(.2,.72,.2,1);
        }
        .ny26-intro, .ny26-intro * { box-sizing:border-box; }
        .ny26-intro--leaving { opacity:0; transform:scale(1.015); pointer-events:none; }
        .ny26-fireworks { position:absolute; inset:0; width:100%; height:100%; z-index:0; pointer-events:none; opacity:.88; }
        .ny26-vignette {
          position:absolute; inset:0; z-index:1; pointer-events:none;
          background:radial-gradient(ellipse at 50% 48%, transparent 28%, rgba(2,2,4,.58) 100%);
        }
        .ny26-horizon-glow {
          position:absolute; left:50%; bottom:-18%; width:min(1150px, 145vw); height:50vh;
          transform:translateX(-50%); z-index:0; pointer-events:none;
          background:radial-gradient(ellipse at 50% 50%, rgba(226,184,122,.14) 0%, rgba(92,140,196,.06) 45%, transparent 72%);
          filter:blur(42px);
          animation:ny26-horizon var(--ny26-duration) ease-in-out both;
        }

        /* Foreground drifting bokeh embers */
        .ny26-embers {
          position:absolute; inset:0; z-index:3; pointer-events:none; overflow:hidden;
        }
        .ny26-ember {
          position:absolute; bottom:-24px; border-radius:50%;
          background:radial-gradient(circle, rgba(255,232,190,.9) 0%, rgba(226,184,122,.25) 60%, transparent 100%);
          filter:blur(2.5px);
          animation:ny26-ember-drift linear infinite;
        }

        .ny26-scene {
          position:absolute; z-index:2; inset:0; display:flex; flex-direction:column;
          align-items:center; justify-content:center; text-align:center;
          padding:clamp(22px,5vw,54px); pointer-events:none; opacity:0;
        }
        .ny26-kicker {
          color:rgba(244,230,204,.6); font-size:clamp(9px,1.25vw,11px);
          letter-spacing:.36em; line-height:1.6; text-transform:uppercase;
        }
        .ny26-year {
          margin:14px 0 0; color:#f4ead8; font-size:clamp(5.2rem,20vw,13rem);
          font-weight:200; letter-spacing:.08em; line-height:.9; padding-left:.08em;
          text-shadow:0 0 36px rgba(255,220,166,.16);
        }
        .ny26-caption {
          margin:20px 0 0; color:rgba(244,239,229,.7); font-size:clamp(10px,1.4vw,12px);
          letter-spacing:.38em; text-transform:uppercase;
        }

        /* 0% - 14% (~7s): 2026 closing */
        .ny26-opening { animation:ny26-opening var(--ny26-duration) linear both; }
        .ny26-opening .ny26-kicker { opacity:0; animation:ny26-opening-kicker var(--ny26-duration) ease both; }
        .ny26-opening .ny26-year { opacity:0; transform:translateY(10px); animation:ny26-old-year var(--ny26-duration) ease both; }

        /* 13% - 27% (~7s): 3 - 2 - 1 */
        .ny26-countdown { animation:ny26-countdown var(--ny26-duration) linear both; }
        .ny26-count-stack { position:relative; display:grid; place-items:center; width:1em; height:1.1em; font-size:clamp(5.5rem,19vw,12rem); }
        .ny26-count-number {
          position:absolute; color:#fff6e6; font-weight:200; line-height:1;
          text-shadow:0 0 28px rgba(255,219,168,.28);
          opacity:0; transform:scale(.88);
        }
        .ny26-count-number:nth-child(1) { animation:ny26-c3 var(--ny26-duration) ease both; }
        .ny26-count-number:nth-child(2) { animation:ny26-c2 var(--ny26-duration) ease both; }
        .ny26-count-number:nth-child(3) { animation:ny26-c1 var(--ny26-duration) ease both; }

        /* 26% - 44% (~9s): Rolling 2026 -> 2027 flip + shockwave ring */
        .ny26-arrival { animation:ny26-arrival var(--ny26-duration) linear both; }
        .ny26-shockwave {
          position:absolute; width:clamp(180px, 28vw, 320px); aspect-ratio:1 / 1;
          border-radius:50%;
          border:1px solid rgba(244,214,165,.42);
          box-shadow:0 0 28px rgba(244,214,165,.14), inset 0 0 18px rgba(244,214,165,.08);
          filter:blur(1.2px);
          opacity:0; transform:scale(.35);
          animation:ny26-shockwave var(--ny26-duration) cubic-bezier(.16,.72,.2,1) both;
        }
        .ny26-year-roll {
          position:relative; z-index:1;
          display:inline-flex; align-items:baseline; justify-content:center;
          margin:14px 0 0; color:#f4ead8; font-size:clamp(5.2rem,20vw,13rem);
          font-weight:200; letter-spacing:.08em; line-height:1; padding-left:.08em;
          text-shadow:0 0 36px rgba(255,220,166,.18);
        }
        .ny26-digit-window {
          position:relative; display:inline-block; height:1em; overflow:hidden;
          vertical-align:bottom; min-width:.62em; text-align:center;
        }
        .ny26-digit-track {
          display:flex; flex-direction:column; align-items:center;
          transform:translateY(0%);
          animation:ny26-digit-flip var(--ny26-duration) cubic-bezier(.22,.82,.2,1) both;
        }
        .ny26-digit-track span {
          display:block; height:1em; line-height:1;
        }
        .ny26-arrival-glint {
          position:relative; z-index:1;
          width:clamp(120px,26vw,260px); height:1px; margin:clamp(18px,3vh,26px) auto 0;
          background:linear-gradient(90deg,transparent,rgba(244,214,165,.88),transparent);
          transform:scaleX(0); animation:ny26-glint var(--ny26-duration) ease both;
        }
        .ny26-arrival .ny26-caption {
          position:relative; z-index:1;
          opacity:0; animation:ny26-arrival-caption var(--ny26-duration) ease both;
        }

        /* 43% - 77% (~17s): Hye ecosystem coming together (lightweight GPU transforms) */
        .ny26-gathering { animation:ny26-gathering var(--ny26-duration) linear both; }
        .ny26-cluster-stage {
          position:relative; width:min(420px, 84vw); height:clamp(190px, 28vh, 250px);
          display:grid; place-items:center;
        }
        .ny26-constellation-svg {
          position:absolute; inset:0; width:100%; height:100%;
          pointer-events:none; overflow:visible;
          opacity:0;
          animation:ny26-constellation-lines var(--ny26-duration) ease both;
        }
        .ny26-constellation-svg line {
          stroke:rgba(244,218,176,.22);
          stroke-width:1;
        }
        .ny26-gather-item {
          position:absolute;
          width:clamp(42px, 6.2vw, 56px); height:clamp(42px, 6.2vw, 56px);
          display:grid; place-items:center;
          --tx: 0px; --ty: 0px;
          opacity:0;
          will-change:transform, opacity;
          animation:ny26-gather var(--ny26-duration) cubic-bezier(.22,.75,.22,1) both;
        }
        .ny26-gather-item img {
          width:100%; height:100%; object-fit:contain; border-radius:14px;
          box-shadow:0 10px 22px rgba(0,0,0,.55);
        }
        .ny26-gather-item:nth-of-type(1){--tx:-148px;--ty:-54px;animation-delay:calc(0s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(2){--tx:-74px;--ty:-68px;animation-delay:calc(.12s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(3){--tx:0px;--ty:-76px;animation-delay:calc(.24s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(4){--tx:74px;--ty:-68px;animation-delay:calc(.36s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(5){--tx:148px;--ty:-54px;animation-delay:calc(.48s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(6){--tx:-148px;--ty:48px;animation-delay:calc(.6s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(7){--tx:-74px;--ty:60px;animation-delay:calc(.72s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(8){--tx:0px;--ty:66px;animation-delay:calc(.84s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(9){--tx:74px;--ty:60px;animation-delay:calc(.96s * var(--ny26-time-scale))}
        .ny26-gather-item:nth-of-type(10){--tx:148px;--ty:48px;animation-delay:calc(1.08s * var(--ny26-time-scale))}

        .ny26-gather-caption {
          margin-top:clamp(16px, 3vh, 26px);
          color:rgba(244,236,222,.66); font-size:clamp(10px,1.4vw,12px);
          letter-spacing:.34em; text-transform:uppercase;
          opacity:0; animation:ny26-gather-caption var(--ny26-duration) ease both;
        }

        /* 75% - 100% (~12.5s): Calm Finale with diagonal light sweep on wordmark */
        .ny26-finale { animation:ny26-finale var(--ny26-duration) linear both; }
        .ny26-finale-logo {
          width:clamp(56px,8.5vw,78px); height:clamp(56px,8.5vw,78px);
          object-fit:contain; border-radius:20px;
          filter:drop-shadow(0 0 40px rgba(226,192,140,.24));
          opacity:0; transform:scale(.84); animation:ny26-finale-logo var(--ny26-duration) cubic-bezier(.2,.7,.2,1) both;
        }
        .ny26-finale-name {
          position:relative; display:inline-block; overflow:hidden;
          margin:18px 0 0; font-size:clamp(2.2rem,7.2vw,4.5rem);
          font-weight:500; letter-spacing:-.04em;
          color:#f7f1e7;
          background:linear-gradient(
            115deg,
            #f7f1e7 0%,
            #f7f1e7 38%,
            #fff7e6 48%,
            #e8c996 52%,
            #f7f1e7 62%,
            #f7f1e7 100%
          );
          background-size:260% 100%;
          background-position:120% 0;
          -webkit-background-clip:text;
          background-clip:text;
          -webkit-text-fill-color:transparent;
          opacity:0; transform:translateY(10px);
          animation:
            ny26-finale-name var(--ny26-duration) ease both,
            ny26-wordmark-sheen var(--ny26-duration) ease-in-out both;
        }
        .ny26-finale-happy {
          margin:14px 0 0; color:#e6c89a; font-size:clamp(10px,1.6vw,13px);
          letter-spacing:.38em; text-transform:uppercase;
          opacity:0; animation:ny26-finale-happy var(--ny26-duration) ease both;
        }

        .ny26-skip {
          position:absolute; z-index:10; right:20px; bottom:18px; pointer-events:auto;
          padding:8px 13px; border:1px solid rgba(255,255,255,.16); border-radius:30px;
          color:rgba(255,255,255,.65); background:rgba(0,0,0,.32); font:inherit;
          font-size:10px; letter-spacing:.14em; text-transform:uppercase; cursor:pointer;
          backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
          transition:color .2s,border-color .2s,background .2s;
        }
        .ny26-skip:hover { color:#fff; border-color:rgba(255,255,255,.4); background:rgba(255,255,255,.08); }
        .ny26-progress { position:absolute; z-index:9; left:0; right:0; bottom:0; height:1.5px; background:rgba(255,255,255,.06); }
        .ny26-progress:after {
          content:""; display:block; width:100%; height:100%;
          background:linear-gradient(90deg, rgba(197,155,92,.6), rgba(255,240,210,.9), rgba(131,201,230,.7));
          transform:scaleX(0); transform-origin:left;
          animation:ny26-progress var(--ny26-duration) linear both;
        }

        @keyframes ny26-horizon { 0%,100%{opacity:.32} 32%,44%{opacity:1} 82%{opacity:.75} }
        @keyframes ny26-ember-drift {
          0% { transform:translateY(0) translateX(0) scale(.9); opacity:0; }
          15% { opacity:var(--ember-op, .24); }
          85% { opacity:var(--ember-op, .24); }
          100% { transform:translateY(-110vh) translateX(28px) scale(1.15); opacity:0; }
        }

        @keyframes ny26-opening { 0%,12.5%{opacity:1} 14.5%,100%{opacity:0} }
        @keyframes ny26-opening-kicker { 0%,1.5%{opacity:0} 4%,11.5%{opacity:1} 14%,100%{opacity:0} }
        @keyframes ny26-old-year { 0%,1.5%{opacity:0;transform:translateY(10px)} 5%,11.5%{opacity:1;transform:none} 14.2%,100%{opacity:0;transform:translateY(-12px);filter:blur(6px)} }

        @keyframes ny26-countdown { 0%,13%{opacity:0} 14.5%,26.5%{opacity:1} 28.5%,100%{opacity:0} }
        @keyframes ny26-c3 { 0%,14%{opacity:0;transform:scale(.88)} 15.5%,17.5%{opacity:1;transform:scale(1)} 18.8%,100%{opacity:0;transform:scale(1.06);filter:blur(4px)} }
        @keyframes ny26-c2 { 0%,18.8%{opacity:0;transform:scale(.88)} 20.3%,22.3%{opacity:1;transform:scale(1)} 23.6%,100%{opacity:0;transform:scale(1.06);filter:blur(4px)} }
        @keyframes ny26-c1 { 0%,23.6%{opacity:0;transform:scale(.88)} 25.1%,27.2%{opacity:1;transform:scale(1)} 28.5%,100%{opacity:0;transform:scale(1.08);filter:blur(6px)} }

        @keyframes ny26-arrival { 0%,26.5%{opacity:0} 28.5%,43.5%{opacity:1} 46%,100%{opacity:0} }
        @keyframes ny26-digit-flip {
          0%,30.5% { transform:translateY(0%); }
          35.5%,100% { transform:translateY(-50%); }
        }
        @keyframes ny26-shockwave {
          0%,33% { opacity:0; transform:scale(.35); }
          35.5% { opacity:.75; }
          44% { opacity:0; transform:scale(3.4); }
          100% { opacity:0; transform:scale(3.4); }
        }
        @keyframes ny26-glint { 0%,34%{transform:scaleX(0)} 39%,43%{transform:scaleX(1)} 45.8%,100%{transform:scaleX(.2);opacity:0} }
        @keyframes ny26-arrival-caption { 0%,35%{opacity:0;transform:translateY(6px)} 38.5%,43%{opacity:1;transform:none} 45.8%,100%{opacity:0} }

        /* Gather outward into constellation, show lines, hold, then pull into center */
        @keyframes ny26-gathering { 0%,44%{opacity:0} 46%,75.5%{opacity:1} 78.5%,100%{opacity:0} }
        @keyframes ny26-constellation-lines {
          0%,52% { opacity:0; }
          57%,68% { opacity:1; }
          74%,100% { opacity:0; }
        }
        @keyframes ny26-gather {
          0%,44.5% { opacity:0; transform:translate3d(0, 0, 0) scale(.6); }
          53% { opacity:1; transform:translate3d(var(--tx), var(--ty), 0) scale(1); }
          67% { opacity:1; transform:translate3d(calc(var(--tx) * .92), calc(var(--ty) * .92), 0) scale(1); }
          76.5%,100% { opacity:0; transform:translate3d(0, 0, 0) scale(.5); }
        }
        @keyframes ny26-gather-caption {
          0%,49% { opacity:0; letter-spacing:.45em; }
          55%,67% { opacity:1; letter-spacing:.34em; }
          73%,77.5% { opacity:.75; letter-spacing:.28em; }
          78.5%,100% { opacity:0; }
        }

        @keyframes ny26-finale { 0%,76.5%{opacity:0} 79.5%,100%{opacity:1} }
        @keyframes ny26-finale-logo { 0%,77.5%{opacity:0;transform:scale(.82);filter:blur(6px)} 86%,100%{opacity:1;transform:scale(1);filter:blur(0)} }
        @keyframes ny26-finale-name { 0%,80%{opacity:0;transform:translateY(10px)} 89%,100%{opacity:1;transform:none} }
        @keyframes ny26-wordmark-sheen {
          0%,84% { background-position:120% 0; }
          95%,100% { background-position:-120% 0; }
        }
        @keyframes ny26-finale-happy { 0%,83%{opacity:0} 92%,100%{opacity:1} }
        @keyframes ny26-progress { to{transform:scaleX(1)} }

        @media (max-width:600px) {
          .ny26-gather-item:nth-of-type(1){--tx:-105px;--ty:-44px}
          .ny26-gather-item:nth-of-type(2){--tx:-52px;--ty:-56px}
          .ny26-gather-item:nth-of-type(3){--tx:0px;--ty:-62px}
          .ny26-gather-item:nth-of-type(4){--tx:52px;--ty:-56px}
          .ny26-gather-item:nth-of-type(5){--tx:105px;--ty:-44px}
          .ny26-gather-item:nth-of-type(6){--tx:-105px;--ty:40px}
          .ny26-gather-item:nth-of-type(7){--tx:-52px;--ty:50px}
          .ny26-gather-item:nth-of-type(8){--tx:0px;--ty:56px}
          .ny26-gather-item:nth-of-type(9){--tx:52px;--ty:50px}
          .ny26-gather-item:nth-of-type(10){--tx:105px;--ty:40px}
        }
      `}</style>

      <FireworksSky duration={duration} />
      <div className="ny26-horizon-glow" aria-hidden="true" />
      <div className="ny26-vignette" aria-hidden="true" />

      <div className="ny26-embers" aria-hidden="true">
        {FOREGROUND_EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="ny26-ember"
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
              animationDelay: ember.delay,
              animationDuration: ember.dur,
              "--ember-op": ember.opacity,
            }}
          />
        ))}
      </div>

      <div className="ny26-scene ny26-opening" aria-hidden="true">
        <div className="ny26-kicker">December 31</div>
        <div className="ny26-year">2026</div>
      </div>

      <div className="ny26-scene ny26-countdown" aria-hidden="true">
        <div className="ny26-count-stack">
          <span className="ny26-count-number">3</span>
          <span className="ny26-count-number">2</span>
          <span className="ny26-count-number">1</span>
        </div>
      </div>

      <div className="ny26-scene ny26-arrival" aria-hidden="true">
        <div className="ny26-shockwave" />
        <div className="ny26-year-roll">
          <span>202</span>
          <span className="ny26-digit-window">
            <span className="ny26-digit-track">
              <span>6</span>
              <span>7</span>
            </span>
          </span>
        </div>
        <div className="ny26-arrival-glint" />
        <div className="ny26-caption">Happy New Year</div>
      </div>

      <div className="ny26-scene ny26-gathering" aria-hidden="true">
        <div className="ny26-cluster-stage">
          <svg
            className="ny26-constellation-svg"
            viewBox="-210 -125 420 250"
            preserveAspectRatio="xMidYMid meet"
          >
            {CONSTELLATION_EDGES.map(([a, b], idx) => (
              <line
                key={idx}
                x1={STORE_APPS[a].x}
                y1={STORE_APPS[a].y}
                x2={STORE_APPS[b].x}
                y2={STORE_APPS[b].y}
              />
            ))}
          </svg>
          {STORE_APPS.map((app) => (
            <div className="ny26-gather-item" key={app.name}>
              <img src={app.icon} alt="" />
            </div>
          ))}
        </div>
        <div className="ny26-gather-caption">Hye ecosystem</div>
      </div>

      <div className="ny26-scene ny26-finale" aria-hidden="true">
        <img className="ny26-finale-logo" src="/assets/icons/hyespace-logo.svg" alt="" />
        <div className="ny26-finale-name">HyeSpace</div>
        <div className="ny26-finale-happy">Wishing you a great 2027</div>
      </div>

      <button
        type="button"
        className="ny26-secret-trigger ny26-secret-trigger--kendra"
        aria-label="Open note for Kendra"
        onClick={(e) => toggleSecret("kendra", e)}
      />
      <button
        type="button"
        className="ny26-secret-trigger ny26-secret-trigger--sylvia"
        aria-label="Open note for Sylvia"
        onClick={(e) => toggleSecret("sylvia", e)}
      />
      <button
        type="button"
        className="ny26-secret-trigger ny26-secret-trigger--mum"
        aria-label="Open note for Mum"
        onClick={(e) => toggleSecret("mum", e)}
      />
      <button
        type="button"
        className="ny26-secret-trigger ny26-secret-trigger--temmy"
        aria-label="Open note for Temmy"
        onClick={(e) => toggleSecret("temmy", e)}
      />
      <button
        type="button"
        className="ny26-secret-trigger ny26-secret-trigger--adunni"
        aria-label="Open note for Adunni"
        onClick={(e) => toggleSecret("adunni", e)}
      />
      <button
        type="button"
        className="ny26-secret-trigger ny26-secret-trigger--betsy"
        aria-label="Open note for Betsy"
        onClick={(e) => toggleSecret("betsy", e)}
      />

      <div
        className={`ny26-secret-layer${activeNote ? " ny26-secret-layer--visible" : ""}`}
        aria-hidden={!activeNote}
      >
        <div className="ny26-secret-aura" aria-hidden="true" />
        <div className="ny26-secret-card">
          <div className="ny26-secret-tag">
            {activeNote === "kendra" && "For Kendra"}
            {activeNote === "sylvia" && "For Sylvia"}
            {activeNote === "mum" && "For Mum"}
            {activeNote === "temmy" && "For Temmy"}
            {activeNote === "adunni" && "For Adunni"}
            {activeNote === "betsy" && "For Betsy"}
          </div>
          <div className="ny26-secret-divider" aria-hidden="true">
            <span className="ny26-secret-heart">♥</span>
          </div>
          <p className="ny26-secret-msg">
            {activeNote === "kendra" && secretNote}
            {activeNote === "sylvia" &&
              "You found it, Sylvia. Having you in my corner makes a real difference—wishing you peace, growth, and good things in 2027."}
            {activeNote === "mum" &&
              "You found it, Mum. Thank you for everything you carry and all the care you give—wishing you strength, peace, and blessings in 2027."}
            {activeNote === "temmy" &&
              "Temmmyyyyy... Even with the quiet stretch lately, you still matter—wishing you a good 2027 whenever we catch up."}
            {activeNote === "adunni" &&
              "Found it, Adunni. Wishing you a calm, bright 2027 and good days ahead, wherever things go from here."}
            {activeNote === "betsy" &&
              "Found it, Betsy. Thanks for every laugh, real talk, and moment through 2026—here’s to an even better 2027."}
          </p>
          <div className="ny26-secret-signoff">December 31 · 2026 → 2027</div>
          <button
            type="button"
            className="ny26-secret-close"
            onClick={(e) => {
              e.stopPropagation();
              setActiveNote(null);
            }}
          >
            Close
          </button>
        </div>
      </div>

      <button className="ny26-skip" type="button" onClick={skipIntro}>Skip</button>
      <div className="ny26-progress" aria-hidden="true" />
    </section>
  );
};

export default NewYearIntro;
