import { useEffect, useRef, useState } from "react";

/**
 * HyeSpace New Year 2027 — Store & developer ecosystem film.
 * Uses the real app marks shipped in /public/assets/icons.
 * No external media or animation libraries.
 */
const NewYearIntro = ({ onComplete, duration = 24000 }) => {
  const [leaving, setLeaving] = useState(false);
  const completed = useRef(false);

  useEffect(() => {
    completed.current = false;
    const exitAt = Math.max(0, duration - 900);
    const exitTimer = window.setTimeout(() => setLeaving(true), exitAt);
    const doneTimer = window.setTimeout(() => {
      if (completed.current) return;
      completed.current = true;
      onComplete?.();
    }, duration);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [duration, onComplete]);

  const finish = () => {
    if (completed.current) return;
    completed.current = true;
    setLeaving(true);
    window.setTimeout(() => onComplete?.(), 650);
  };

  const apps = [
    { name: "Hyescriptures", icon: "/assets/icons/hyescriptures.png", type: "Faith & study" },
    { name: "Zephye", icon: "/assets/icons/zephye.png", type: "Weather & insight" },
    { name: "Hyelearner", icon: "/assets/icons/hyelearner.png", type: "Learning" },
    { name: "Discypln", icon: "/assets/icons/discypln.png", type: "Productivity" },
    { name: "Hyezen", icon: "/assets/icons/hyezen.svg", type: "Digital experience" },
    { name: "Hyecode", icon: "/assets/icons/hyecode.png", type: "Developer tools" },
    { name: "Hye Terminal", icon: "/assets/icons/hyeterminal.png", type: "Developer tools" },
    { name: "Hye Debugger", icon: "/assets/icons/hyedebugger.svg", type: "Developer tools" },
    { name: "Hye Arcade", icon: "/assets/icons/hyeArcade.svg", type: "Gaming" },
    { name: "DevsLibrary", icon: "/assets/icons/devsLibrary.svg", type: "Developer education" },
    { name: "HyeShot", icon: "/assets/icons/hyeshot.svg", type: "Creative tools" },
    { name: "HyeFVS", icon: "/assets/icons/hyefvs.svg", type: "Media technology" },
    { name: "HyeLearner Campus", icon: "/assets/icons/hyelearner-campus.png", type: "Campus" },
  ];

  const devTools = apps.filter((app) =>
    ["Hyecode", "Hye Terminal", "Hye Debugger", "DevsLibrary", "HyeFVS"].includes(app.name)
  );

  return (
    <section className={`hyen-year-film ${leaving ? "hyen-year-film--leaving" : ""}`} aria-label="HyeSpace New Year 2027">
      <style>{`
        .hyen-year-film {
          position:fixed; inset:0; z-index:100000; overflow:hidden; isolation:isolate;
          display:block; color:#f8f6f1; background:#080b12;
          font-family:inherit; opacity:1;
          transition:opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1);
        }
        .hyen-year-film--leaving { opacity:0; transform:scale(1.018); pointer-events:none; }
        .hyen-year-film * { box-sizing:border-box; }
        .hyen-film-sky {
          position:absolute; inset:0;
          background:
            radial-gradient(ellipse at 50% 110%,rgba(232,166,91,.19),transparent 46%),
            radial-gradient(ellipse at 12% 28%,rgba(64,112,166,.2),transparent 38%),
            radial-gradient(ellipse at 88% 20%,rgba(124,76,151,.15),transparent 35%),
            linear-gradient(155deg,#080b14 0%,#101a2a 52%,#090b13 100%);
          animation:hyen-sky-breathe 24s ease-in-out both;
        }
        .hyen-film-stars {
          position:absolute; inset:0; opacity:0;
          background-image:
            radial-gradient(1px 1px at 8% 18%,#fff 98%,transparent),
            radial-gradient(1.5px 1.5px at 22% 76%,#dceaff 98%,transparent),
            radial-gradient(1px 1px at 38% 28%,#fff 98%,transparent),
            radial-gradient(1px 1px at 54% 13%,#fff 98%,transparent),
            radial-gradient(1.5px 1.5px at 67% 71%,#dceaff 98%,transparent),
            radial-gradient(1px 1px at 83% 31%,#fff 98%,transparent),
            radial-gradient(1px 1px at 94% 66%,#fff 98%,transparent);
          background-size:290px 240px;
          animation:hyen-stars 24s ease both;
        }
        .hyen-film-vignette {
          position:absolute; inset:0; pointer-events:none;
          background:radial-gradient(ellipse at center,transparent 35%,rgba(0,0,0,.42) 100%);
        }
        .hyen-scene {
          position:absolute; inset:0; display:flex; flex-direction:column;
          align-items:center; justify-content:center; text-align:center;
          padding:clamp(22px,5vw,64px); opacity:0; pointer-events:none;
        }
        .hyen-kicker {
          font-size:clamp(9px,1.35vw,11px); letter-spacing:.34em;
          text-transform:uppercase; color:rgba(231,231,236,.62);
        }
        .hyen-headline {
          margin:16px 0 0; font-size:clamp(2rem,6.8vw,5.3rem);
          line-height:1.04; letter-spacing:-.055em; font-weight:550;
        }
        .hyen-subline {
          margin:14px 0 0; max-width:540px; font-size:clamp(.85rem,1.7vw,1.05rem);
          line-height:1.6; color:rgba(233,235,240,.7);
        }

        /* 01 — closing the old year */
        .hyen-scene--goodbye { animation:hyen-scene-goodbye 24s ease both; }
        .hyen-calendar {
          width:min(250px,58vw); margin-top:clamp(24px,5vh,42px);
          border:1px solid rgba(255,255,255,.16); border-radius:20px; overflow:hidden;
          background:linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.035));
          box-shadow:0 24px 80px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.12);
          transform:perspective(900px) rotateX(18deg) translateY(20px);
          opacity:0; animation:hyen-calendar 24s cubic-bezier(.2,.7,.2,1) both;
        }
        .hyen-calendar-top {
          padding:12px; background:rgba(255,255,255,.07); color:rgba(242,226,196,.8);
          font-size:10px; letter-spacing:.3em; text-transform:uppercase;
        }
        .hyen-calendar-year {
          padding:22px 10px 24px; font-size:clamp(3.2rem,10vw,5rem);
          line-height:1; font-weight:250; letter-spacing:.04em;
          color:#f1e4ce; text-shadow:0 0 30px rgba(242,193,124,.2);
        }
        .hyen-calendar-foot { padding:0 12px 17px; font-size:10px; letter-spacing:.22em; color:rgba(255,255,255,.48); }

        /* 02 — midnight countdown and fireworks */
        .hyen-scene--midnight { animation:hyen-scene-midnight 24s ease both; }
        .hyen-countdown {
          margin-top:18px; font-size:clamp(6rem,23vw,13rem); line-height:.9;
          font-weight:200; letter-spacing:-.08em; color:#fff1d9;
          text-shadow:0 0 45px rgba(255,204,132,.3),0 0 130px rgba(255,168,91,.18);
          animation:hyen-count 3s ease-in-out both;
        }
        .hyen-clock {
          width:clamp(100px,18vw,150px); aspect-ratio:1; margin-top:28px; border-radius:50%;
          border:1px solid rgba(244,221,184,.48); position:relative;
          box-shadow:0 0 40px rgba(246,192,120,.12),inset 0 0 30px rgba(246,192,120,.05);
        }
        .hyen-clock:before,.hyen-clock:after {
          content:""; position:absolute; left:50%; bottom:50%; width:1px;
          background:#f6e5c7; transform-origin:bottom; border-radius:3px;
        }
        .hyen-clock:before { height:34%; transform:translateX(-50%) rotate(0deg); }
        .hyen-clock:after { height:42%; transform:translateX(-50%) rotate(0deg); animation:hyen-clock-hand 2.8s cubic-bezier(.5,0,.2,1) both; }
        .hyen-clock-dot { position:absolute; left:50%; top:50%; width:7px; height:7px; border-radius:50%; background:#fff0d4; transform:translate(-50%,-50%); }
        .hyen-firework {
          position:absolute; width:4px; height:4px; border-radius:50%; opacity:0;
          background:#fff0cf; box-shadow:0 0 5px 2px #fff0cf;
          animation:hyen-burst 2.2s ease-out both;
        }
        .hyen-firework:before,.hyen-firework:after {
          content:""; position:absolute; inset:-4px; border-radius:50%;
          border:1px solid rgba(255,211,150,.7); transform:scale(.1);
          animation:hyen-ring 2.2s ease-out both;
        }
        .hyen-firework:after { animation-delay:.18s; border-color:rgba(155,205,255,.55); }
        .hyen-firework--a { left:17%; top:27%; animation-delay:5.7s; }
        .hyen-firework--b { right:17%; top:22%; animation-delay:6s; }
        .hyen-firework--c { left:30%; top:58%; animation-delay:6.25s; }
        .hyen-firework--d { right:29%; top:55%; animation-delay:6.4s; }
        .hyen-firework--e { left:50%; top:16%; animation-delay:6.6s; }

        /* 03 — 2027 arrives */
        .hyen-scene--newyear { animation:hyen-scene-newyear 24s ease both; }
        .hyen-newyear-number {
          position:relative; font-size:clamp(5.5rem,20vw,13rem); line-height:.88;
          font-weight:200; letter-spacing:.04em; color:#f5e7d0;
          text-shadow:0 0 35px rgba(242,197,135,.25),0 0 120px rgba(243,173,104,.2);
          opacity:0; transform:translateY(25px) scale(.94); filter:blur(14px);
          animation:hyen-year-arrive 24s cubic-bezier(.16,.7,.2,1) both;
        }
        .hyen-year-spark {
          position:absolute; left:50%; top:50%; width:clamp(150px,34vw,330px); aspect-ratio:1;
          border-radius:50%; border:1px solid rgba(244,203,146,.24);
          transform:translate(-50%,-50%) scale(.3); opacity:0;
          box-shadow:0 0 90px rgba(231,167,94,.12),inset 0 0 70px rgba(231,167,94,.07);
          animation:hyen-year-ring 24s ease both;
        }
        .hyen-newyear-message { margin-top:24px; opacity:0; animation:hyen-newyear-message 24s ease both; }

        /* 04 — developer work turns into real products */
        .hyen-scene--build { animation:hyen-scene-build 24s ease both; }
        .hyen-build-window {
          width:min(650px,92vw); margin-top:26px; border-radius:16px; overflow:hidden;
          border:1px solid rgba(164,190,224,.22);
          background:linear-gradient(145deg,rgba(18,28,43,.96),rgba(8,14,24,.94));
          box-shadow:0 28px 90px rgba(0,0,0,.4),0 0 70px rgba(86,140,196,.1);
          text-align:left; transform:translateY(30px) scale(.96); opacity:0;
          animation:hyen-window-in 24s cubic-bezier(.2,.7,.2,1) both;
        }
        .hyen-window-bar {
          height:37px; display:flex; align-items:center; gap:7px; padding:0 13px;
          border-bottom:1px solid rgba(255,255,255,.08); background:rgba(255,255,255,.035);
        }
        .hyen-window-dot { width:7px; height:7px; border-radius:50%; background:rgba(235,190,139,.65); }
        .hyen-window-title { margin-left:8px; color:rgba(216,225,238,.5); font:10px ui-monospace,monospace; }
        .hyen-code {
          padding:clamp(14px,3vw,24px); display:grid; gap:9px;
          color:#c6d6e8; font:clamp(9px,1.55vw,12px)/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;
        }
        .hyen-code-line { opacity:0; transform:translateX(-8px); animation:hyen-code-in 24s ease both; white-space:nowrap; }
        .hyen-code-line:nth-child(1){animation-delay:10.1s}.hyen-code-line:nth-child(2){animation-delay:10.45s}
        .hyen-code-line:nth-child(3){animation-delay:10.8s}.hyen-code-line:nth-child(4){animation-delay:11.15s}
        .hyen-code-line:nth-child(5){animation-delay:11.5s}
        .hyen-code-muted { color:#71869f; }.hyen-code-key { color:#d5a9ed; }.hyen-code-string { color:#b8dba9; }.hyen-code-accent { color:#f0c58d; }
        .hyen-build-tools {
          display:flex; align-items:center; justify-content:center; flex-wrap:wrap;
          gap:clamp(8px,2vw,16px); margin-top:20px;
        }
        .hyen-build-tool {
          width:clamp(42px,8vw,58px); aspect-ratio:1; padding:7px; border-radius:14px;
          border:1px solid rgba(255,255,255,.12); background:rgba(255,255,255,.07);
          box-shadow:0 10px 25px rgba(0,0,0,.2);
          opacity:0; transform:translateY(18px) scale(.8);
          animation:hyen-tool-pop 24s cubic-bezier(.2,.7,.2,1) both;
        }
        .hyen-build-tool img { width:100%; height:100%; object-fit:contain; border-radius:8px; }
        .hyen-build-tool:nth-child(1){animation-delay:11.7s}.hyen-build-tool:nth-child(2){animation-delay:11.95s}
        .hyen-build-tool:nth-child(3){animation-delay:12.2s}.hyen-build-tool:nth-child(4){animation-delay:12.45s}
        .hyen-build-tool:nth-child(5){animation-delay:12.7s}

        /* 05 — the HyeSpace Store becomes the centrepiece */
        .hyen-scene--store { animation:hyen-scene-store 24s ease both; }
        .hyen-store-shell {
          width:min(940px,96vw); margin-top:clamp(18px,3vh,28px);
          padding:clamp(13px,2.4vw,22px); border-radius:22px;
          border:1px solid rgba(255,255,255,.15);
          background:linear-gradient(145deg,rgba(27,36,52,.9),rgba(10,16,27,.88));
          box-shadow:0 30px 100px rgba(0,0,0,.42),0 0 80px rgba(100,145,192,.1);
          text-align:left; opacity:0; transform:translateY(35px) scale(.94);
          animation:hyen-store-in 24s cubic-bezier(.16,.7,.2,1) both;
        }
        .hyen-store-top {
          display:flex; align-items:center; justify-content:space-between; gap:12px;
          padding:0 2px 14px; border-bottom:1px solid rgba(255,255,255,.1);
        }
        .hyen-store-brand { display:flex; align-items:center; gap:9px; font-size:clamp(13px,2vw,17px); font-weight:650; letter-spacing:-.03em; }
        .hyen-store-brand img { width:26px; height:26px; object-fit:contain; }
        .hyen-store-caption { color:rgba(227,232,240,.48); font-size:9px; letter-spacing:.2em; text-transform:uppercase; }
        .hyen-store-heading { margin:15px 0 4px; font-size:clamp(17px,3vw,25px); letter-spacing:-.04em; font-weight:600; }
        .hyen-store-copy { margin:0 0 15px; color:rgba(226,232,241,.57); font-size:clamp(9px,1.45vw,11px); }
        .hyen-app-grid {
          display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:clamp(7px,1.4vw,12px);
        }
        .hyen-app-tile {
          min-width:0; padding:clamp(7px,1.2vw,11px) 5px 9px;
          border:1px solid rgba(255,255,255,.09); border-radius:12px;
          background:rgba(255,255,255,.045); text-align:center;
          opacity:0; transform:translateY(18px) scale(.88);
          animation:hyen-app-in 24s cubic-bezier(.2,.7,.2,1) both;
        }
        .hyen-app-tile img {
          display:block; width:clamp(27px,5vw,43px); height:clamp(27px,5vw,43px);
          object-fit:contain; border-radius:9px; margin:0 auto 7px;
          filter:drop-shadow(0 5px 9px rgba(0,0,0,.2));
        }
        .hyen-app-name {
          display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
          color:rgba(246,246,247,.88); font-size:clamp(7px,1.15vw,10px); font-weight:600;
        }
        .hyen-app-type {
          display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
          margin-top:3px; color:rgba(205,216,231,.42); font-size:clamp(6px,.9vw,8px);
        }
        .hyen-app-tile:nth-child(1){animation-delay:15.05s}.hyen-app-tile:nth-child(2){animation-delay:15.18s}
        .hyen-app-tile:nth-child(3){animation-delay:15.31s}.hyen-app-tile:nth-child(4){animation-delay:15.44s}
        .hyen-app-tile:nth-child(5){animation-delay:15.57s}.hyen-app-tile:nth-child(6){animation-delay:15.7s}
        .hyen-app-tile:nth-child(7){animation-delay:15.83s}.hyen-app-tile:nth-child(8){animation-delay:15.96s}
        .hyen-app-tile:nth-child(9){animation-delay:16.09s}.hyen-app-tile:nth-child(10){animation-delay:16.22s}
        .hyen-app-tile:nth-child(11){animation-delay:16.35s}.hyen-app-tile:nth-child(12){animation-delay:16.48s}
        .hyen-app-tile:nth-child(13){animation-delay:16.61s}
        .hyen-store-footer {
          display:flex; justify-content:space-between; align-items:center; gap:12px;
          margin-top:15px; padding-top:12px; border-top:1px solid rgba(255,255,255,.08);
          color:rgba(218,226,238,.48); font-size:9px;
        }
        .hyen-store-pill {
          padding:6px 10px; border-radius:30px; border:1px solid rgba(231,194,139,.3);
          color:#e7c28b; letter-spacing:.12em; text-transform:uppercase; font-size:8px;
        }

        /* 06 — New Year message, rooted in the store */
        .hyen-scene--final { animation:hyen-scene-final 24s ease both; }
        .hyen-final-logo {
          width:clamp(58px,10vw,82px); height:clamp(58px,10vw,82px);
          object-fit:contain; margin-bottom:22px; filter:drop-shadow(0 12px 35px rgba(115,167,218,.22));
          opacity:0; transform:scale(.8); animation:hyen-final-mark 24s ease both;
        }
        .hyen-final-title {
          margin:0; font-size:clamp(2.7rem,9vw,7rem); line-height:.95;
          font-weight:650; letter-spacing:-.075em;
          background:linear-gradient(110deg,#fff8eb 8%,#f0d2a0 48%,#c7d9f1 92%);
          -webkit-background-clip:text; background-clip:text; color:transparent;
          opacity:0; transform:translateY(20px); animation:hyen-final-title 24s ease both;
        }
        .hyen-final-rule {
          width:0; height:1px; margin:24px auto 0;
          background:linear-gradient(90deg,transparent,#e6c28e,transparent);
          animation:hyen-final-rule 24s ease both;
        }
        .hyen-final-copy {
          margin:18px 0 0; color:rgba(235,235,239,.72);
          font-size:clamp(.85rem,1.7vw,1.05rem); letter-spacing:.04em;
          opacity:0; animation:hyen-final-copy 24s ease both;
        }
        .hyen-final-signoff {
          margin-top:clamp(26px,5vh,42px); color:rgba(224,226,232,.44);
          font-size:10px; letter-spacing:.3em; text-transform:uppercase;
          opacity:0; animation:hyen-final-signoff 24s ease both;
        }
        .hyen-confetti {
          position:absolute; top:-20px; width:5px; height:10px; border-radius:1px;
          opacity:0; background:#e9c58f; animation:hyen-confetti-fall 4.5s linear both;
        }
        .hyen-confetti:nth-child(1){left:8%;animation-delay:7.1s;transform:rotate(22deg)}
        .hyen-confetti:nth-child(2){left:18%;animation-delay:7.5s;background:#a9c8ec}
        .hyen-confetti:nth-child(3){left:29%;animation-delay:7.25s;background:#e8a7a0}
        .hyen-confetti:nth-child(4){left:42%;animation-delay:7.8s}
        .hyen-confetti:nth-child(5){left:57%;animation-delay:7.3s;background:#a9c8ec}
        .hyen-confetti:nth-child(6){left:68%;animation-delay:7.65s;background:#e8a7a0}
        .hyen-confetti:nth-child(7){left:81%;animation-delay:7.4s}
        .hyen-confetti:nth-child(8){left:93%;animation-delay:7.9s;background:#a9c8ec}
        .hyen-skip {
          position:absolute; z-index:20; right:18px; bottom:17px;
          padding:9px 14px; border:1px solid rgba(255,255,255,.2); border-radius:30px;
          color:rgba(255,255,255,.75); background:rgba(7,11,18,.48);
          font:inherit; font-size:10px; letter-spacing:.13em; text-transform:uppercase;
          cursor:pointer; backdrop-filter:blur(12px); transition:background .2s,border-color .2s;
        }
        .hyen-skip:hover { background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.45); }
        .hyen-progress { position:absolute; z-index:19; left:0; right:0; bottom:0; height:2px; background:rgba(255,255,255,.07); }
        .hyen-progress:after { content:""; display:block; height:100%; background:linear-gradient(90deg,#789fc8,#e6bd84,#f4e4c8); transform:scaleX(0); transform-origin:left; animation:hyen-progress 24s linear both; }

        @keyframes hyen-sky-breathe { 0%,100%{transform:scale(1)} 50%{transform:scale(1.07)} }
        @keyframes hyen-stars { 0%{opacity:0} 8%,80%{opacity:.68} 100%{opacity:.35} }
        @keyframes hyen-scene-goodbye { 0%,1%{opacity:0} 4%,12%{opacity:1} 16%,100%{opacity:0} }
        @keyframes hyen-calendar { 0%,2%{opacity:0;transform:perspective(900px) rotateX(28deg) translateY(35px)} 6%,13%{opacity:1;transform:perspective(900px) rotateX(0) translateY(0)} 16%,100%{opacity:0;transform:perspective(900px) rotateX(-15deg) translateY(-30px)} }
        @keyframes hyen-scene-midnight { 0%,15%{opacity:0} 18%,29%{opacity:1} 34%,100%{opacity:0} }
        @keyframes hyen-count { 0%,15%{opacity:0;transform:scale(.7);filter:blur(10px)} 22%,30%{opacity:1;transform:scale(1);filter:blur(0)} 34%,100%{opacity:0;transform:scale(1.25);filter:blur(8px)} }
        @keyframes hyen-clock-hand { 0%{transform:translateX(-50%) rotate(-85deg)} 75%{transform:translateX(-50%) rotate(-2deg)} 100%{transform:translateX(-50%) rotate(0)} }
        @keyframes hyen-burst { 0%{opacity:0;transform:scale(.2)} 15%{opacity:1} 100%{opacity:0;transform:scale(22)} }
        @keyframes hyen-ring { 0%{transform:scale(.1);opacity:.8} 100%{transform:scale(18);opacity:0} }
        @keyframes hyen-scene-newyear { 0%,32%{opacity:0} 36%,48%{opacity:1} 53%,100%{opacity:0} }
        @keyframes hyen-year-arrive { 0%,32%{opacity:0;transform:translateY(25px) scale(.94);filter:blur(14px)} 39%,49%{opacity:1;transform:none;filter:blur(0)} 54%,100%{opacity:0;transform:translateY(-22px) scale(1.05);filter:blur(8px)} }
        @keyframes hyen-year-ring { 0%,34%{opacity:0;transform:translate(-50%,-50%) scale(.3)} 41%,48%{opacity:1;transform:translate(-50%,-50%) scale(1.15)} 54%,100%{opacity:0;transform:translate(-50%,-50%) scale(1.6)} }
        @keyframes hyen-newyear-message { 0%,40%{opacity:0;transform:translateY(10px)} 45%,49%{opacity:1;transform:none} 54%,100%{opacity:0} }
        @keyframes hyen-scene-build { 0%,52%{opacity:0} 55%,71%{opacity:1} 75%,100%{opacity:0} }
        @keyframes hyen-window-in { 0%,54%{opacity:0;transform:translateY(30px) scale(.96)} 60%,71%{opacity:1;transform:none} 75%,100%{opacity:0;transform:translateY(-18px) scale(1.02)} }
        @keyframes hyen-code-in { 0%,42%{opacity:0;transform:translateX(-8px)} 48%,69%{opacity:1;transform:none} 74%,100%{opacity:0} }
        @keyframes hyen-tool-pop { 0%,48%{opacity:0;transform:translateY(18px) scale(.8)} 56%,70%{opacity:1;transform:none} 75%,100%{opacity:0;transform:translateY(-12px)} }
        @keyframes hyen-scene-store { 0%,73%{opacity:0} 77%,89%{opacity:1} 93%,100%{opacity:0} }
        @keyframes hyen-store-in { 0%,73%{opacity:0;transform:translateY(35px) scale(.94)} 79%,89%{opacity:1;transform:none} 93%,100%{opacity:0;transform:translateY(-20px) scale(1.02)} }
        @keyframes hyen-app-in { 0%,61%{opacity:0;transform:translateY(18px) scale(.88)} 68%,89%{opacity:1;transform:none} 93%,100%{opacity:0;transform:translateY(-10px)} }
        @keyframes hyen-scene-final { 0%,91%{opacity:0} 95%,100%{opacity:1} }
        @keyframes hyen-final-mark { 0%,91%{opacity:0;transform:scale(.8)} 96%,100%{opacity:1;transform:scale(1)} }
        @keyframes hyen-final-title { 0%,92%{opacity:0;transform:translateY(20px);filter:blur(8px)} 97%,100%{opacity:1;transform:none;filter:blur(0)} }
        @keyframes hyen-final-rule { 0%,95%{width:0} 100%{width:clamp(90px,18vw,180px)} }
        @keyframes hyen-final-copy { 0%,96%{opacity:0;transform:translateY(8px)} 100%{opacity:1;transform:none} }
        @keyframes hyen-final-signoff { 0%,97%{opacity:0} 100%{opacity:1} }
        @keyframes hyen-confetti-fall { 0%{opacity:0;transform:translateY(-20px) rotate(0)} 10%{opacity:.9} 100%{opacity:0;transform:translateY(110vh) rotate(520deg)} }
        @keyframes hyen-progress { to{transform:scaleX(1)} }

        @media(max-width:640px) {
          .hyen-scene { padding:20px 14px 36px; }
          .hyen-store-shell { width:100%; padding:11px; border-radius:16px; }
          .hyen-app-grid { grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; }
          .hyen-app-tile:nth-child(n+9) { display:none; }
          .hyen-app-tile { padding:8px 3px; }
          .hyen-store-footer { font-size:8px; }
          .hyen-build-window { width:100%; }
          .hyen-build-tools { gap:8px; }
          .hyen-subline { max-width:330px; }
        }
        @media(max-height:700px) {
          .hyen-scene { padding-top:16px; padding-bottom:30px; }
          .hyen-store-shell { margin-top:10px; padding:12px; }
          .hyen-store-heading { margin-top:10px; }
          .hyen-app-tile { padding-top:6px; padding-bottom:6px; }
          .hyen-app-tile img { width:clamp(24px,4vh,36px); height:clamp(24px,4vh,36px); margin-bottom:4px; }
          .hyen-build-window { margin-top:14px; }
          .hyen-code { gap:5px; padding:12px; }
        }
      `}</style>

      <div className="hyen-film-sky" />
      <div className="hyen-film-stars" />
      <div className="hyen-film-vignette" />

      <div className="hyen-scene hyen-scene--goodbye" aria-hidden="true">
        <div className="hyen-kicker">One year of ideas becoming real</div>
        <h1 className="hyen-headline">Before the next chapter…</h1>
        <p className="hyen-subline">We make a little room to celebrate how far the work has come.</p>
        <div className="hyen-calendar">
          <div className="hyen-calendar-top">The year that was</div>
          <div className="hyen-calendar-year">2026</div>
          <div className="hyen-calendar-foot">A YEAR OF BUILDING</div>
        </div>
      </div>

      <div className="hyen-scene hyen-scene--midnight" aria-hidden="true">
        <div className="hyen-kicker">The final seconds</div>
        <div className="hyen-clock"><span className="hyen-clock-dot" /></div>
        <div className="hyen-countdown">3&nbsp; 2&nbsp; 1</div>
        <div className="hyen-subline">Here comes something new.</div>
      </div>
      <div className="hyen-firework hyen-firework--a" />
      <div className="hyen-firework hyen-firework--b" />
      <div className="hyen-firework hyen-firework--c" />
      <div className="hyen-firework hyen-firework--d" />
      <div className="hyen-firework hyen-firework--e" />
      <div className="hyen-confetti" /><div className="hyen-confetti" /><div className="hyen-confetti" /><div className="hyen-confetti" />
      <div className="hyen-confetti" /><div className="hyen-confetti" /><div className="hyen-confetti" /><div className="hyen-confetti" />

      <div className="hyen-scene hyen-scene--newyear" aria-hidden="true">
        <div className="hyen-year-spark" />
        <div className="hyen-kicker">A fresh page. A whole new year.</div>
        <div className="hyen-newyear-number">2027</div>
        <p className="hyen-subline hyen-newyear-message">Happy New Year</p>
      </div>

      <div className="hyen-scene hyen-scene--build" aria-hidden="true">
        <div className="hyen-kicker">Made by developers. Made to be used.</div>
        <h2 className="hyen-headline">Ideas become things<br />you can use.</h2>
        <p className="hyen-subline">A little code, a lot of care, and tools built to solve real problems.</p>
        <div className="hyen-build-window">
          <div className="hyen-window-bar">
            <span className="hyen-window-dot" /><span className="hyen-window-dot" /><span className="hyen-window-dot" />
            <span className="hyen-window-title">hyesent / products</span>
          </div>
          <div className="hyen-code">
            <div className="hyen-code-line"><span className="hyen-code-muted">01&nbsp; </span><span className="hyen-code-key">const</span> idea = <span className="hyen-code-string">"something useful"</span>;</div>
            <div className="hyen-code-line"><span className="hyen-code-muted">02&nbsp; </span><span className="hyen-code-key">const</span> build = (idea) =&gt; makeItReal(idea);</div>
            <div className="hyen-code-line"><span className="hyen-code-muted">03&nbsp; </span><span className="hyen-code-key">await</span> build(idea);</div>
            <div className="hyen-code-line"><span className="hyen-code-muted">04&nbsp; </span><span className="hyen-code-accent">publish</span>(product); <span className="hyen-code-muted">// ready for people</span></div>
            <div className="hyen-code-line"><span className="hyen-code-muted">05&nbsp; </span><span className="hyen-code-string">"A new year. More to make."</span></div>
          </div>
        </div>
        <div className="hyen-build-tools">
          {devTools.map((app) => <div className="hyen-build-tool" key={app.name}><img src={app.icon} alt="" /></div>)}
        </div>
      </div>

      <div className="hyen-scene hyen-scene--store" aria-hidden="true">
        <div className="hyen-kicker">The HyeSpace Store</div>
        <h2 className="hyen-headline">A place for every kind<br />of good idea.</h2>
        <div className="hyen-store-shell">
          <div className="hyen-store-top">
            <div className="hyen-store-brand"><img src="/assets/icons/hyespace-logo.svg" alt="" /> HyeSpace Store</div>
            <span className="hyen-store-caption">Discover · Download · Explore</span>
          </div>
          <h3 className="hyen-store-heading">Find your next favourite.</h3>
          <p className="hyen-store-copy">Tools, learning, creativity, play and more — all in one space.</p>
          <div className="hyen-app-grid">
            {apps.map((app) => (
              <div className="hyen-app-tile" key={app.name}>
                <img src={app.icon} alt="" />
                <span className="hyen-app-name">{app.name}</span>
                <span className="hyen-app-type">{app.type}</span>
              </div>
            ))}
          </div>
          <div className="hyen-store-footer">
            <span>Independent ideas. One growing collection.</span>
            <span className="hyen-store-pill">Explore the Store</span>
          </div>
        </div>
      </div>

      <div className="hyen-scene hyen-scene--final">
        <img className="hyen-final-logo" src="/assets/icons/hyespace-logo.svg" alt="" />
        <h2 className="hyen-final-title">Happy New Year.</h2>
        <div className="hyen-final-rule" />
        <p className="hyen-final-copy">Here’s to more ideas, more building, and more to discover.</p>
        <div className="hyen-final-signoff">HyeSpace · Your apps. One space.</div>
      </div>

      <button className="hyen-skip" type="button" onClick={finish}>Skip intro</button>
      <div className="hyen-progress" aria-hidden="true" />
    </section>
  );
};

export default NewYearIntro;
