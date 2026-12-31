import { useEffect, useRef, useState } from "react";

/**
 * HyeSpace — New Year 2027 cinematic intro.
 * Self-contained CSS animation; no remote assets, video, or runtime dependencies.
 * The full sequence runs for 21 seconds unless the viewer skips it.
 */
const NewYearIntro = ({ onComplete, duration = 21000 }) => {
  const [leaving, setLeaving] = useState(false);
  const completed = useRef(false);

  useEffect(() => {
    completed.current = false;
    const finish = () => {
      if (completed.current) return;
      completed.current = true;
      onComplete?.();
    };

    const exitTimer = window.setTimeout(() => setLeaving(true), Math.max(0, duration - 850));
    const doneTimer = window.setTimeout(finish, duration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [duration, onComplete]);

  const skip = () => {
    if (completed.current) return;
    completed.current = true;
    setLeaving(true);
    window.setTimeout(() => onComplete?.(), 650);
  };

  return (
    <section className={`nyi ${leaving ? "nyi--leaving" : ""}`} aria-label="HyeSpace New Year 2027 cinematic introduction">
      <style>{`
        .nyi {
          position:fixed; inset:0; z-index:100000; overflow:hidden; isolation:isolate;
          display:grid; place-items:center; color:#f8f4eb; background:#020509;
          font-family:inherit; opacity:1; transform:scale(1);
          transition:opacity .85s cubic-bezier(.2,.7,.2,1),transform .85s cubic-bezier(.2,.7,.2,1);
        }
        .nyi * { box-sizing:border-box; }
        .nyi--leaving { opacity:0; transform:scale(1.035); pointer-events:none; }
        .nyi__base,.nyi__stars,.nyi__mist,.nyi__grain,.nyi__scene { position:absolute; inset:0; pointer-events:none; }
        .nyi__base {
          background:
            radial-gradient(ellipse at 50% 92%,rgba(28,94,105,.28),transparent 42%),
            radial-gradient(ellipse at 50% 8%,rgba(39,58,81,.22),transparent 48%),
            linear-gradient(180deg,#03060c 0%,#07111b 54%,#03070b 100%);
          animation:nyi-base 21s ease-in-out both;
        }
        .nyi__stars {
          opacity:0; background-image:
            radial-gradient(1px 1px at 7% 18%,#fff 98%,transparent),
            radial-gradient(1.5px 1.5px at 19% 73%,#d9eaff 98%,transparent),
            radial-gradient(1px 1px at 31% 29%,#fff 98%,transparent),
            radial-gradient(1px 1px at 46% 12%,#d9eaff 98%,transparent),
            radial-gradient(1.5px 1.5px at 59% 68%,#fff 98%,transparent),
            radial-gradient(1px 1px at 74% 24%,#fff 98%,transparent),
            radial-gradient(1px 1px at 87% 61%,#d9eaff 98%,transparent),
            radial-gradient(1px 1px at 94% 13%,#fff 98%,transparent);
          background-size:310px 260px;
          animation:nyi-starfield 21s ease both;
        }
        .nyi__stars:after {
          content:""; position:absolute; inset:-30%;
          background:radial-gradient(ellipse at 50% 50%,transparent 35%,rgba(0,0,0,.4) 100%);
        }
        .nyi__mist {
          opacity:0; background:
            radial-gradient(ellipse at 15% 65%,rgba(44,119,135,.19),transparent 35%),
            radial-gradient(ellipse at 85% 43%,rgba(126,91,62,.13),transparent 34%);
          filter:blur(24px); animation:nyi-mist 21s ease both;
        }
        .nyi__grain {
          opacity:.045; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E");
          mix-blend-mode:screen;
        }
        .nyi__scene { display:grid; place-items:center; text-align:center; }
        .nyi__eyebrow {
          position:absolute; top:12%; left:0; right:0; color:rgba(222,229,226,.58);
          font-size:clamp(9px,1.5vw,11px); letter-spacing:.42em; text-transform:uppercase;
          opacity:0; animation:nyi-eyebrow 21s ease both;
        }
        /* Scene 1 — a quiet world wakes up. */
        .nyi__opening {
          position:absolute; left:50%; top:50%; width:min(72vw,520px); aspect-ratio:1;
          transform:translate(-50%,-50%) scale(.55); opacity:0;
          border:1px solid rgba(166,205,208,.16); border-radius:50%;
          box-shadow:0 0 100px rgba(76,148,158,.08),inset 0 0 80px rgba(76,148,158,.05);
          animation:nyi-opening 21s ease both;
        }
        .nyi__opening:before,.nyi__opening:after {
          content:""; position:absolute; inset:9%; border:1px solid rgba(203,185,146,.17); border-radius:50%;
        }
        .nyi__opening:after { inset:23%; border-color:rgba(174,209,211,.13); }
        .nyi__opening-core {
          position:absolute; left:50%; top:50%; width:5px; height:5px; border-radius:50%;
          background:#fff1d2; box-shadow:0 0 24px 9px rgba(255,218,157,.75),0 0 90px 30px rgba(93,169,180,.2);
          transform:translate(-50%,-50%); animation:nyi-core 21s ease both;
        }
        .nyi__opening-copy {
          position:absolute; top:62%; left:0; right:0; padding:0 20px;
          font-size:clamp(13px,2.4vw,19px); font-weight:300; letter-spacing:.28em;
          color:rgba(238,235,224,.8); text-transform:uppercase;
          opacity:0; animation:nyi-opening-copy 21s ease both;
        }
        /* Scene 2 — light sweeps across the horizon. */
        .nyi__horizon {
          position:absolute; left:-25%; right:-25%; bottom:-38%; height:82%;
          border-radius:50%; opacity:0;
          background:radial-gradient(ellipse at 50% 0%,rgba(255,220,165,.88) 0%,rgba(99,174,184,.24) 10%,rgba(30,75,87,.08) 27%,transparent 61%);
          filter:blur(20px); animation:nyi-horizon 21s ease both;
        }
        .nyi__sunline {
          position:absolute; left:50%; bottom:22%; width:0; height:1px;
          background:linear-gradient(90deg,transparent,rgba(255,229,190,.9),transparent);
          box-shadow:0 0 24px 5px rgba(255,214,158,.28);
          transform:translateX(-50%); opacity:0; animation:nyi-sunline 21s ease both;
        }
        .nyi__rays {
          position:absolute; left:50%; bottom:21%; width:1px; height:1px;
          background:#fff1d4; border-radius:50%;
          box-shadow:0 0 25px 12px rgba(255,226,181,.8),0 0 130px 55px rgba(93,170,181,.2);
          opacity:0; animation:nyi-rays 21s cubic-bezier(.2,.7,.2,1) both;
        }
        /* Scene 3 — the year is assembled from light. */
        .nyi__year-wrap {
          position:absolute; left:0; right:0; top:32%; opacity:0;
          animation:nyi-year-wrap 21s ease both;
        }
        .nyi__year {
          font-size:clamp(5rem,19vw,12rem); line-height:.9; font-weight:200;
          letter-spacing:.13em; padding-left:.13em; color:#f3e5c9;
          text-shadow:0 0 35px rgba(230,194,139,.24),0 0 100px rgba(190,158,111,.13);
          transform:translateY(25px) scale(.92); filter:blur(13px);
          animation:nyi-year 21s cubic-bezier(.16,.7,.2,1) both;
        }
        .nyi__year-rule {
          width:0; height:1px; margin:clamp(18px,3vw,30px) auto 0;
          background:linear-gradient(90deg,transparent,#d9bd8e,transparent);
          animation:nyi-year-rule 21s ease both;
        }
        .nyi__year-caption {
          margin-top:17px; color:rgba(237,229,211,.68); font-size:clamp(9px,1.5vw,12px);
          letter-spacing:.48em; text-transform:uppercase; opacity:0;
          animation:nyi-year-caption 21s ease both;
        }
        /* Scene 4 — a monumental gateway rises out of the horizon. */
        .nyi__gateway {
          position:absolute; left:50%; bottom:-8%; width:min(1050px,112vw); height:67%;
          transform:translateX(-50%); opacity:0; perspective:1000px;
          animation:nyi-gateway 21s cubic-bezier(.16,.7,.2,1) both;
        }
        .nyi__gateway-outer {
          position:absolute; left:19%; right:19%; top:0; bottom:0;
          border:1px solid rgba(201,222,218,.42); border-bottom:0;
          border-radius:48% 48% 0 0 / 23% 23% 0 0;
          background:linear-gradient(180deg,rgba(168,207,208,.045),rgba(7,25,32,.16));
          box-shadow:0 0 40px rgba(117,192,198,.12),inset 0 0 70px rgba(117,192,198,.07);
        }
        .nyi__gateway-outer:before {
          content:""; position:absolute; inset:5% 5% 0;
          border:1px solid rgba(205,190,154,.25); border-bottom:0;
          border-radius:48% 48% 0 0 / 23% 23% 0 0;
        }
        .nyi__gateway-inner {
          position:absolute; left:34%; right:34%; top:17%; bottom:0;
          border:1px solid rgba(221,211,183,.42); border-bottom:0;
          border-radius:48% 48% 0 0 / 25% 25% 0 0;
          background:radial-gradient(ellipse at 50% 75%,rgba(255,228,181,.75),rgba(94,169,180,.27) 24%,rgba(5,18,26,.88) 69%);
          box-shadow:0 0 80px rgba(118,193,201,.22),inset 0 0 60px rgba(255,226,185,.1);
          transform:scaleY(.02); transform-origin:bottom;
          animation:nyi-gateway-inner 21s cubic-bezier(.16,.7,.2,1) both;
        }
        .nyi__gateway-inner:after {
          content:""; position:absolute; inset:0;
          background:linear-gradient(110deg,transparent 25%,rgba(255,255,255,.15) 48%,transparent 70%);
          transform:translateX(-100%); animation:nyi-portal-sheen 21s ease both;
        }
        .nyi__pillar {
          position:absolute; top:15%; bottom:0; width:1px;
          background:linear-gradient(transparent,rgba(215,228,220,.62));
          box-shadow:0 0 15px rgba(176,220,221,.3);
        }
        .nyi__pillar--left { left:27%; } .nyi__pillar--right { right:27%; }
        .nyi__floor {
          position:absolute; left:-8%; right:-8%; bottom:0; height:30%;
          transform:perspective(260px) rotateX(58deg); transform-origin:top;
          border-top:1px solid rgba(191,220,215,.24);
          background:repeating-linear-gradient(90deg,transparent 0 9%,rgba(176,211,207,.07) 9.1% 9.2%,transparent 9.3% 18%),
            linear-gradient(180deg,rgba(114,173,179,.12),transparent 70%);
        }
        .nyi__gateway-label {
          position:absolute; left:0; right:0; bottom:9%; opacity:0;
          color:rgba(234,232,218,.62); font-size:9px; letter-spacing:.42em;
          text-transform:uppercase; animation:nyi-gateway-label 21s ease both;
        }
        /* Scene 5 — the HyeSpace identity resolves inside the portal. */
        .nyi__brand {
          position:absolute; z-index:4; left:0; right:0; bottom:13%;
          display:flex; flex-direction:column; align-items:center; gap:13px;
          opacity:0; transform:translateY(18px); animation:nyi-brand 21s ease both;
        }
        .nyi__brand-name {
          position:relative; font-size:clamp(2rem,7vw,4.2rem); line-height:1;
          font-weight:650; letter-spacing:-.065em; color:#f7f3e9;
          text-shadow:0 0 35px rgba(226,205,166,.18);
        }
        .nyi__brand-name:after {
          content:""; position:absolute; left:-15%; right:-15%; top:50%; height:1px;
          background:linear-gradient(90deg,transparent,rgba(255,244,218,.9),transparent);
          box-shadow:0 0 15px rgba(255,225,174,.7); transform:scaleX(0);
          animation:nyi-brand-scan 21s ease both;
        }
        .nyi__brand-line {
          width:0; height:1px; background:linear-gradient(90deg,transparent,#d8bb88,transparent);
          box-shadow:0 0 12px rgba(216,185,129,.65); animation:nyi-brand-line 21s ease both;
        }
        .nyi__brand-tag {
          color:rgba(239,235,225,.7); font-size:clamp(9px,1.4vw,11px);
          letter-spacing:.38em; text-transform:uppercase; opacity:0;
          animation:nyi-brand-tag 21s ease both;
        }
        .nyi__final-glow {
          position:absolute; left:50%; top:52%; width:10px; height:10px; border-radius:50%;
          background:#fff0d0; box-shadow:0 0 90px 35px rgba(255,222,170,.15);
          opacity:0; animation:nyi-final-glow 21s ease both;
        }
        .nyi__skip {
          position:absolute; z-index:10; right:20px; bottom:18px;
          border:1px solid rgba(255,255,255,.2); border-radius:30px;
          padding:10px 15px; color:rgba(255,255,255,.72); background:rgba(0,0,0,.22);
          font:inherit; font-size:10px; letter-spacing:.14em; text-transform:uppercase;
          cursor:pointer; backdrop-filter:blur(10px); transition:background .2s,border-color .2s,color .2s;
        }
        .nyi__skip:hover { color:#fff; background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.45); }
        .nyi__progress {
          position:absolute; z-index:8; left:0; right:0; bottom:0; height:2px;
          background:rgba(255,255,255,.07); overflow:hidden;
        }
        .nyi__progress:after {
          content:""; display:block; height:100%; width:100%; transform:scaleX(0); transform-origin:left;
          background:linear-gradient(90deg,#6ca5aa,#d9bd8e,#fff0d2);
          animation:nyi-progress 21s linear both;
        }

        @keyframes nyi-base { 0%,100%{transform:scale(1)} 50%{transform:scale(1.07)} }
        @keyframes nyi-starfield { 0%{opacity:0;transform:scale(1.08)} 8%,78%{opacity:.72} 100%{opacity:.25;transform:scale(1.18)} }
        @keyframes nyi-mist { 0%,8%{opacity:0;transform:scale(.8)} 22%,75%{opacity:1;transform:scale(1.12)} 100%{opacity:.2;transform:scale(1.2)} }
        @keyframes nyi-eyebrow { 0%,4%{opacity:0;transform:translateY(-8px)} 9%,22%{opacity:1;transform:none} 27%,100%{opacity:0} }
        @keyframes nyi-opening { 0%,3%{opacity:0;transform:translate(-50%,-50%) scale(.55) rotate(-18deg)} 9%,20%{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0)} 27%,100%{opacity:0;transform:translate(-50%,-50%) scale(1.35) rotate(12deg)} }
        @keyframes nyi-core { 0%,5%{opacity:0;transform:translate(-50%,-50%) scale(.1)} 12%,22%{opacity:1;transform:translate(-50%,-50%) scale(1.4)} 30%,100%{opacity:0;transform:translate(-50%,-50%) scale(9)} }
        @keyframes nyi-opening-copy { 0%,8%{opacity:0;letter-spacing:.5em} 13%,22%{opacity:1;letter-spacing:.28em} 27%,100%{opacity:0;letter-spacing:.5em} }
        @keyframes nyi-horizon { 0%,20%{opacity:0;transform:scale(.65)} 29%,45%{opacity:1;transform:scale(1.15)} 53%,100%{opacity:0;transform:scale(1.4)} }
        @keyframes nyi-sunline { 0%,22%{opacity:0;width:0} 31%,45%{opacity:1;width:75vw} 52%,100%{opacity:0;width:95vw} }
        @keyframes nyi-rays { 0%,25%{opacity:0;transform:scale(.1)} 33%{opacity:1} 44%,100%{opacity:0;transform:scale(55)} }
        @keyframes nyi-year-wrap { 0%,39%{opacity:0} 43%,61%{opacity:1} 68%,100%{opacity:0} }
        @keyframes nyi-year { 0%,40%{opacity:0;transform:translateY(25px) scale(.92);filter:blur(13px)} 47%,59%{opacity:1;transform:none;filter:blur(0)} 68%,100%{opacity:0;transform:translateY(-28px) scale(1.04);filter:blur(8px)} }
        @keyframes nyi-year-rule { 0%,45%{width:0;opacity:0} 52%,60%{width:clamp(100px,20vw,220px);opacity:1} 67%,100%{width:0;opacity:0} }
        @keyframes nyi-year-caption { 0%,48%{opacity:0;transform:translateY(8px)} 53%,60%{opacity:1;transform:none} 67%,100%{opacity:0} }
        @keyframes nyi-gateway { 0%,60%{opacity:0;transform:translateX(-50%) translateY(60px) scale(.78)} 70%,88%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)} 100%{opacity:1;transform:translateX(-50%) scale(1.06)} }
        @keyframes nyi-gateway-inner { 0%,66%{transform:scaleY(.02)} 79%,100%{transform:scaleY(1)} }
        @keyframes nyi-portal-sheen { 0%,76%{transform:translateX(-100%)} 91%,100%{transform:translateX(100%)} }
        @keyframes nyi-gateway-label { 0%,77%{opacity:0;transform:translateY(8px)} 84%,91%{opacity:1;transform:none} 100%{opacity:0} }
        @keyframes nyi-brand { 0%,83%{opacity:0;transform:translateY(18px);filter:blur(8px)} 91%,100%{opacity:1;transform:none;filter:blur(0)} }
        @keyframes nyi-brand-scan { 0%,88%{transform:scaleX(0)} 96%,100%{transform:scaleX(1)} }
        @keyframes nyi-brand-line { 0%,89%{width:0} 96%,100%{width:48px} }
        @keyframes nyi-brand-tag { 0%,92%{opacity:0;transform:translateY(6px)} 98%,100%{opacity:1;transform:none} }
        @keyframes nyi-final-glow { 0%,85%{opacity:0;transform:scale(.1)} 94%,100%{opacity:1;transform:scale(1)} }
        @keyframes nyi-progress { to{transform:scaleX(1)} }

        @media(max-width:600px) {
          .nyi__eyebrow { top:10%; letter-spacing:.3em; }
          .nyi__opening { width:92vw; }
          .nyi__opening-copy { top:65%; font-size:11px; letter-spacing:.2em; }
          .nyi__gateway { width:142vw; height:52%; bottom:5%; }
          .nyi__gateway-label { bottom:7%; letter-spacing:.28em; }
          .nyi__brand { bottom:17%; gap:11px; }
          .nyi__brand-tag { letter-spacing:.25em; }
          .nyi__skip { right:12px; bottom:12px; padding:9px 12px; }
        }
        @media(max-height:600px) {
          .nyi__gateway { height:75%; }
          .nyi__brand { bottom:9%; }
          .nyi__year-wrap { top:25%; }
          .nyi__eyebrow { top:7%; }
        }
      `}</style>

      <div className="nyi__base" />
      <div className="nyi__stars" />
      <div className="nyi__mist" />
      <div className="nyi__grain" />

      <div className="nyi__scene" aria-hidden="true">
        <div className="nyi__eyebrow">A moment between worlds</div>
        <div className="nyi__opening"><div className="nyi__opening-core" /></div>
        <div className="nyi__opening-copy">The future is not waiting</div>
      </div>

      <div className="nyi__horizon" />
      <div className="nyi__sunline" />
      <div className="nyi__rays" />

      <div className="nyi__year-wrap" aria-hidden="true">
        <div className="nyi__year">2027</div>
        <div className="nyi__year-rule" />
        <div className="nyi__year-caption">Make room for what comes next</div>
      </div>

      <div className="nyi__gateway" aria-hidden="true">
        <div className="nyi__gateway-outer" />
        <div className="nyi__gateway-inner" />
        <div className="nyi__pillar nyi__pillar--left" />
        <div className="nyi__pillar nyi__pillar--right" />
        <div className="nyi__floor" />
        <div className="nyi__gateway-label">Step into a new dimension</div>
      </div>

      <div className="nyi__final-glow" />
      <div className="nyi__brand">
        <div className="nyi__brand-name">HyeSpace</div>
        <div className="nyi__brand-line" />
        <div className="nyi__brand-tag">Your apps. One space.</div>
      </div>

      <button className="nyi__skip" type="button" onClick={skip}>Skip intro</button>
      <div className="nyi__progress" aria-hidden="true" />
    </section>
  );
};

export default NewYearIntro;
