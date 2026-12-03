import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { developer } from "../data/apps";
import ErrorBoundary from "../components/ErrorBoundary";

const liveProjects = [
  { name: "HyeLearner Foundation", mark: "HF", category: "Education", description: "A learning platform built around structured lessons, practice and tools that help learners develop strong foundations.", url: "https://hyelearner-foundation.vercel.app", doc: "hyelearner", status: "Live product" },
  { name: "Craxxus", mark: "CX", category: "Local AI · Developer tools", description: "A locally run development agent equipped with tools, task-specific workflows and memory retrieval to support practical developer work.", doc: "craxxus", status: "Live project" },
  { name: "Hye Arcade", mark: "HA", category: "Gaming", description: "A gaming platform with a collection of playable experiences and connected play features, built with an emphasis on efficient architecture.", doc: "hyearcade", status: "Live product" },
  { name: "DevsLibrary", mark: "DL", category: "Developer education", description: "A programming learning library combining in-depth books, practical practice and a focus on building the mental models needed for real development.", doc: "devslibrary", status: "Live project" },
  { name: "Hyecode", mark: "HC", category: "Developer tools", description: "A coding and development environment designed to make practical programming tools accessible.", url: "https://hyecode.vercel.app", doc: "hyecode", status: "Live product" },
  { name: "HYE Terminal", mark: "HT", category: "Developer tools", description: "A mobile-oriented terminal environment built as part of the wider Hyesent developer-tool ecosystem.", url: "https://hye-terminal.vercel.app", doc: "hye-terminal", status: "Live project" },
  { name: "Zephye", mark: "Z", category: "Weather & environment", description: "Weather and environmental intelligence designed to make changing conditions easier to understand and act on.", url: "https://zephye.vercel.app", doc: "zephye", status: "Live product" },
  { name: "Discypln", mark: "D", category: "Productivity", description: "An independent Hyesent product. More details about its purpose and feature set will be added here.", url: "https://discypln.vercel.app", doc: "discypln", status: "Live product" },
  { name: "Hyescriptures", mark: "HS", category: "Scripture & community", description: "A Bible-focused digital experience bringing together reading, study, devotion, media and community features.", url: "https://hye-scriptures.vercel.app", doc: "hyescriptures", status: "Live product" },
  { name: "Hyezen", mark: "HZ", category: "Digital product", description: "An independent Hyesent product. Its detailed description can be added once its positioning is defined for the public portfolio.", url: "https://hyezen.vercel.app", doc: "hyezen", status: "Live product" },
];

const inDevelopment = [
  { mark: "HC", name: "HyeLearner Campus", category: "Campus platform", description: "The architecture and planning are complete. Implementation is the next stage.", status: "Ready to begin" },
  { mark: "CT", name: "Cultiva", category: "Agriculture · Digital twin", description: "A farm-twin concept exploring digital representations and management of agricultural operations.", status: "Architecture / planning" },
  { mark: "FV", name: "HyeFvs", category: "Media technology", description: "A planned toolkit for consent-based face and voice transformation.", status: "Architecture / planning" },
  { mark: "FX", name: "Frexpress (working name)", category: "Social platform", description: "A social application currently being developed, with its own approach to feeds, conversations and interaction.", status: "In development" },
  { mark: "SP", name: "Sprag", category: "Information discovery", description: "A planned product focused on fetching and working with advertising content from social platforms.", status: "Architecture / planning" },
];

const NetworkCanvas = ({ forceMotion = false }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    // Canvas is a progressive visual enhancement: a graphics failure must never
    // prevent the portfolio itself from rendering.
    let ctx;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return undefined;
    }
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let raf = 0;
    let disposed = false;
    let observer = null;
    let nodes = [];
    let failed = false;
    const reducedMotion = !forceMotion && Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );

    const stopAfterCanvasError = (error) => {
      if (failed || disposed) return;
      failed = true;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      if (canvas) canvas.style.display = "none";
      console.error("[MeetTheDevsPage] Network canvas stopped; portfolio remains available.", error);
    };

    const draw = () => {
      if (disposed || failed || !ctx) return;
      try {
        ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          const linkDistance = Math.min(170, Math.max(138, width * 0.39));
          if (distance < linkDistance) {
            ctx.strokeStyle = `rgba(125, 187, 255, ${(1 - distance / linkDistance) * 0.28})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(166, 211, 255, .88)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 1.08, 0, Math.PI * 2);
        ctx.fill();
      }
      } catch (error) {
        stopAfterCanvasError(error);
      }
    };

    const tick = () => {
      if (disposed || failed) return;
      try {
        if (!reducedMotion) {
          for (const node of nodes) {
            node.x += node.vx;
            node.y += node.vy;
            if (node.x < -10 || node.x > width + 10) node.vx *= -1;
            if (node.y < -10 || node.y > height + 10) node.vy *= -1;
          }
        }
        draw();
        if (!reducedMotion && !failed) raf = window.requestAnimationFrame(tick);
      } catch (error) {
        stopAfterCanvasError(error);
      }
    };

    let resizeRaf = 0;
    const resizeNow = () => {
      if (disposed || failed) return;
      try {
        const rect = canvas.parentElement?.getBoundingClientRect() || canvas.getBoundingClientRect();
        const nextWidth = Math.max(1, rect.width || window.innerWidth);
        const nextHeight = Math.max(1, rect.height || window.innerHeight);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
        const pixelWidth = Math.max(1, Math.round(nextWidth * dpr));
        const pixelHeight = Math.max(1, Math.round(nextHeight * dpr));

        const changed = nextWidth !== width || nextHeight !== height ||
          canvas.width !== pixelWidth || canvas.height !== pixelHeight;
        width = nextWidth;
        height = nextHeight;

        // Assign intrinsic canvas dimensions only when the backing store really changes.
        // This avoids needless layout/paint work during mobile viewport changes.
        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (changed || nodes.length === 0) {
          const areaBasedCount = Math.floor((width * height) / 4300);
          const count = Math.max(62, Math.min(158, areaBasedCount));
          if (nodes.length) {
            nodes.forEach(node => {
              node.x = Math.min(width, Math.max(0, node.x));
              node.y = Math.min(height, Math.max(0, node.y));
            });
          } else {
            nodes = Array.from({ length: count }, () => ({
              x: Math.random() * width,
              y: Math.random() * height,
              vx: (Math.random() - 0.5) * 0.25,
              vy: (Math.random() - 0.5) * 0.25,
              r: Math.random() * 1.55 + 0.65,
            }));
          }
        }
        draw();
      } catch (error) {
        stopAfterCanvasError(error);
      }
    };
    const scheduleResize = () => {
      if (disposed || failed || resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        resizeNow();
      });
    };

    try {
      resizeNow();
      // Use the viewport resize event instead of observing the canvas itself.
      // Canvas backing-store updates therefore cannot trigger an observer loop.
      window.addEventListener("resize", scheduleResize, { passive: true });
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", scheduleResize, { passive: true });
      }
      if (!reducedMotion) raf = window.requestAnimationFrame(tick);
    } catch (error) {
      // Keep the page usable if an older WebView lacks a canvas/observer feature.
      if (import.meta.env?.DEV) console.warn("Meet the Devs background animation unavailable:", error);
    }

    return () => {
      disposed = true;
      if (raf) window.cancelAnimationFrame(raf);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      observer?.disconnect();
      window.removeEventListener("resize", scheduleResize);
      window.visualViewport?.removeEventListener("resize", scheduleResize);
    };
  }, [forceMotion]);

  return <canvas className="dev-network-canvas" ref={canvasRef} aria-hidden="true" />;
};

const ProjectCard = ({ project }) => (
  <article className="dev-project-card">
    <div className="dev-project-top"><span className="dev-project-mark">{project.mark}</span><span className="dev-project-status">{project.status}</span></div>
    <span className="dev-project-category">{project.category}</span>
    <h3>{project.name}</h3>
    <p>{project.description}</p>
    <div className="dev-project-links">
      {project.url && <a href={project.url} target="_blank" rel="noreferrer">Explore project ↗</a>}
      <Link to={`/documentation?doc=${project.doc}`}>Read dossier ↗</Link>
    </div>
  </article>
);

const MeetTheDevsPageContent = () => {
  const [introVisible, setIntroVisible] = useState(true);
  useEffect(() => {
    const timeout = window.setTimeout(() => setIntroVisible(false), 5000);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
  <div className="meet-devs-page">
    {introVisible && <div className="devs-intro-screen" aria-hidden="true">
      <NetworkCanvas forceMotion />
    </div>}
    <section className="devs-hero">
      <NetworkCanvas />
      <div className="devs-hero-inner">
        <div
          className="devs-portrait-ring"
          style={{
            width: "clamp(119px, 12vw, 142px)",
            height: "clamp(119px, 12vw, 142px)",
            margin: "0 auto 27px",
            padding: "4px",
            borderRadius: "50%",
            background: "linear-gradient(145deg, #aad3ff, rgba(75,125,183,.24) 48%, #aad3ff)",
            boxShadow: "0 0 0 8px rgba(121,174,232,.035), 0 14px 65px rgba(42,112,188,.19)",
          }}
        >
          <div className="devs-avatar" style={{ width: "100%", height: "100%", borderRadius: "50%" }}>MH</div>
        </div>
        <h1>Micheal Hyacinth</h1>
        <a className="devs-domain" href={developer.socials.website} target="_blank" rel="noreferrer">hyesent.dev ↗</a>
        <p className="devs-roleline">System Architect · Agentic AI Engineer · Product Engineer · Indie Game Developer · Solo Founder</p>
        <p className="devs-hero-description">I identify problems, imagine different ways to solve them, and build products from the ground up — with a focus on originality, efficiency and making useful technology accessible.</p>
        <div className="devs-hero-actions"><a href="#portfolio" className="btn btn-primary">Explore the portfolio</a><Link to="/documentation" className="btn btn-outline">Browse documentation</Link></div>
      </div>
    </section>

    <section className="devs-section devs-story-section">
      <div className="devs-section-label">THE PERSON BEHIND THE WORK</div>
      <div className="devs-story-grid"><h2>Curiosity came first.<br /><em>Building came next.</em></h2><div className="devs-copy">
        <p>My interest in technology began years before I had the opportunity to work with it. As a child, I was fascinated by how things worked — from Bluetooth and touchscreens to video games and the systems behind everyday technology. I wanted to become a game developer long before I had ever touched a laptop.</p>
        <p>I explored different interests as I grew older, including cybersecurity, but software development eventually became the place where my curiosity and creativity came together. I started learning HTML and CSS through books and whatever access to technology I could find.</p>
        <p>When I finally got my first laptop in February 2026, I already had years of questions and ideas waiting to be explored. I began building immediately. I learned React by making things, moved into TypeScript and Vite, explored game development and developer tools, then expanded into mobile engineering with Kotlin and Java and backend development with Python.</p>
        <p>I wasn't trying to collect languages; I wanted a focused set of technologies that would let me understand and build across the major layers of a system. That path also led me into AI. I began developing Craxxus, a local agent with tools, task-specific workflows and memory retrieval, exploring how locally hosted systems could give developers more capable assistance.</p>
        <p>My early pace was intense. There were periods when I spent several days coding with almost no sleep, sometimes getting only a couple of hours before returning to work. I put enormous effort into bringing my ideas to life, and learned that building sustainably matters just as much as building ambitiously.</p>
        <p>Today, I remain driven by the same curiosity that started this journey: the belief that technology still has enormous room for discovery, and that there are many meaningful problems left to solve.</p>
      </div></div>
    </section>

    <section className="devs-section devs-portfolio-section" id="portfolio">
      <div className="devs-section-label">PRODUCTS & ENGINEERING</div>
      <div className="devs-section-heading"><h2>A portfolio of <em>independent ideas.</em></h2><p>A growing collection of products built to solve different problems, serve different audiences and explore different possibilities.</p></div>
      <div className="devs-subheading"><span>LIVE PRODUCTS</span><small>Available projects · {liveProjects.length}</small></div>
      <div className="dev-project-grid">{liveProjects.map((project) => <ProjectCard key={project.name} project={project} />)}</div>
      <div className="devs-subheading devs-development-heading"><span>IN DEVELOPMENT & ARCHITECTURE</span><small>Future builds · {inDevelopment.length}</small></div>
      <div className="dev-project-grid dev-project-grid-development">{inDevelopment.map((project) => <article className="dev-project-card dev-project-card-muted" key={project.name}><div className="dev-project-top"><span className="dev-project-mark">{project.mark}</span><span className="dev-project-status">{project.status}</span></div><span className="dev-project-category">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p></article>)}</div>
      <p className="devs-portfolio-footnote">The portfolio includes live products as well as projects at different stages of development. Status labels are included to make that distinction clear. A portfolio project is not necessarily a downloadable HyeSpace store app.</p>
    </section>

    <section className="devs-section devs-method-section"><div className="devs-section-label">HOW I BUILD</div><div className="devs-story-grid"><h2>Different thinking.<br /><em>Efficient engineering.</em></h2><div className="devs-copy"><p>I believe good engineering is not simply about making something work. It is about discovering better ways to make it work. I challenge conventional approaches, explore different architectures and design systems around the actual needs of their users.</p><p>I focus on efficiency without reducing quality, and I want to understand the systems I build from top to bottom — from the overall architecture to the underlying implementation.</p><p>That philosophy takes different forms across my work. Hye Arcade uses a text-based approach to support complex game experiences efficiently. My developer tools keep essential capabilities accessible, with assistance and AI support available without making the entire experience dependent on a subscription. DevsLibrary goes beyond teaching syntax: it combines learning and practice to help people develop the mental models needed to become capable builders.</p><p>I also think as a business owner. Products have real operating costs, and a sustainable company needs a way to cover them. When subscriptions are necessary, I prefer pricing that is as accessible as possible while still supporting continued operation and development.</p></div></div></section>

    <section className="devs-section devs-company-section"><div className="devs-section-label">THE COMPANY BEHIND THE PRODUCTS</div><div className="devs-section-heading"><h2>Hyesent: products, engineering <em>and research.</em></h2><p>Hyesent is an independent technology company that I founded and build as a solo founder. It is intended to own and develop multiple independent products, each with its own purpose, audience and identity.</p><p>Hyesent is built around three equally important pillars: creating products that solve real problems; engineering original systems, architectures and technology; and researching possibilities that push beyond today's technological boundaries.</p><p>The ambition is to build useful products that people can rely on while also investigating what technology could become next. I want innovation to be accessible beyond wealthy individuals and organizations, not reserved for people who can afford the most expensive tools.</p></div><div className="devs-pillars"><article><span>01</span><h3>Products</h3><p>Independent products with clear purposes and real users.</p></article><article><span>02</span><h3>Engineering</h3><p>Original architectures and systems built with technical depth.</p></article><article><span>03</span><h3>Research</h3><p>Exploring emerging possibilities and unanswered technological questions.</p></article></div></section>

    <section className="devs-section devs-research-section"><div className="devs-section-label">LOOKING FURTHER AHEAD</div><div className="devs-story-grid"><h2>Exploring what comes <em>after today's interfaces.</em></h2><div className="devs-copy"><p>One of my long-term interests is the future of artificial intelligence and human-computer interaction. I am particularly interested in whether brain-computer interfaces could eventually allow people to communicate with highly personalized AI assistants through brain signals.</p><p>I imagine possible applications in accessibility and emergency communication, including circumstances where someone cannot use speech or conventional physical input. This is an early research ambition, not a developed capability. It would require substantial scientific work and careful attention to safety, privacy, consent and ethical use.</p><p>More broadly, I want to help solve problems that technology can meaningfully address and make the resulting tools useful and accessible to as many people as possible.</p></div></div></section>

    <section className="devs-motto-section"><span>A SIMPLE BELIEF</span><h2>Just love what you do.</h2></section>
    <section className="devs-dossier-cta"><div><span className="devs-section-label">THE ENGINEERING GOES DEEPER</span><h2>Explore the work behind the products.</h2><p>Read the project documentation for a closer look at technical decisions, architecture, product direction and the systems being built across Hyesent.</p><div className="devs-dossier-tags"><span>Project reports</span><span>Technical architecture</span><span>Product portfolio</span><span>Research direction</span></div></div><Link to="/documentation" className="btn btn-primary">Explore documentation ↗</Link></section>

    <section className="devs-contact-section" aria-label="Contact and social profiles">
  <p className="devs-contact-label">CONTACT & PROFILES</p>
  <nav className="devs-contact-dock" aria-label="Social and contact links">
    <a className="devs-contact-icon" href="https://wa.me/2347072208207" aria-label="WhatsApp" title="WhatsApp">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.2L3 20l1.1-4.9A8.2 8.2 0 1 1 20.2 11.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.4-2.2-3.5-.2-.9.1-1.8.5-2.6Z" fill="currentColor"/></svg>
    </a>
    <a className="devs-contact-icon" href="https://github.com/hyesent" aria-label="GitHub" title="GitHub">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.02c-3.1.68-3.76-1.31-3.76-1.31-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.27-2.6 5.21-5.08 5.48.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z"/></svg>
    </a>
    <a className="devs-contact-icon" href="https://x.com/hyesent_1" aria-label="X" title="X">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.35L5.62 22H2.5l7.25-8.29L1.8 2h6.4l4.43 6.7L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.42L17.8 20Z"/></svg>
    </a>
    <a className="devs-contact-icon gmail" href="mailto: hyacinthmichael36@gmail.com" aria-label="Gmail" title="Gmail">
      <svg viewBox="0 0 24 20" fill="none" aria-hidden="true"><path d="M2.2 17.7V3.1c0-1.1 1.3-1.7 2.2-1l7.6 5.8 7.6-5.8c.9-.7 2.2-.1 2.2 1v14.6h-4V6.1L12 10.5 6.2 6.1v11.6h-4Z" fill="#4285F4"/><path d="M2.2 3.1c0-1.1 1.3-1.7 2.2-1l1.8 1.4v14.2h-4V3.1Z" fill="#34A853"/><path d="m18 3.5 1.6-1.2c.9-.7 2.2-.1 2.2 1v14.4h-4V3.5Z" fill="#EA4335"/><path d="m4.4 2.1 7.6 5.8 7.6-5.8c.9-.7 2.2-.1 2.2 1v.5L12 10.5 2.2 3.6v-.5c0-1.1 1.3-1.7 2.2-1Z" fill="#C5221F"/></svg>
    </a>
  </nav>
</section>
    <footer className="devs-footer"><span><strong>HYESENT</strong> · An independent digital ecosystem</span><span>Built with intention.</span></footer>
  </div>
  );
};

const MeetTheDevsPage = () => (
  <ErrorBoundary name="Meet the Devs content">
    <MeetTheDevsPageContent />
  </ErrorBoundary>
);

export default MeetTheDevsPage;
