import { useRef, useEffect, useState, Suspense, lazy, useId } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowRight, Globe2, Cpu, Users, Rocket, Zap,
  TrendingUp, Shield,
} from "lucide-react";

const AfricaGlobe = lazy(() => import("../components/AfricaGlobe"));

// ── Animated counter ─────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 2200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

const StatItem = ({
  value, suffix, label, start,
}: { value: number; suffix: string; label: string; start: boolean }) => {
  const count = useCountUp(value, 2200, start);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sky-300/80 text-sm font-medium mt-2 uppercase tracking-widest">{label}</div>
    </div>
  );
};

const WormOutlineWordmark = ({ text }: { text: string }) => {
  const gradientAId = useId().replace(/:/g, "") + "a";
  const gradientBId = useId().replace(/:/g, "") + "b";

  return (
    <svg
      className="atlass-worm-outline-title"
      viewBox="0 0 1200 190"
      aria-label={text}
      role="img"
    >
      <defs>
        <linearGradient id={gradientAId} x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
          <stop offset="18%" stopColor="#22d3ee" stopOpacity="1" />
          <stop offset="38%" stopColor="#67e8f9" stopOpacity="1" />
          <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="-1200 0"
            to="1200 0"
            dur="2.2s"
            repeatCount="indefinite"
          />
        </linearGradient>

        <linearGradient id={gradientBId} x1="1200" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="22%" stopColor="#38bdf8" stopOpacity="1" />
          <stop offset="40%" stopColor="#2563eb" stopOpacity="1" />
          <stop offset="58%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="1200 0"
            to="-1200 0"
            dur="2.8s"
            repeatCount="indefinite"
          />
        </linearGradient>
      </defs>

      <text
        x="50%"
        y="66%"
        textAnchor="middle"
        className="atlass-worm-outline-track"
      >
        {text}
      </text>

      <text
        x="50%"
        y="66%"
        textAnchor="middle"
        className="atlass-worm-outline-stroke atlass-worm-outline-stroke-a"
        style={{ stroke: `url(#${gradientAId})` }}
      >
        {text}
      </text>

      <text
        x="50%"
        y="66%"
        textAnchor="middle"
        className="atlass-worm-outline-stroke atlass-worm-outline-stroke-b"
        style={{ stroke: `url(#${gradientBId})` }}
      >
        {text}
      </text>
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
const MapWindowCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => {
  return (
    <div className="map-window-card">
      {/* Card content */}
      <div className="map-card-body">
        <div className="map-card-icon">{icon}</div>
        <h3 className="map-card-title">{title}</h3>
        <p className="map-card-desc">{desc}</p>
      </div>
    </div>
  );
};

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const mapPanelRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const featuresWrapperRef = useRef<HTMLDivElement>(null);
  const featuresTrackRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  // Scroll-linked animation: drive text + map directly from scroll position.
  // p=0 → text visible / map hidden below. p=1 → text gone / map fully up.
  // No CSS transitions — position always matches user's scroll speed exactly.
  useEffect(() => {
    let raf = 0;

    const update = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const scrolledIn = -(rect.top - 72);        // px scrolled past sticky top
      const vh = window.innerHeight;
      const containerH = vh - 72;

      // totalScroll = the entire scrollable range of the hero section.
      // Animation exactly covers it — no dead zone, no premature end.
      const totalScroll = heroRef.current.offsetHeight - vh;
      const p = Math.max(0, Math.min(1, scrolledIn / totalScroll));

      if (textLayerRef.current) {
        const tOpacity = Math.max(0, 1 - p * 1.5); // fully gone at p ≈ 0.67
        textLayerRef.current.style.opacity = String(tOpacity);
        textLayerRef.current.style.transform = `scale(${1 - p * 0.10})`;
        textLayerRef.current.style.pointerEvents = p > 0.5 ? "none" : "auto";
      }

      if (mapPanelRef.current) {
        const mOpacity = Math.min(1, p * 1.5);     // fully visible at p ≈ 0.67
        mapPanelRef.current.style.opacity = String(mOpacity);
        mapPanelRef.current.style.transform = `translateY(${(1 - p) * (containerH + 20)}px)`;
      }

      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(Math.max(0, 1 - p * 5));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update(); // set correct state on mount (handles mid-page loads)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Single-card-at-a-time scroll for features section
  useEffect(() => {
    let raf = 0;
    const updateFeatures = () => {
      if (!featuresWrapperRef.current || !featuresTrackRef.current) return;
      const wrapperRect = featuresWrapperRef.current.getBoundingClientRect();
      const cards = featuresTrackRef.current.children;
      const totalCards = cards.length;

      // How much of the wrapper has been scrolled past the top
      const scrolledPast = -(wrapperRect.top - 72);
      const wrapperScrollHeight = featuresWrapperRef.current.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolledPast / wrapperScrollHeight));

      // Map progress to card index: 0 = first card, (totalCards-1) = last card
      const cardFloat = progress * (totalCards - 1);
      const slideDistance = 200; // px — how far the card slides

      Array.from(cards).forEach((child, i) => {
        const el = child as HTMLElement;
        const diff = cardFloat - i; // how far past this card we are

        if (diff < -0.3) {
          // Not yet visible — waiting to the right
          el.style.opacity = "0";
          el.style.transform = `translateX(${slideDistance}px)`;
          el.style.pointerEvents = "none";
        } else if (diff >= -0.3 && diff < 0) {
          // Sliding in from right (scrolling down) or back from center (scrolling up)
          const t = (diff + 0.3) / 0.3; // 0 → 1
          el.style.opacity = String(t);
          el.style.transform = `translateX(${(1 - t) * slideDistance}px)`;
          el.style.pointerEvents = "none";
        } else if (diff >= 0 && diff < 0.7) {
          // Fully visible — the active card, centered
          el.style.opacity = "1";
          el.style.transform = "translateX(0)";
          el.style.pointerEvents = "auto";
        } else if (diff >= 0.7 && diff < 1) {
          // Sliding out to the left (scrolling down) or back to center (scrolling up)
          const t = (diff - 0.7) / 0.3; // 0 → 1
          el.style.opacity = String(1 - t);
          el.style.transform = `translateX(${-t * slideDistance}px)`;
          el.style.pointerEvents = "none";
        } else {
          // Already past — gone to the left
          el.style.opacity = "0";
          el.style.transform = `translateX(${-slideDistance}px)`;
          el.style.pointerEvents = "none";
        }
      });

      // Update dot indicators
      const dotsEl = featuresWrapperRef.current.querySelector('.features-dots');
      if (dotsEl) {
        const activeIndex = Math.round(Math.min(cardFloat, totalCards - 1));
        Array.from(dotsEl.children).forEach((dot, i) => {
          (dot as HTMLElement).style.opacity = i === activeIndex ? "1" : "0.3";
          (dot as HTMLElement).style.width = i === activeIndex ? "24px" : "6px";
        });
      }
    };

    const onScrollFeatures = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateFeatures);
    };

    updateFeatures();
    window.addEventListener("scroll", onScrollFeatures, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollFeatures);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStatsVisible(true); },
      { threshold: 0.4 },
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const features = [
    { icon: <Users className="w-7 h-7 text-sky-400" />, title: "Build Your Profile", desc: "Showcase your skills, experience, and projects. Let companies discover what makes you exceptional.", c: "from-sky-500/10 to-blue-600/10", b: "border-sky-500/20" },
    { icon: <Cpu className="w-7 h-7 text-violet-400" />, title: "AI-Powered Matching", desc: "Our AI analyzes your profile against job requirements and gives you a match score with detailed reasoning.", c: "from-violet-500/10 to-purple-600/10", b: "border-violet-500/20" },
    { icon: <Globe2 className="w-7 h-7 text-emerald-400" />, title: "Go Global", desc: "Connect with companies worldwide. Access remote opportunities, exciting projects, and career growth.", c: "from-emerald-500/10 to-teal-600/10", b: "border-emerald-500/20" },
    { icon: <Zap className="w-7 h-7 text-amber-400" />, title: "Instant Applications", desc: "One-click apply with AI auto-scoring. Know your fit before hitting submit.", c: "from-amber-500/10 to-orange-600/10", b: "border-amber-500/20" },
    { icon: <TrendingUp className="w-7 h-7 text-rose-400" />, title: "Track Progress", desc: "Monitor your applications, scores, and recruiter feedback all in one smart dashboard.", c: "from-rose-500/10 to-pink-600/10", b: "border-rose-500/20" },
    { icon: <Shield className="w-7 h-7 text-cyan-400" />, title: "Verified Opportunities", desc: "Every listing is vetted. No spam — only legitimate global tech roles from real companies.", c: "from-cyan-500/10 to-sky-600/10", b: "border-cyan-500/20" },
  ];

  return (
    <div className="bg-[#060c1a] text-white" style={{ overflowX: "clip" }}>

      {/* ══════════════════════════════════════════════════════════════════════
          HERO — fullscreen, no border, GitHub-style crossfade scroll
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative"
        style={{ minHeight: "170vh" }}
      >
        {/* Sticky container — sticks immediately at top:72px (navbar height) */}
        {/* NOTE: overflow:clip (not hidden) — overflow:hidden breaks sticky in Chrome */}
        <div
          className="sticky w-full"
          style={{ top: "72px", height: "calc(100vh - 72px)", overflow: "clip" }}
        >
          {/* ── Seamless background ─────────────────────────────────── */}
          <div className="absolute inset-0 bg-[#060c1a]" />

          {/* ── Top fade: hero fades into navbar at page top ────────────── */}
          <div
            className="absolute top-0 inset-x-0 h-24 pointer-events-none z-40"
            style={{ background: "linear-gradient(to bottom, #060c1a 0%, transparent 100%)" }}
          />

          {/* ── Dot-grid texture ─────────────────────────────────────────── */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(56,189,248,0.13) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
              opacity: 0.6,
            }}
          />

          {/* ── Ambient glow orbs ─────────────────────────────────────────── */}
          <div className="absolute top-[-15%] left-[-8%]  w-[55vw] h-[55vw] max-w-2xl rounded-full bg-blue-700/12  blur-[130px] pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[45vw] h-[45vw] max-w-xl  rounded-full bg-sky-600/10   blur-[110px] pointer-events-none" />

          {/* ── TEXT LAYER: driven directly by scroll position via ref ─────── */}
          <div
            ref={textLayerRef}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
            style={{ opacity: 1, transform: "scale(1)", transformOrigin: "center center", pointerEvents: "auto" }}
          >



            {/* Heading */}
            <h1 className="hero-fade-2 atlass-hero-title mb-6">
              <span className="block text-white">Connect Africa's</span>
              <span className="block">
                <WormOutlineWordmark text="Best Engineers" />
              </span>
              <span className="block text-white/85">to World-Class Jobs</span>
            </h1>

            {/* Sub */}
            <p className="hero-fade-3 text-sm text-slate-400 leading-relaxed mb-10 max-w-xl">
              ATLASS uses{" "}
              <span className="text-sky-400 font-semibold">AI matching</span>{" "}
              to connect Moroccan and African software engineers with remote jobs, global tech
              companies, and open-source projects.
            </p>

            {/* CTAs */}
            <div className="hero-fade-4 flex flex-wrap gap-3 justify-center">
              {isAuthenticated ? (
                <Link to="/dashboard" className="atlass-btn-primary inline-flex items-center gap-2">
                  Go to Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="atlass-btn-primary inline-flex items-center gap-2">
                    Get Started Free <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/jobs" className="atlass-btn-ghost inline-flex items-center gap-2">
                    Browse Jobs
                  </Link>
                </>
              )}
            </div>


          </div>

          {/* ── Scroll hint ──────────────────────────────────────────────── */}
          <div
            ref={scrollHintRef}
            className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/25 text-[10px] tracking-widest uppercase pointer-events-none"
            style={{ opacity: 1 }}
          >
            <span>Scroll</span>
            <div className="w-px h-7 bg-gradient-to-b from-white/25 to-transparent atlass-scroll-line" />
          </div>

          {/* ═══════════════════════════════════════════════════════════════
              MAP PANEL — position driven directly by scroll via ref
          ═══════════════════════════════════════════════════════════════ */}
          <div
            ref={mapPanelRef}
            className="absolute inset-x-0 bottom-0 z-20 px-6 md:px-16 lg:px-28"
            style={{
              height: "100%",
              opacity: 0,
              transform: "translateY(calc(100% + 20px))",
              willChange: "transform, opacity",
            }}
          >
            {/* Constrained panel — rounded on all top corners with side gap */}
            <div
              className="relative h-full overflow-hidden"
              style={{
                borderRadius: "16px 16px 0 0",
                background: "linear-gradient(180deg, rgba(2,8,23,0.99) 0%, rgba(3,7,20,1) 100%)",
                border: "1px solid rgba(56,189,248,0.10)",
                borderBottom: "none",
                boxShadow: "0 -40px 100px rgba(14,165,233,0.10)",
              }}
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 left-[10%] right-[10%] h-px pointer-events-none"
                style={{ background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.55), transparent)" }}
              />

              {/* Dot-grid inside panel */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(rgba(56,189,248,0.08) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Africa map canvas */}
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border-2 border-sky-500/30 border-t-sky-400 animate-spin" />
                </div>
              }>
                <AfricaGlobe />
              </Suspense>

            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════════════════════════════════════ */}
      <section ref={statsRef} className="relative z-10 mx-4 md:mx-10 lg:mx-16 -mt-1">
        <div
          className="relative p-8 md:p-10"
          style={{
            background: "linear-gradient(135deg, rgba(10,22,48,0.95), rgba(12,28,64,0.95))",
            border: "1px solid rgba(56,189,248,0.15)",
            borderTop: "none",
            borderRadius: "0 0 16px 16px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            <StatItem value={122000} suffix="+" label="Developers" start={statsVisible} />
            <StatItem value={1200} suffix="+" label="Open Roles" start={statsVisible} />
            <StatItem value={340} suffix="+" label="Companies" start={statsVisible} />
            <StatItem value={54} suffix="" label="African Countries" start={statsVisible} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          FEATURES — MAP WINDOW HORIZONTAL SCROLL
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        ref={featuresWrapperRef}
        className="relative z-10"
        style={{ height: "400vh" }}  /* tall wrapper — more scroll range for 6 cards */
      >
        {/* Sticky viewport */}
        <div
          className="sticky top-0 overflow-hidden"
          style={{ height: "100vh" }}
        >
          {/* Background matching page */}
          <div className="absolute inset-0 bg-[#060c1a]" />

          {/* Title area */}
          <div className="relative z-10 pt-24 pb-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-400/25 text-sky-400 text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ background: "rgba(14,165,233,0.08)" }}>
              <Rocket className="w-3.5 h-3.5" /> Platform Features
            </div>
            <h2 className="atlass-hero-title text-center text-white mb-3">
              How ATLASS Works
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
              A full-stack career platform purpose-built for African tech talent.
            </p>
          </div>

          {/* Stacked cards — one visible at a time, centered */}
          <div
            className="relative z-10 flex items-center justify-center"
            style={{ paddingTop: "1.5rem" }}
          >
            <div
              ref={featuresTrackRef}
              className="relative"
              style={{ width: "540px", height: "380px" }}
            >
              {features.map((f, i) => (
                <div
                  key={i}
                  className="absolute inset-0"
                  style={{ opacity: i === 0 ? 1 : 0, transition: "none", willChange: "transform, opacity" }}
                >
                  <MapWindowCard
                    icon={f.icon}
                    title={f.title}
                    desc={f.desc}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div
            className="features-dots absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10"
          >
            {features.map((_, i) => (
              <div
                key={i}
                style={{
                  height: "6px",
                  width: i === 0 ? "24px" : "6px",
                  borderRadius: "3px",
                  background: "rgba(56, 189, 248, 0.7)",
                  opacity: i === 0 ? 1 : 0.3,
                  transition: "width 0.3s, opacity 0.3s",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative z-10 px-4 md:px-10 lg:px-16 pb-20">
        <div
          className="relative overflow-hidden rounded-2xl py-20 px-8 md:px-16 text-center"
          style={{
            background: "linear-gradient(135deg, #060e24 0%, #0d1f50 50%, #0a1a40 100%)",
            border: "1px solid rgba(56,189,248,0.15)",
            boxShadow: "0 0 80px rgba(14,165,233,0.1)",
          }}
        >
          {/* Dot grid */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: "radial-gradient(rgba(56,189,248,0.08) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          {/* Glow */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sky-500/12 blur-[80px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-blue-600/12 blur-[80px] pointer-events-none" />
          {/* Top line */}
          <div className="absolute top-0 left-[15%] right-[15%] h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.5), transparent)" }} />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-400/25 text-sky-300 text-xs font-semibold tracking-widest uppercase mb-7"
              style={{ background: "rgba(14,165,233,0.1)" }}>
              <Globe2 className="w-3.5 h-3.5" /> Join the movement
            </div>
            <h2 className="atlass-hero-title text-white mb-6 leading-tight" style={{ textAlign: 'center', whiteSpace: 'nowrap', transform: 'translateX(2ch)' }}>
              <span style={{ display: 'inline', verticalAlign: 'middle' }}>Ready for Your </span>
              <span style={{ display: 'inline-block', verticalAlign: 'middle', width: '13ch', transform: 'translateX(-10%) translateY(13%) scale(1.1)' }}>
                <WormOutlineWordmark text="Next Chapter ?" />
              </span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of African engineers already connecting with global tech
              companies through ATLASS.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register" className="atlass-btn-primary text-base px-9 py-3.5 inline-flex items-center gap-2.5"
                style={{ boxShadow: "0 0 30px rgba(14,165,233,0.3)" }}>
                Create Free Account <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/jobs" className="atlass-btn-ghost text-base px-9 py-3.5 inline-flex items-center gap-2.5">
                Explore Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
