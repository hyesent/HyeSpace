import { useEffect, useState } from "react";

/**
 * New-year brand film shown immediately after the regular HyeSpace loader.
 * The sequence is intentionally self-contained: no remote assets or video
 * downloads are required, so it remains reliable on slower connections.
 */
const NewYearIntro = ({ onComplete, duration = 12500 }) => {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const exit = window.setTimeout(() => setLeaving(true), duration - 700);
    const done = window.setTimeout(() => onComplete?.(), duration);
    return () => {
      window.clearTimeout(exit);
      window.clearTimeout(done);
    };
  }, [duration, onComplete]);

  return (
    <section className={`nyi ${leaving ? "nyi--leaving" : ""}`} aria-label="HyeSpace New Year introduction">
      <style>{`
        .nyi {
          position: fixed; inset: 0; z-index: 100000;
          overflow: hidden; isolation: isolate;
          display: grid; place-items: center;
          color: #f7f5ef; background: #030609;
          font-family: inherit; opacity: 1;
          transition: opacity .7s ease, transform .7s ease;
        }
        .nyi--leaving { opacity: 0; transform: scale(1.025); pointer-events: none; }
        .nyi__sky {
          position:absolute; inset:0;
          background:
            radial-gradient(ellipse at 50% 78%, rgba(35,111,135,.25), transparent 38%),
            radial-gradient(ellipse at 50% 105%, rgba(198,151,82,.2), transparent 48%),
            linear-gradient(180deg,#020407 0%,#07111a 62%,#080b0e 100%);
          animation: nyi-sky 12.5s ease both;
        }
        .nyi__stars, .nyi__stars:before, .nyi__stars:after {
          position:absolute; inset:0; content:""; pointer-events:none;
          background-image: radial-gradient(1px 1px at 12% 22%,#fff 98%,transparent),
            radial-gradient(1px 1px at 76% 18%,#b9d9e8 98%,transparent),
            radial-gradient(1.5px 1.5px at 43% 34%,#fff 98%,transparent),
            radial-gradient(1px 1px at 88% 48%,#fff 98%,transparent),
            radial-gradient(1px 1px at 24% 61%,#b9d9e8 98%,transparent),
            radial-gradient(1px 1px at 64% 72%,#fff 98%,transparent);
          opacity:.0; animation: nyi-stars 3s ease 1s forwards;
        }
        .nyi__stars:before { transform:scale(1.4); opacity:.5; animation:nyi-drift 12s linear infinite; }
        .nyi__horizon {
          position:absolute; left:-20%; right:-20%; bottom:-33%;
          height:66%; border-radius:50%;
          background:radial-gradient(ellipse at 50% 0%,rgba(222,181,119,.75),rgba(67,117,131,.2) 12%,transparent 55%);
          filter:blur(24px); opacity:0;
          animation:nyi-horizon 5s ease 1s forwards;
        }
        .nyi__beam {
          position:absolute; left:50%; top:53%; width:1px; height:1px;
          border-radius:50%; background:#fff4d8;
          box-shadow:0 0 30px 12px rgba(255,222,164,.8),0 0 130px 55px rgba(216,166,96,.22);
          animation:nyi-awaken 4s cubic-bezier(.2,.7,.2,1) 1.2s forwards;
        }
        .nyi__year {
          position:absolute; top:34%; left:0; right:0; text-align:center;
          font-size:clamp(4.5rem,15vw,10rem); line-height:1;
          letter-spacing:.12em; font-weight:200; padding-left:.12em;
          color:#f2dfbd;
          text-shadow:0 0 35px rgba(226,188,128,.22);
          opacity:0; transform:translateY(22px) scale(.96);
          animation:nyi-year 3.2s cubic-bezier(.2,.7,.2,1) 3.2s forwards;
        }
        .nyi__message {
          position:absolute; top:calc(34% + clamp(5rem,15vw,10.5rem)); left:0; right:0;
          text-align:center; font-size:clamp(.58rem,1.6vw,.78rem);
          letter-spacing:.42em; text-transform:uppercase; color:rgba(238,229,211,.7);
          opacity:0; animation:nyi-message 2.5s ease 4.2s forwards;
        }
        .nyi__architecture {
          position:absolute; left:50%; bottom:-8%; width:min(88vw,1050px); height:58%;
          transform:translateX(-50%) perspective(900px) rotateX(7deg) scale(.82);
          opacity:0; animation:nyi-architecture 4.2s cubic-bezier(.16,.7,.2,1) 6.1s forwards;
        }
        .nyi__arch-frame {
          position:absolute; left:20%; right:20%; top:2%; bottom:0;
          border:1px solid rgba(205,221,222,.48);
          border-bottom:0; border-radius:48% 48% 0 0 / 26% 26% 0 0;
          box-shadow:0 0 35px rgba(121,195,211,.12), inset 0 0 45px rgba(121,195,211,.08);
          background:linear-gradient(180deg,rgba(170,207,216,.06),rgba(13,35,43,.16));
        }
        .nyi__arch-frame:before, .nyi__arch-frame:after {
          content:""; position:absolute; top:8%; bottom:0; width:1px;
          background:linear-gradient(transparent,rgba(218,231,228,.55));
        }
        .nyi__arch-frame:before { left:24%; } .nyi__arch-frame:after { right:24%; }
        .nyi__portal {
          position:absolute; left:34%; right:34%; top:18%; bottom:0;
          background:radial-gradient(ellipse at 50% 65%,rgba(255,231,185,.9),rgba(100,176,194,.35) 22%,rgba(5,19,25,.75) 68%);
          box-shadow:0 0 65px rgba(121,197,210,.25);
          transform:scaleY(.04); transform-origin:bottom;
          animation:nyi-portal 2.8s cubic-bezier(.16,.7,.2,1) 8.2s forwards;
        }
        .nyi__floor {
          position:absolute; left:0; right:0; bottom:0; height:35%;
          background:linear-gradient(180deg,transparent,rgba(130,177,185,.08));
          border-top:1px solid rgba(205,221,222,.2);
          transform:perspective(250px) rotateX(54deg); transform-origin:top;
        }
        .nyi__brand {
          position:absolute; z-index:3; left:0; right:0; bottom:12%;
          display:flex; flex-direction:column; align-items:center; gap:13px;
          opacity:0; transform:translateY(15px);
          animation:nyi-brand 2s ease 9.9s forwards;
        }
        .nyi__brand-name { font-size:clamp(1.65rem,5vw,3rem); font-weight:650; letter-spacing:-.055em; }
        .nyi__brand-line { width:42px; height:1px; background:#d8b981; box-shadow:0 0 12px #d8b981; }
        .nyi__brand-tag { color:rgba(239,235,225,.65); font-size:.65rem; letter-spacing:.34em; text-transform:uppercase; }
        .nyi__skip {
          position:absolute; z-index:5; right:22px; bottom:20px;
          border:1px solid rgba(255,255,255,.2); border-radius:30px;
          padding:9px 14px; color:rgba(255,255,255,.72); background:rgba(0,0,0,.2);
          font:inherit; font-size:11px; letter-spacing:.12em; text-transform:uppercase;
          cursor:pointer; backdrop-filter:blur(8px);
        }
        @keyframes nyi-sky { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
        @keyframes nyi-stars { to{opacity:.7} }
        @keyframes nyi-drift { to{transform:scale(1.4) translateY(-12px)} }
        @keyframes nyi-horizon { 0%{opacity:0;transform:scale(.7)} 100%{opacity:1;transform:scale(1.15)} }
        @keyframes nyi-awaken { 0%{opacity:0;transform:scale(.1)} 35%{opacity:1} 100%{opacity:.0;transform:scale(42)} }
        @keyframes nyi-year { 0%{opacity:0;transform:translateY(22px) scale(.96);filter:blur(12px)} 25%,72%{opacity:1;transform:none;filter:blur(0)} 100%{opacity:0;transform:translateY(-18px);filter:blur(4px)} }
        @keyframes nyi-message { 0%{opacity:0;letter-spacing:.7em} 25%,75%{opacity:1;letter-spacing:.42em} 100%{opacity:0} }
        @keyframes nyi-architecture { 0%{opacity:0;transform:translateX(-50%) perspective(900px) rotateX(7deg) scale(.72)} 35%,100%{opacity:1;transform:translateX(-50%) perspective(900px) rotateX(7deg) scale(1)} }
        @keyframes nyi-portal { to{transform:scaleY(1)} }
        @keyframes nyi-brand { to{opacity:1;transform:translateY(0)} }
        @media(max-width:600px) {
          .nyi__architecture { width:125vw; height:48%; bottom:2%; }
          .nyi__brand { bottom:16%; }
          .nyi__message { letter-spacing:.25em; }
          .nyi__skip { right:14px; bottom:14px; }
        }
        @media(prefers-reduced-motion:reduce) {
          .nyi *, .nyi *:before, .nyi *:after { animation-duration:.01ms!important; animation-delay:0ms!important; }
          .nyi__year,.nyi__message,.nyi__architecture,.nyi__brand { opacity:1; transform:none; }
        }
      `}</style>
      <div className="nyi__sky" />
      <div className="nyi__stars" />
      <div className="nyi__horizon" />
      <div className="nyi__beam" />
      <div className="nyi__year">2027</div>
      <div className="nyi__message">A new chapter begins</div>
      <div className="nyi__architecture" aria-hidden="true">
        <div className="nyi__arch-frame" />
        <div className="nyi__portal" />
        <div className="nyi__floor" />
      </div>
      <div className="nyi__brand">
        <div className="nyi__brand-name">HyeSpace</div>
        <div className="nyi__brand-line" />
        <div className="nyi__brand-tag">Your apps. One space.</div>
      </div>
      <button className="nyi__skip" type="button" onClick={() => onComplete?.()}>Skip intro</button>
    </section>
  );
};

export default NewYearIntro;
