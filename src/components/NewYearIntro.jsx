import { useEffect, useRef, useState } from "react";

const STORE_APPS = [
  { name: "Hyescriptures", category: "Faith", icon: "/assets/icons/hyescriptures.png" },
  { name: "Zephye", category: "Weather", icon: "/assets/icons/zephye.png" },
  { name: "Hyelearner", category: "Education", icon: "/assets/icons/hyelearner.png" },
  { name: "Discypln", category: "Productivity", icon: "/assets/icons/discypln.png" },
  { name: "Hyezen", category: "AI", icon: "/assets/icons/hyezen.svg" },
  { name: "HyecodeEditor", category: "Development", icon: "/assets/icons/hyecode.png" },
  { name: "Hye Terminal", category: "Development", icon: "/assets/icons/hyeterminal.png" },
  { name: "Hye Debugger", category: "Development", icon: "/assets/icons/hyedebugger.svg" },
  { name: "Hye Arcade", category: "Games", icon: "/assets/icons/hyeArcade.svg" },
  { name: "DevsLibrary", category: "Development", icon: "/assets/icons/devsLibrary.svg" },
];

const COMING_SOON = [
  { name: "HyeShot", icon: "/assets/icons/hyeshot.svg" },
  { name: "HyeFVS", icon: "/assets/icons/hyefvs.svg" },
  { name: "HyeLearner Campus", icon: "/assets/icons/hyelearner-campus.png" },
];

const DEVELOPER_TOOLS = STORE_APPS.filter((app) => app.category === "Development");

/**
 * A small canvas fireworks show. Rockets rise from the bottom of the screen,
 * burst into varied shells, then leave drifting, fading sparks behind them.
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
    let nextLaunch = 0.28;
    let disposed = false;
    let rockets = [];
    let sparks = [];
    let flashes = [];
    let stars = [];

    const random = (min, max) => min + Math.random() * (max - min);
    const choose = (items) => items[Math.floor(Math.random() * items.length)];
    const palettes = [
      ["#fff4d6", "#ffd17f", "#f6a64e"],
      ["#fff9ec", "#f8e1ae", "#eab66c"],
      ["#ffffff", "#a9d8ff", "#6eafff"],
      ["#fff0f4", "#ff9bb4", "#ef638e"],
      ["#f4f0ff", "#c2a8ff", "#8e78ee"],
      ["#effff9", "#9de9d1", "#52bda4"],
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      stars = Array.from({ length: Math.max(35, Math.round((width * height) / 10500)) }, () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(0.35, 1.05),
        phase: random(0, Math.PI * 2),
        speed: random(0.4, 1.3),
      }));
    };

    const launch = () => {
      const startX = random(width * 0.09, width * 0.91);
      const targetX = Math.max(width * 0.07, Math.min(width * 0.93, startX + random(-width * 0.16, width * 0.16)));
      const targetY = random(height * 0.13, height * 0.48);
      const flight = random(0.78, 1.23);
      const palette = choose(palettes);
      rockets.push({
        x: startX,
        y: height + 12,
        startX,
        targetX,
        targetY,
        vx: (targetX - startX) / flight,
        vy: -(height + 12 - targetY) / flight,
        age: 0,
        flight,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    const burst = (rocket) => {
      const shellType = choose(["peony", "chrysanthemum", "willow", "ring", "palm"]);
      const palette = rocket.palette;
      const count = Math.round(random(72, 112));
      const offset = random(0, Math.PI * 2);
      const baseSpeed = random(92, 178);
      const shellLife = shellType === "willow" ? random(2.0, 2.55) : random(1.35, 2.05);

      flashes.push({ x: rocket.x, y: rocket.y, age: 0, life: 0.2, color: palette[0] });

      for (let i = 0; i < count; i += 1) {
        const angle = offset + (Math.PI * 2 * i) / count + random(-0.035, 0.035);
        let speed = baseSpeed * random(0.66, 1.25);
        if (shellType === "ring") speed = baseSpeed * random(0.94, 1.06);
        if (shellType === "willow") speed *= 0.72;
        if (shellType === "palm") speed *= i % 9 === 0 ? 1.38 : 0.62;
        const color = palette[Math.floor(random(0, palette.length))];
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: shellType === "willow" ? random(78, 112) : random(42, 68),
          drag: shellType === "willow" ? 0.982 : 0.986,
          age: 0,
          life: shellLife * random(0.78, 1.17),
          color,
          radius: random(0.85, 1.8),
          trail: [],
          glitter: Math.random() > 0.68,
          twinkle: random(7, 17),
        });
      }

      // A few tiny crackling stars extend the tail of each explosion.
      const crackles = Math.round(count * 0.2);
      for (let i = 0; i < crackles; i += 1) {
        const angle = random(0, Math.PI * 2);
        const speed = random(28, 94);
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: random(38, 72),
          drag: 0.975,
          age: 0,
          life: random(0.65, 1.15),
          color: choose([palette[0], palette[1], "#fffdf5"]),
          radius: random(0.55, 1.15),
          trail: [],
          glitter: true,
          twinkle: random(12, 22),
        });
      }
    };

    const drawStars = (time, alpha) => {
      context.save();
      context.globalCompositeOperation = "lighter";
      for (const star of stars) {
        const opacity = (0.13 + (Math.sin(time * star.speed + star.phase) + 1) * 0.12) * alpha;
        context.globalAlpha = opacity;
        context.fillStyle = "#d8d5cf";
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
      context.globalAlpha = 0.74 * alpha;
      context.strokeStyle = rocket.color;
      context.lineWidth = 1.35;
      context.lineCap = "round";
      context.shadowColor = rocket.color;
      context.shadowBlur = 9;
      context.beginPath();
      rocket.trail.forEach((point, index) => {
        if (index === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.stroke();
      context.fillStyle = "#fffdf6";
      context.shadowBlur = 13;
      context.beginPath();
      context.arc(rocket.x, rocket.y, 1.8, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawSpark = (spark, alpha) => {
      const lifeRatio = Math.max(0, 1 - spark.age / spark.life);
      const pulse = spark.glitter ? 0.58 + Math.abs(Math.sin(spark.age * spark.twinkle)) * 0.42 : 1;
      const opacity = lifeRatio * pulse * alpha;
      if (opacity <= 0.015) return;

      context.save();
      context.globalCompositeOperation = "lighter";
      context.globalAlpha = opacity;
      context.strokeStyle = spark.color;
      context.lineWidth = Math.max(0.55, spark.radius * 0.85);
      context.lineCap = "round";
      context.shadowColor = spark.color;
      context.shadowBlur = 7 * lifeRatio;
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
      context.arc(spark.x, spark.y, spark.radius * (0.72 + pulse * 0.28), 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawFlash = (flash, alpha) => {
      const progress = flash.age / flash.life;
      const radius = 4 + progress * 35;
      const gradient = context.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, radius);
      gradient.addColorStop(0, `rgba(255,255,255,${(1 - progress) * 0.7 * alpha})`);
      gradient.addColorStop(0.18, `${flash.color}66`);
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
      let intensity = 0.58;
      if (progress > 0.17 && progress < 0.42) intensity = 1;
      else if (progress >= 0.42 && progress < 0.48) intensity = 0.65;
      else if (progress >= 0.48 && progress < 0.75) intensity = 0.2;
      else if (progress >= 0.75 && progress < 0.9) intensity = 0.3;
      else if (progress >= 0.9) intensity = 0.72;

      context.save();
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0,0,0,0.19)";
      context.fillRect(0, 0, width, height);
      context.restore();

      drawStars(elapsed, 0.62);

      if (elapsed >= nextLaunch) {
        launch();
        const interval = progress > 0.17 && progress < 0.42
          ? random(0.34, 0.62)
          : progress >= 0.48 && progress < 0.9
            ? random(1.15, 1.85)
            : random(0.72, 1.18);
        nextLaunch = elapsed + interval;
        if (progress > 0.2 && progress < 0.4 && Math.random() > 0.55) {
          nextLaunch -= random(0.12, 0.22);
        }
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.age += delta;
        rocket.x += rocket.vx * delta;
        rocket.y += rocket.vy * delta;
        rocket.vy += 24 * delta;
        rocket.trail.push({ x: rocket.x, y: rocket.y });
        if (rocket.trail.length > 10) rocket.trail.shift();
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

const NewYearIntro = ({ onComplete, duration = 28000 }) => {
  const [leaving, setLeaving] = useState(false);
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
      style={{ "--ny26-duration": `${duration}ms`, "--ny26-time-scale": duration / 28000 }}
      aria-label="HyeSpace New Year 2027 celebration"
    >
      <style>{`
        .ny26-intro {
          position:fixed; inset:0; z-index:100000; overflow:hidden; isolation:isolate;
          color:#f8f4eb; background:#020203; font-family:inherit;
          opacity:1; transform:scale(1);
          transition:opacity .82s cubic-bezier(.2,.72,.2,1),transform .82s cubic-bezier(.2,.72,.2,1);
        }
        .ny26-intro, .ny26-intro * { box-sizing:border-box; }
        .ny26-intro--leaving { opacity:0; transform:scale(1.018); pointer-events:none; }
        .ny26-fireworks { position:absolute; inset:0; width:100%; height:100%; z-index:0; pointer-events:none; }
        .ny26-vignette { position:absolute; inset:0; z-index:1; pointer-events:none; background:radial-gradient(ellipse at 50% 46%,transparent 34%,rgba(0,0,0,.32) 100%); }
        .ny26-scene {
          position:absolute; z-index:2; inset:0; display:flex; flex-direction:column;
          align-items:center; justify-content:center; text-align:center;
          padding:clamp(22px,5vw,54px); pointer-events:none; opacity:0;
        }
        .ny26-kicker {
          color:rgba(244,230,204,.68); font-size:clamp(9px,1.35vw,11px);
          letter-spacing:.34em; line-height:1.6; text-transform:uppercase;
        }
        .ny26-year {
          margin:17px 0 0; color:#f2e5cf; font-size:clamp(5rem,19vw,12.5rem);
          font-weight:200; letter-spacing:.07em; line-height:.9; padding-left:.07em;
          text-shadow:0 0 24px rgba(255,220,166,.2),0 0 80px rgba(255,193,111,.15);
        }
        .ny26-caption {
          margin:20px 0 0; color:rgba(244,239,229,.76); font-size:clamp(10px,1.6vw,13px);
          letter-spacing:.36em; text-transform:uppercase;
        }
        .ny26-opening { animation:ny26-opening var(--ny26-duration) linear both; }
        .ny26-opening .ny26-year { opacity:0; transform:translateY(12px); animation:ny26-old-year var(--ny26-duration) ease both; }
        .ny26-opening .ny26-kicker { opacity:0; animation:ny26-opening-kicker var(--ny26-duration) ease both; }
        .ny26-opening .ny26-caption { opacity:0; animation:ny26-opening-caption var(--ny26-duration) ease both; }

        .ny26-countdown { animation:ny26-countdown var(--ny26-duration) linear both; }
        .ny26-countdown .ny26-kicker { margin-bottom:12px; }
        .ny26-count-row { display:flex; align-items:center; justify-content:center; gap:clamp(13px,5vw,44px); }
        .ny26-count-number {
          display:inline-block; min-width:.6em; color:#fff6e8;
          font-size:clamp(4.5rem,17vw,10rem); font-weight:200; line-height:1;
          text-shadow:0 0 30px rgba(255,219,168,.36),0 0 90px rgba(255,176,99,.15);
          opacity:0; transform:translateY(15px) scale(.8);
        }
        .ny26-count-number:nth-child(1) { animation:ny26-count-three var(--ny26-duration) linear both; }
        .ny26-count-number:nth-child(2) { animation:ny26-count-two var(--ny26-duration) linear both; }
        .ny26-count-number:nth-child(3) { animation:ny26-count-one var(--ny26-duration) linear both; }
        .ny26-count-note { margin-top:20px; font-size:10px; letter-spacing:.31em; color:rgba(248,237,217,.6); text-transform:uppercase; opacity:0; animation:ny26-count-note var(--ny26-duration) ease both; }

        .ny26-arrival { animation:ny26-arrival var(--ny26-duration) linear both; }
        .ny26-arrival .ny26-kicker { opacity:0; animation:ny26-arrival-kicker var(--ny26-duration) ease both; }
        .ny26-arrival .ny26-year { opacity:0; transform:translateY(28px) scale(.91); filter:blur(13px); animation:ny26-arrival-year var(--ny26-duration) cubic-bezier(.16,.7,.2,1) both; }
        .ny26-arrival .ny26-caption { opacity:0; animation:ny26-arrival-caption var(--ny26-duration) ease both; }
        .ny26-arrival-glint { width:clamp(100px,23vw,230px); height:1px; margin:clamp(18px,3vh,28px) auto 0; background:linear-gradient(90deg,transparent,#f4d6a5,transparent); box-shadow:0 0 15px rgba(255,218,163,.45); transform:scaleX(0); animation:ny26-glint var(--ny26-duration) ease both; }

        .ny26-transition { animation:ny26-transition var(--ny26-duration) linear both; }
        .ny26-transition-line { font-size:clamp(16px,3.8vw,28px); font-weight:300; letter-spacing:-.025em; color:rgba(255,248,235,.9); text-shadow:0 0 30px rgba(244,196,129,.2); }
        .ny26-transition-sub { margin-top:12px; color:rgba(226,216,198,.63); font-size:10px; letter-spacing:.3em; text-transform:uppercase; }

        .ny26-store-scene { animation:ny26-store-scene var(--ny26-duration) linear both; }
        .ny26-store-wrap {
          width:min(940px,96vw); padding:clamp(13px,2.1vw,22px);
          border:1px solid rgba(255,255,255,.13); border-radius:22px;
          background:rgba(8,8,11,.78); box-shadow:0 22px 90px rgba(0,0,0,.48),inset 0 1px rgba(255,255,255,.055);
          backdrop-filter:blur(11px); -webkit-backdrop-filter:blur(11px);
          opacity:0; transform:translateY(24px) scale(.97);
          animation:ny26-store-wrap var(--ny26-duration) cubic-bezier(.16,.7,.2,1) both;
        }
        .ny26-store-header { display:flex; align-items:center; justify-content:center; gap:11px; margin-bottom:9px; }
        .ny26-store-header img { width:28px; height:28px; object-fit:contain; border-radius:7px; }
        .ny26-store-title { color:#f6eee0; font-size:clamp(17px,3.5vw,25px); font-weight:600; letter-spacing:-.045em; }
        .ny26-store-subtitle { margin:0 0 17px; color:rgba(236,228,214,.6); font-size:clamp(9px,1.4vw,11px); letter-spacing:.12em; }
        .ny26-app-grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:clamp(6px,1.25vw,12px); }
        .ny26-app-tile {
          min-width:0; min-height:clamp(88px,12vh,112px); padding:10px 5px 8px;
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          border:1px solid rgba(255,255,255,.075); border-radius:13px;
          background:linear-gradient(155deg,rgba(255,255,255,.065),rgba(255,255,255,.018));
          opacity:0; transform:translateY(17px) scale(.9); filter:blur(3px);
          animation:ny26-app-enter var(--ny26-duration) cubic-bezier(.2,.7,.2,1) both;
        }
        .ny26-app-tile img { width:clamp(35px,5vw,49px); height:clamp(35px,5vw,49px); object-fit:contain; border-radius:10px; filter:drop-shadow(0 5px 10px rgba(0,0,0,.25)); }
        .ny26-app-name { width:100%; margin-top:8px; overflow:hidden; color:rgba(250,246,238,.91); font-size:clamp(8px,1.15vw,10px); font-weight:550; line-height:1.2; text-overflow:ellipsis; white-space:nowrap; }
        .ny26-app-category { margin-top:4px; color:rgba(220,210,191,.48); font-size:clamp(7px,.95vw,9px); line-height:1; }
        .ny26-app-tile:nth-child(1){animation-delay:0s}.ny26-app-tile:nth-child(2){animation-delay:calc(.14s * var(--ny26-time-scale,1))}
        .ny26-app-tile:nth-child(3){animation-delay:calc(.28s * var(--ny26-time-scale,1))}.ny26-app-tile:nth-child(4){animation-delay:calc(.42s * var(--ny26-time-scale,1))}
        .ny26-app-tile:nth-child(5){animation-delay:calc(.56s * var(--ny26-time-scale,1))}.ny26-app-tile:nth-child(6){animation-delay:calc(.7s * var(--ny26-time-scale,1))}
        .ny26-app-tile:nth-child(7){animation-delay:calc(.84s * var(--ny26-time-scale,1))}.ny26-app-tile:nth-child(8){animation-delay:calc(.98s * var(--ny26-time-scale,1))}
        .ny26-app-tile:nth-child(9){animation-delay:calc(1.12s * var(--ny26-time-scale,1))}.ny26-app-tile:nth-child(10){animation-delay:calc(1.26s * var(--ny26-time-scale,1))}
        .ny26-coming-soon { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:8px 13px; margin-top:13px; padding-top:12px; border-top:1px solid rgba(255,255,255,.08); }
        .ny26-coming-label { color:rgba(237,221,194,.57); font-size:8px; letter-spacing:.19em; text-transform:uppercase; }
        .ny26-coming-item { display:inline-flex; align-items:center; gap:5px; color:rgba(242,236,225,.65); font-size:9px; white-space:nowrap; }
        .ny26-coming-item img { width:17px; height:17px; object-fit:contain; border-radius:4px; }
        .ny26-store-foot { margin:14px 0 0; color:rgba(244,235,219,.52); font-size:9px; letter-spacing:.16em; text-transform:uppercase; }

        .ny26-dev-scene { animation:ny26-dev-scene var(--ny26-duration) linear both; }
        .ny26-dev-card { width:min(820px,94vw); padding:clamp(20px,4vw,36px); border:1px solid rgba(255,255,255,.12); border-radius:20px; background:rgba(7,7,10,.72); box-shadow:0 20px 85px rgba(0,0,0,.42); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); opacity:0; transform:translateY(22px); animation:ny26-dev-card var(--ny26-duration) ease both; }
        .ny26-dev-heading { margin:12px 0 0; color:#f5eee2; font-size:clamp(25px,5.1vw,43px); font-weight:500; line-height:1.06; letter-spacing:-.055em; }
        .ny26-dev-copy { max-width:540px; margin:12px auto 0; color:rgba(235,227,214,.65); font-size:clamp(11px,1.7vw,14px); line-height:1.65; }
        .ny26-dev-tools { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:clamp(8px,2vw,18px); max-width:620px; margin:clamp(20px,4vh,30px) auto 0; }
        .ny26-dev-tool { min-width:0; display:flex; flex-direction:column; align-items:center; gap:9px; opacity:0; transform:translateY(14px); animation:ny26-dev-tool var(--ny26-duration) ease both; }
        .ny26-dev-tool:nth-child(1){animation-delay:0s}.ny26-dev-tool:nth-child(2){animation-delay:calc(.2s * var(--ny26-time-scale,1))}.ny26-dev-tool:nth-child(3){animation-delay:calc(.4s * var(--ny26-time-scale,1))}.ny26-dev-tool:nth-child(4){animation-delay:calc(.6s * var(--ny26-time-scale,1))}
        .ny26-dev-icon { width:clamp(48px,8vw,66px); height:clamp(48px,8vw,66px); display:grid; place-items:center; border-radius:16px; border:1px solid rgba(255,255,255,.13); background:rgba(255,255,255,.055); }
        .ny26-dev-icon img { width:72%; height:72%; object-fit:contain; }
        .ny26-dev-name { color:rgba(243,237,226,.82); font-size:clamp(8px,1.1vw,10px); line-height:1.25; }
        .ny26-dev-pillars { display:flex; justify-content:center; flex-wrap:wrap; gap:9px; margin-top:22px; }
        .ny26-dev-pillars span { padding:7px 10px; border:1px solid rgba(239,215,180,.17); border-radius:30px; color:rgba(239,222,193,.72); font-size:8px; letter-spacing:.19em; text-transform:uppercase; }

        .ny26-finale { animation:ny26-finale var(--ny26-duration) linear both; }
        .ny26-finale-logo { width:clamp(48px,8vw,70px); height:clamp(48px,8vw,70px); object-fit:contain; border-radius:18px; box-shadow:0 0 46px rgba(98,194,225,.16); opacity:0; transform:scale(.8); animation:ny26-finale-logo var(--ny26-duration) cubic-bezier(.2,.7,.2,1) both; }
        .ny26-finale-name { margin:18px 0 0; color:#f7f1e7; font-size:clamp(2rem,7vw,4.2rem); font-weight:650; letter-spacing:-.065em; opacity:0; transform:translateY(12px); animation:ny26-finale-name var(--ny26-duration) ease both; }
        .ny26-finale-happy { margin:12px 0 0; color:#e7c99a; font-size:clamp(10px,1.8vw,14px); letter-spacing:.33em; text-transform:uppercase; opacity:0; animation:ny26-finale-happy var(--ny26-duration) ease both; }
        .ny26-finale-tag { margin:17px 0 0; color:rgba(241,234,222,.57); font-size:10px; letter-spacing:.23em; text-transform:uppercase; opacity:0; animation:ny26-finale-tag var(--ny26-duration) ease both; }

        .ny26-skip { position:absolute; z-index:10; right:19px; bottom:17px; pointer-events:auto; padding:9px 13px; border:1px solid rgba(255,255,255,.2); border-radius:30px; color:rgba(255,255,255,.74); background:rgba(0,0,0,.38); font:inherit; font-size:10px; letter-spacing:.14em; text-transform:uppercase; cursor:pointer; backdrop-filter:blur(9px); -webkit-backdrop-filter:blur(9px); transition:color .2s,border-color .2s,background .2s; }
        .ny26-skip:hover { color:#fff; border-color:rgba(255,255,255,.48); background:rgba(255,255,255,.09); }
        .ny26-progress { position:absolute; z-index:9; left:0; right:0; bottom:0; height:2px; background:rgba(255,255,255,.07); }
        .ny26-progress:after { content:""; display:block; width:100%; height:100%; background:linear-gradient(90deg,#c59b5c,#fff0d2,#83c9e6); transform:scaleX(0); transform-origin:left; animation:ny26-progress var(--ny26-duration) linear both; }

        @keyframes ny26-opening { 0%,10.5%{opacity:1} 12.2%,100%{opacity:0} }
        @keyframes ny26-old-year { 0%,1.5%{opacity:0;transform:translateY(12px)} 3.5%,9.5%{opacity:1;transform:none} 11.8%,100%{opacity:0;transform:translateY(-13px)} }
        @keyframes ny26-opening-kicker { 0%,1%{opacity:0;transform:translateY(7px)} 4%,9.5%{opacity:1;transform:none} 11%,100%{opacity:0} }
        @keyframes ny26-opening-caption { 0%,5%{opacity:0;letter-spacing:.55em} 7%,9.5%{opacity:1;letter-spacing:.36em} 11%,100%{opacity:0} }
        @keyframes ny26-countdown { 0%,9.5%{opacity:0} 11%,21.5%{opacity:1} 23%,100%{opacity:0} }
        @keyframes ny26-count-three { 0%,10.5%{opacity:0;transform:translateY(15px) scale(.8)} 11.5%,13.5%{opacity:1;transform:none} 14.5%,100%{opacity:0;transform:translateY(-12px) scale(1.08)} }
        @keyframes ny26-count-two { 0%,13.7%{opacity:0;transform:translateY(15px) scale(.8)} 14.7%,16.8%{opacity:1;transform:none} 17.8%,100%{opacity:0;transform:translateY(-12px) scale(1.08)} }
        @keyframes ny26-count-one { 0%,16.9%{opacity:0;transform:translateY(15px) scale(.8)} 18%,20.8%{opacity:1;transform:none} 22%,100%{opacity:0;transform:translateY(-12px) scale(1.08)} }
        @keyframes ny26-count-note { 0%,18%{opacity:0} 19.5%,21%{opacity:1} 22.5%,100%{opacity:0} }
        @keyframes ny26-arrival { 0%,20%{opacity:0} 22%,40%{opacity:1} 43%,100%{opacity:0} }
        @keyframes ny26-arrival-kicker { 0%,21%{opacity:0;transform:translateY(8px)} 25%,39%{opacity:1;transform:none} 42%,100%{opacity:0} }
        @keyframes ny26-arrival-year { 0%,20.5%{opacity:0;transform:translateY(28px) scale(.91);filter:blur(13px)} 28%,40%{opacity:1;transform:none;filter:blur(0)} 43%,100%{opacity:0;transform:translateY(-18px) scale(1.04);filter:blur(5px)} }
        @keyframes ny26-arrival-caption { 0%,27%{opacity:0;transform:translateY(8px)} 31%,40%{opacity:1;transform:none} 43%,100%{opacity:0} }
        @keyframes ny26-glint { 0%,29%{transform:scaleX(0)} 35%,40%{transform:scaleX(1)} 43%,100%{transform:scaleX(.2);opacity:0} }
        @keyframes ny26-transition { 0%,40%{opacity:0} 42%,47%{opacity:1} 49%,100%{opacity:0} }
        @keyframes ny26-store-scene { 0%,45%{opacity:0} 48%,73.5%{opacity:1} 76%,100%{opacity:0} }
        @keyframes ny26-store-wrap { 0%,45%{opacity:0;transform:translateY(24px) scale(.97)} 50%,72%{opacity:1;transform:none} 75%,100%{opacity:0;transform:translateY(-13px) scale(1.01)} }
        @keyframes ny26-app-enter { 0%,45%{opacity:0;transform:translateY(17px) scale(.9);filter:blur(3px)} 53%,72%{opacity:1;transform:none;filter:blur(0)} 75%,100%{opacity:0;transform:translateY(-8px)} }
        @keyframes ny26-dev-scene { 0%,72%{opacity:0} 75%,88.5%{opacity:1} 91%,100%{opacity:0} }
        @keyframes ny26-dev-card { 0%,72%{opacity:0;transform:translateY(22px)} 77%,88%{opacity:1;transform:none} 91%,100%{opacity:0;transform:translateY(-12px)} }
        @keyframes ny26-dev-tool { 0%,74%{opacity:0;transform:translateY(14px)} 80%,88%{opacity:1;transform:none} 91%,100%{opacity:0;transform:translateY(-8px)} }
        @keyframes ny26-finale { 0%,88%{opacity:0} 91%,100%{opacity:1} }
        @keyframes ny26-finale-logo { 0%,89%{opacity:0;transform:scale(.8)} 94%,100%{opacity:1;transform:scale(1)} }
        @keyframes ny26-finale-name { 0%,90%{opacity:0;transform:translateY(12px)} 95%,100%{opacity:1;transform:none} }
        @keyframes ny26-finale-happy { 0%,93%{opacity:0;transform:translateY(6px)} 97%,100%{opacity:1;transform:none} }
        @keyframes ny26-finale-tag { 0%,95%{opacity:0} 99%,100%{opacity:1} }
        @keyframes ny26-progress { to{transform:scaleX(1)} }

        @media(max-width:600px) {
          .ny26-scene { padding:18px 12px 32px; }
          .ny26-store-wrap { width:100%; padding:11px 9px; border-radius:17px; }
          .ny26-app-grid { gap:5px; }
          .ny26-app-tile { min-height:82px; padding:7px 2px 6px; border-radius:10px; }
          .ny26-app-tile img { width:clamp(31px,9vw,39px); height:clamp(31px,9vw,39px); }
          .ny26-app-name { margin-top:6px; font-size:clamp(7px,2.3vw,9px); }
          .ny26-app-category { display:none; }
          .ny26-coming-soon { gap:6px 9px; margin-top:10px; padding-top:9px; }
          .ny26-coming-label { width:100%; }
          .ny26-coming-item { font-size:8px; }
          .ny26-coming-item img { width:15px; height:15px; }
          .ny26-store-foot { margin-top:10px; font-size:8px; letter-spacing:.11em; }
          .ny26-dev-card { padding:22px 14px; }
          .ny26-dev-tools { gap:6px; }
          .ny26-dev-icon { border-radius:13px; }
          .ny26-dev-pillars { margin-top:17px; gap:6px; }
          .ny26-dev-pillars span { padding:6px 8px; font-size:7px; }
          .ny26-skip { right:12px; bottom:12px; }
        }
        @media(max-height:700px) {
          .ny26-store-wrap { padding:10px; }
          .ny26-store-header { margin-bottom:5px; }
          .ny26-store-subtitle { margin-bottom:9px; }
          .ny26-app-tile { min-height:72px; padding:5px 3px; }
          .ny26-app-tile img { width:clamp(29px,5vh,40px); height:clamp(29px,5vh,40px); }
          .ny26-coming-soon { margin-top:8px; padding-top:7px; }
          .ny26-store-foot { margin-top:7px; }
          .ny26-dev-tools { margin-top:17px; }
        }
      `}</style>

      <FireworksSky duration={duration} />
      <div className="ny26-vignette" aria-hidden="true" />

      <div className="ny26-scene ny26-opening" aria-hidden="true">
        <div className="ny26-kicker">December 31 · 2026</div>
        <div className="ny26-year">2026</div>
        <div className="ny26-caption">One more moment before midnight</div>
      </div>

      <div className="ny26-scene ny26-countdown" aria-hidden="true">
        <div className="ny26-kicker">The countdown begins</div>
        <div className="ny26-count-row">
          <span className="ny26-count-number">3</span>
          <span className="ny26-count-number">2</span>
          <span className="ny26-count-number">1</span>
        </div>
        <div className="ny26-count-note">Here we go</div>
      </div>

      <div className="ny26-scene ny26-arrival" aria-hidden="true">
        <div className="ny26-kicker">A brand-new chapter begins</div>
        <div className="ny26-year">2027</div>
        <div className="ny26-arrival-glint" />
        <div className="ny26-caption">Happy New Year</div>
      </div>

      <div className="ny26-scene ny26-transition" aria-hidden="true">
        <div className="ny26-transition-line">A new year. More to discover.</div>
        <div className="ny26-transition-sub">Welcome to what's next</div>
      </div>

      <div className="ny26-scene ny26-store-scene" aria-hidden="true">
        <div className="ny26-store-wrap">
          <div className="ny26-store-header">
            <img src="/assets/icons/hyespace-logo.svg" alt="" />
            <div className="ny26-store-title">HyeSpace Store</div>
          </div>
          <p className="ny26-store-subtitle">10 apps · Different needs · One space</p>
          <div className="ny26-app-grid">
            {STORE_APPS.map((app) => (
              <div className="ny26-app-tile" key={app.name}>
                <img src={app.icon} alt="" />
                <span className="ny26-app-name">{app.name}</span>
                <span className="ny26-app-category">{app.category}</span>
              </div>
            ))}
          </div>
          <div className="ny26-coming-soon">
            <span className="ny26-coming-label">On the way</span>
            {COMING_SOON.map((app) => (
              <span className="ny26-coming-item" key={app.name}>
                <img src={app.icon} alt="" />{app.name}
              </span>
            ))}
          </div>
          <p className="ny26-store-foot">Explore · Find your next favourite · Keep discovering</p>
        </div>
      </div>

      <div className="ny26-scene ny26-dev-scene" aria-hidden="true">
        <div className="ny26-dev-card">
          <div className="ny26-kicker">Behind the products</div>
          <h2 className="ny26-dev-heading">Built from curiosity.<br />Made to be useful.</h2>
          <p className="ny26-dev-copy">From code editors and terminals to debugging and developer education, the developer tools are part of the same growing collection.</p>
          <div className="ny26-dev-tools">
            {DEVELOPER_TOOLS.map((app) => (
              <div className="ny26-dev-tool" key={app.name}>
                <div className="ny26-dev-icon"><img src={app.icon} alt="" /></div>
                <span className="ny26-dev-name">{app.name}</span>
              </div>
            ))}
          </div>
          <div className="ny26-dev-pillars"><span>Products</span><span>Engineering</span><span>Research</span></div>
        </div>
      </div>

      <div className="ny26-scene ny26-finale" aria-hidden="true">
        <img className="ny26-finale-logo" src="/assets/icons/hyespace-logo.svg" alt="" />
        <div className="ny26-finale-name">HyeSpace</div>
        <div className="ny26-finale-happy">Happy New Year · 2027</div>
        <div className="ny26-finale-tag">Your apps. One space.</div>
      </div>

      <button className="ny26-skip" type="button" onClick={skipIntro}>Skip intro</button>
      <div className="ny26-progress" aria-hidden="true" />
    </section>
  );
};

export default NewYearIntro;
