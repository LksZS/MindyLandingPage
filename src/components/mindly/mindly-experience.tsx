"use client";

import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  CalendarDays,
  Check,
  Focus,
  Heart,
  Layers3,
  Lightbulb,
  Menu,
  Moon,
  Play,
  Plus,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { SmoothScrollProvider, useSmoothScroll } from "@/components/mindly/smooth-scroll-provider";
import {
  AnimatedCounter,
  GlassCard,
  MagneticButton,
  Marquee,
  OrbitRing,
  RotatingBadge,
  SectionTransition,
  SpotlightCard,
  SplitTextReveal,
  TextRollLink,
} from "@/components/mindly/ui";
import {
  createFeatureStatesTransition,
  createFooterCurtainTransition,
  createHeroToFeaturesTransition,
  createHowItWorksTransition,
  createIntegrationToSocialTransition,
  createIntegrationWipeTransition,
  createFinalStarScroll,
} from "@/components/mindly/transitions";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, SplitText);

type NavItem = { id: string; label: string };

const navigation: NavItem[] = [
  { id: "features", label: "Features" },
  { id: "how", label: "How it works" },
  { id: "integrations", label: "Integrations" },
  { id: "pricing", label: "Pricing" },
];

const featureContent = [
  {
    id: "focus",
    number: "01",
    name: "Focus",
    title: "Give your attention a softer place to land.",
    description: "Find a little quiet, protect your best energy, and do one meaningful thing at a time.",
    note: "A gentle 25-minute session",
    color: "lime",
    icon: Focus,
  },
  {
    id: "ideas",
    number: "02",
    name: "Ideas",
    title: "Catch the thought before it floats away.",
    description: "Collect the half-formed notes, bright sparks, and tiny reminders that make you you.",
    note: "Your thoughts, in one place",
    color: "lilac",
    icon: Lightbulb,
  },
  {
    id: "plan",
    number: "03",
    name: "Plan",
    title: "Make a plan that leaves room to breathe.",
    description: "Turn your thoughts into a calm, clear next step — and let the rest wait.",
    note: "A day with space in it",
    color: "peach",
    icon: CalendarDays,
  },
];

const steps = [
  {
    number: "01",
    title: "Capture",
    copy: "Get it out of your head. Voice notes, quick thoughts, all of it belongs here.",
    detail: "No perfect words required.",
    icon: AudioLines,
    scene: "capture",
  },
  {
    number: "02",
    title: "Organize",
    copy: "Mindly gently gathers the little things into a shape that makes sense to you.",
    detail: "A home for every thought.",
    icon: Layers3,
    scene: "organize",
  },
  {
    number: "03",
    title: "Focus",
    copy: "Choose the one thing that matters now. The rest can wait right where it is.",
    detail: "One clear next step.",
    icon: Focus,
    scene: "focus",
  },
  {
    number: "04",
    title: "Progress",
    copy: "Small, kind steps turn into days that feel a little more like your own.",
    detail: "Notice how far you have come.",
    icon: Zap,
    scene: "progress",
  },
];

const testimonials = [
  {
    quote: "For the first time, my notes feel like a place I can actually return to.",
    name: "Maya Chen",
    role: "Product designer",
    initials: "MC",
    tone: "avatar-sand",
  },
  {
    quote: "It gives my brain somewhere quiet to put everything. That changed my days.",
    name: "Alex Rivera",
    role: "Independent writer",
    initials: "AR",
    tone: "avatar-rose",
  },
  {
    quote: "Less productivity theatre. More room to think. I didn't know I needed that.",
    name: "Sam Okafor",
    role: "Creative founder",
    initials: "SO",
    tone: "avatar-sage",
  },
];

function AvatarStack({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`avatar-stack ${compact ? "avatar-stack-compact" : ""}`} aria-label="Mindly community members">
      <span className="avatar avatar-cream">m</span>
      <span className="avatar avatar-ink">j</span>
      <span className="avatar avatar-lilac">a</span>
      <span className="avatar avatar-peach">s</span>
      <span className="avatar avatar-more"><Plus size={12} strokeWidth={1.8} aria-hidden="true" /></span>
    </div>
  );
}

function FeatureMiniature({ id }: { id: string }) {
  if (id === "focus") {
    return (
      <div className="miniature miniature-focus" aria-hidden="true">
        <div className="mini-focus-top"><span className="mini-dot lime-dot" /><span>soft focus</span><span>•••</span></div>
        <div className="mini-focus-time">24<span>:</span>08</div>
        <div className="mini-focus-track"><span /></div>
        <div className="mini-focus-bottom"><span>One thing at a time</span><span>✦</span></div>
      </div>
    );
  }
  if (id === "ideas") {
    return (
      <div className="miniature miniature-ideas" aria-hidden="true">
        <div className="idea-note idea-note-one"><span>little thought</span><strong>Make room for the good stuff.</strong><i>just now</i></div>
        <div className="idea-note idea-note-two"><span>voice note · 0:18</span><AudioLines size={19} strokeWidth={1.5} /></div>
        <span className="idea-spark">✦</span>
      </div>
    );
  }
  return (
    <div className="miniature miniature-plan" aria-hidden="true">
      <div className="mini-plan-head"><span>Today, gently</span><span>Tue, 24</span></div>
      <div className="mini-plan-item is-done"><span className="mini-check"><Check size={10} /></span><span>Clear the little things</span><b>09:30</b></div>
      <div className="mini-plan-item is-active"><span className="mini-check"><span /></span><span>Make something lovely</span><b>11:00</b></div>
      <div className="mini-plan-item"><span className="mini-check" /><span>Take a breath outside</span><b>14:20</b></div>
      <div className="mini-plan-footer"><span>3 small things, plenty of space</span><ArrowUpRight size={13} /></div>
    </div>
  );
}

function HowIllustration({ scene }: { scene: string }) {
  if (scene === "capture") {
    return (
      <div className="how-illustration capture-illustration" aria-hidden="true">
        <div className="capture-orb"><AudioLines size={26} strokeWidth={1.25} /></div>
        <div className="capture-wave"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <span className="capture-caption">A thought, just as it is.</span>
      </div>
    );
  }
  if (scene === "organize") {
    return (
      <div className="how-illustration organize-illustration" aria-hidden="true">
        <div className="organize-orbit organize-orbit-outer" />
        <div className="organize-orbit organize-orbit-inner" />
        <div className="organize-center"><Sparkles size={21} strokeWidth={1.4} /></div>
        <span className="organize-chip chip-lime">Focus</span>
        <span className="organize-chip chip-lilac">Ideas</span>
        <span className="organize-chip chip-peach">Plan</span>
      </div>
    );
  }
  if (scene === "focus") {
    return (
      <div className="how-illustration focus-illustration" aria-hidden="true">
        <div className="focus-ring focus-ring-one" /><div className="focus-ring focus-ring-two" />
        <div className="focus-center"><span>one thing</span><strong>25:00</strong><span className="focus-center-star">✦</span></div>
      </div>
    );
  }
  return (
    <div className="how-illustration progress-illustration" aria-hidden="true">
      <div className="progress-card-head"><span>Little by little</span><span>↗</span></div>
      <div className="progress-chart"><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="progress-card-foot"><span>you showed up</span><strong>+18%</strong></div>
    </div>
  );
}

function PricingCard({
  name,
  description,
  price,
  yearlyPrice,
  isAnnual,
  features,
  featured = false,
}: {
  name: string;
  description: string;
  price: number;
  yearlyPrice: number;
  isAnnual: boolean;
  features: string[];
  featured?: boolean;
}) {
  const shownPrice = isAnnual ? yearlyPrice : price;
  return (
    <SpotlightCard className={`pricing-card ${featured ? "pricing-card-featured" : ""}`}>
      {featured && <span className="popular-pill"><Sparkles size={12} /> A little extra room</span>}
      <div className="pricing-card-top">
        <span className="pricing-plan-name">{name}</span>
        <p>{description}</p>
      </div>
      <div className="price-line">
        <span className="price-currency">$</span>
        <strong key={`${name}-${shownPrice}`} className="price-number">{shownPrice}</strong>
        <span className="price-period">/ month</span>
      </div>
      {isAnnual && shownPrice > 0 ? <p className="billed-note">Billed yearly · save 25%</p> : <p className="billed-note">{shownPrice === 0 ? "Free forever, no card needed" : "Billed monthly · cancel anytime"}</p>}
      <a className={`pricing-cta ${featured ? "pricing-cta-dark" : ""}`} href="#final-cta">
        <span>{name === "Free" ? "Get started free" : "Start your 7-day trial"}</span>
        <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
      </a>
      <div className="pricing-divider" />
      <p className="included-label">A little clarity, included</p>
      <ul className="pricing-feature-list">
        {features.map((feature) => (
          <li key={feature}><Check size={14} strokeWidth={1.8} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

function VideoDialog({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="video-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-title">
        <button ref={closeRef} className="video-close" type="button" onClick={onClose} aria-label="Close video preview"><X size={18} /></button>
        <div className="video-poster">
          <div className="video-poster-glow" />
          <div className="video-poster-copy"><span className="eyebrow">A small reset</span><h2 id="video-title">A little more room<br /><em>to be yourself.</em></h2></div>
          <div className="video-poster-play"><Play size={22} fill="currentColor" /></div>
          <div className="video-poster-mark">Mindly<span>®</span></div>
        </div>
        <div className="video-modal-caption"><span>Take a breath. Start where you are.</span><span>00:48 <span aria-hidden="true">·</span> A Mindly moment</span></div>
      </div>
    </div>
  );
}

function MindlyLanding() {
  const rootRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [activeNav, setActiveNav] = useState("features");
  const [isAnnual, setIsAnnual] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [localTime, setLocalTime] = useState("--:--");

  useEffect(() => {
    const updateClock = () => {
      setLocalTime(new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date()));
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSectionLink = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    if (id !== "top") setActiveNav(id);
    scrollTo(`#${id}`);
  };

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const splitInstances: SplitText[] = [];
      const splitElements = gsap.utils.toArray<HTMLElement>("[data-split-reveal]", rootRef.current);

      splitElements.forEach((element) => {
        const split = SplitText.create(element, {
          type: "lines",
          linesClass: "mindly-split-line",
          mask: "lines",
        });
        splitInstances.push(split);
      });

      media.add(
        {
          desktop: "(min-width: 900px)",
          mobile: "(max-width: 899px)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const conditions = context.conditions as { desktop: boolean; mobile: boolean; reduced: boolean };

          if (conditions.reduced) {
            gsap.set(".preloader", { autoAlpha: 0, display: "none" });
            gsap.set(".mindly-split-line", { yPercent: 0, autoAlpha: 1 });
            gsap.set("#features, #integrations, #social", { clearProps: "clipPath" });
            gsap.set("[data-counter]", { clearProps: "all" });
            return;
          }

          const heroTitleLines = gsap.utils.toArray<HTMLElement>(".hero-title .mindly-split-line", rootRef.current);
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .set(".preloader", { autoAlpha: 1, display: "grid" })
            .fromTo(".preloader-wordmark", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.72, ease: "expo.out" })
            .to(".preloader-wordmark", { opacity: 0, duration: 0.26, delay: 0.12 })
            .to(".preloader", { autoAlpha: 0, display: "none", duration: 0.45, ease: "power3.inOut" }, "-=0.04")
            .from(".hero-eyebrow", { y: 12, autoAlpha: 0, duration: 0.48 }, "-=0.1")
            .from(heroTitleLines, { yPercent: 112, autoAlpha: 0, duration: 1.05, stagger: 0.12, ease: "power4.out" }, "-=0.12")
            .from(".hero-lede", { y: 16, autoAlpha: 0, duration: 0.65 }, "-=0.48")
            .from(".hero-actions > *", { y: 13, autoAlpha: 0, duration: 0.55, stagger: 0.1 }, "-=0.37")
            .from(".hero-side-note, .orbit-card, .hero-proof, .hero-signoff, .rotating-badge", {
              y: 18,
              autoAlpha: 0,
              duration: 0.72,
              stagger: 0.065,
              ease: "power3.out",
            }, "-=0.2")
            .from(".hero-portrait", { y: 48, scale: 0.96, autoAlpha: 0, duration: 1.05, ease: "power3.out" }, "-=0.82");

          gsap.utils.toArray<HTMLElement>("[data-split-reveal]", rootRef.current).forEach((element) => {
            if (element.closest(".hero-title")) return;
            const lines = element.querySelectorAll<HTMLElement>(".mindly-split-line");
            if (lines.length === 0) return;
            gsap.from(lines, {
              yPercent: 105,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-counter]", rootRef.current).forEach((counter) => {
            const target = Number(counter.dataset.counterTarget ?? "0");
            const decimals = Number(counter.dataset.counterDecimals ?? "0");
            const prefix = counter.dataset.counterPrefix ?? "";
            const suffix = counter.dataset.counterSuffix ?? "";
            const value = { amount: 0 };
            gsap.to(value, {
              amount: target,
              duration: 1.45,
              ease: "power2.out",
              scrollTrigger: { trigger: counter, start: "top 88%", once: true },
              onUpdate: () => {
                counter.textContent = `${prefix}${value.amount.toFixed(decimals)}${suffix}`;
              },
            });
          });

          createHeroToFeaturesTransition();

          const heroStage = rootRef.current?.querySelector<HTMLElement>(".hero-frame");
          const orbit = rootRef.current?.querySelector<HTMLElement>(".hero-orbit-ring");
          if (heroStage && orbit && conditions.desktop) {
            const rotateX = gsap.quickTo(orbit, "rotationX", { duration: 1.1, ease: "power3.out" });
            const rotateY = gsap.quickTo(orbit, "rotationY", { duration: 1.1, ease: "power3.out" });
            const moveScene = (event: PointerEvent) => {
              const bounds = heroStage.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              rotateY(x * 10);
              rotateX(y * -7);
            };
            const resetScene = () => {
              rotateX(0);
              rotateY(0);
            };
            heroStage.addEventListener("pointermove", moveScene);
            heroStage.addEventListener("pointerleave", resetScene);
            gsap.to(".hero-orbit-ring", { rotationZ: 1.5, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
            gsap.to(".hero-side-note", { y: -8, duration: 4.8, repeat: -1, yoyo: true, stagger: 0.6, ease: "sine.inOut" });
            gsap.to(".orbit-card", { y: -5, duration: 5.2, repeat: -1, yoyo: true, stagger: 0.24, ease: "sine.inOut" });
            gsap.delayedCall(0, () => {
              const onCleanup = () => {
                heroStage.removeEventListener("pointermove", moveScene);
                heroStage.removeEventListener("pointerleave", resetScene);
              };
              rootRef.current?.addEventListener("mindly:cleanup", onCleanup, { once: true });
            });
          }

          const indicator = navRef.current?.querySelector<HTMLElement>(".nav-active-pill");
          const setNav = (item: HTMLElement) => {
            const activePill = navRef.current?.querySelector<HTMLElement>(".nav-active-pill");
            if (!activePill) return;
            Flip.fit(activePill, item, { duration: 0.58, ease: "power3.inOut", scale: false, absolute: false });
            const next = item.dataset.section ?? "features";
            setActiveNav((current) => (current === next ? current : next));
          };
          navigation.forEach((item) => {
            const section = rootRef.current?.querySelector<HTMLElement>(`#${item.id}`);
            const link = navRef.current?.querySelector<HTMLElement>(`[data-section="${item.id}"]`);
            if (!section || !link) return;
            ScrollTrigger.create({
              trigger: section,
              start: "top 48%",
              end: "bottom 48%",
              onEnter: () => setNav(link),
              onEnterBack: () => setNav(link),
            });
          });
          if (indicator) {
            const firstLink = navRef.current?.querySelector<HTMLElement>('[data-section="features"]');
            if (firstLink) Flip.fit(indicator, firstLink, { duration: 0, scale: false, absolute: false });
          }

          if (conditions.desktop) {
            const cards = gsap.utils.toArray<HTMLElement>("[data-feature-card]", rootRef.current);
            const copyPanels = gsap.utils.toArray<HTMLElement>("[data-feature-copy]", rootRef.current);
            const featureSection = rootRef.current?.querySelector<HTMLElement>(".features-pin") ?? "#features";
            createFeatureStatesTransition(featureSection, cards, copyPanels);

            const canvas = rootRef.current?.querySelector<HTMLElement>(".how-canvas");
            const route = rootRef.current?.querySelector<SVGPathElement>(".how-route");
            const dot = rootRef.current?.querySelector<SVGCircleElement>(".how-progress-dot");
            if (canvas && route && dot) createHowItWorksTransition(canvas, route, dot);
          } else {
            gsap.from(".feature-showcase", {
              y: 22,
              autoAlpha: 0,
              duration: 0.8,
              scrollTrigger: { trigger: "#features", start: "top 78%", once: true },
            });
            gsap.from(".how-step", {
              y: 28,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.14,
              scrollTrigger: { trigger: "#how", start: "top 78%", once: true },
            });
          }

          createIntegrationWipeTransition();
          createIntegrationToSocialTransition();

          const marqueeTriggers = gsap.utils.toArray<HTMLElement>(".marquee", rootRef.current);
          marqueeTriggers.forEach((marquee) => {
            const track = marquee.querySelector<HTMLElement>(".marquee-track");
            if (!track) return;
            ScrollTrigger.create({
              trigger: marquee,
              start: "top bottom",
              end: "bottom top",
              onUpdate: (self) => {
                gsap.to(track, {
                  skewX: gsap.utils.clamp(-2.5, 2.5, self.getVelocity() / 2200),
                  duration: 0.5,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              },
            });
          });

          createFooterCurtainTransition();
          createFinalStarScroll();

          const refreshAfterAssets = () => ScrollTrigger.refresh();
          if (document.fonts?.ready) document.fonts.ready.then(refreshAfterAssets);
          window.addEventListener("load", refreshAfterAssets, { once: true });

          return () => {
            splitInstances.forEach((instance) => instance.revert());
            rootRef.current?.dispatchEvent(new Event("mindly:cleanup"));
            window.removeEventListener("load", refreshAfterAssets);
          };
        },
      );

      return () => {
        media.revert();
        splitInstances.forEach((instance) => instance.revert());
      };
    },
    { scope: rootRef, dependencies: [] },
  );

  return (
    <main className="mindly-site" ref={rootRef}>
      <div className="preloader" aria-hidden="true"><span className="preloader-wordmark">Mindly<span>®</span></span><span className="preloader-caption">A little more room to think</span></div>

      <header className={`site-nav ${menuOpen ? "site-nav-open" : ""}`}>
        <a className="nav-wordmark" href="#top" onClick={(event) => handleSectionLink(event, "top")} aria-label="Mindly home">Mindly<span>®</span></a>
        <div className="nav-pill" ref={navRef}>
          <span className="nav-active-pill" aria-hidden="true" />
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section={item.id}
              className={`nav-link ${activeNav === item.id ? "is-active" : ""}`}
              aria-current={activeNav === item.id ? "page" : undefined}
              onClick={(event) => handleSectionLink(event, item.id)}
            >{item.label}</a>
          ))}
        </div>
        <MagneticButton href="#pricing" className="nav-cta">Get the app <ArrowUpRight size={13} aria-hidden="true" /></MagneticButton>
        <button className="mobile-menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="mobile-menu-panel">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={(event) => handleSectionLink(event, item.id)}>{item.label}<ArrowUpRight size={15} /></a>)}
          <a className="mobile-menu-cta" href="#pricing" onClick={(event) => handleSectionLink(event, "pricing")}>Get the app <ArrowUpRight size={15} /></a>
        </div>
      </header>

      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <div className="hero-frame">
          <div className="hero-frame-glow" aria-hidden="true" />
          <div className="hero-topline"><span className="hero-edition">A calmer kind of clarity</span><span className="hero-top-star">✦</span></div>
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A softer place to land</p>
            <h1 className="hero-title" id="hero-title">
              <SplitTextReveal className="hero-title-line">A clearer mind</SplitTextReveal>
              <em><SplitTextReveal className="hero-title-line">for a brighter you.</SplitTextReveal></em>
            </h1>
            <p className="hero-lede">Mindly helps you capture ideas, organize your thoughts,<br className="desktop-break" /> and stay focused — all in one beautiful space.</p>
            <div className="hero-actions">
              <MagneticButton href="#pricing">Get started free <ArrowRight size={15} aria-hidden="true" /></MagneticButton>
              <button className="button button-watch" type="button" onClick={() => setVideoOpen(true)}><span className="watch-play"><Play size={11} fill="currentColor" aria-hidden="true" /></span> Watch video</button>
            </div>
          </div>

          <GlassCard className="hero-side-note side-note-left" aria-label="Turn thoughts into progress">
            <div className="note-spark"><AudioLines size={17} strokeWidth={1.5} /></div>
            <strong>Turn thoughts<br />into progress.</strong>
            <span>Capture, organize<br />and do more.</span>
            <span className="note-page-number">01 / 03</span>
          </GlassCard>
          <GlassCard className="hero-side-note side-note-right" aria-label="Ideas anytime anywhere">
            <div className="note-avatars"><AvatarStack compact /></div>
            <strong>Ideas, anytime,<br />anywhere.</strong>
            <span>Synced across all<br />your devices.</span>
            <span className="note-page-number">∞ / 24</span>
          </GlassCard>

          <RotatingBadge />

          <div className="hero-scene" aria-label="Mindly features orbit around a calm moment">
            <svg className="hero-orbit-lines" viewBox="0 0 1000 510" fill="none" aria-hidden="true">
              <ellipse cx="500" cy="278" rx="387" ry="168" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
              <path d="M95 310C205 420 327 442 500 413C673 384 797 409 903 315" stroke="currentColor" strokeWidth="1" />
              <path d="M171 138C278 78 384 76 500 102C616 128 722 115 829 146" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
            </svg>
            <div className="hero-orbit-ring orbit-back-layer" aria-hidden="true">
              <GlassCard className="orbit-card orbit-card-focus"><span className="orbit-icon icon-lime"><Focus size={15} /></span><span><b>Focus</b><small>Deep work, made gentle</small></span></GlassCard>
              <GlassCard className="orbit-card orbit-card-landscape"><span className="landscape-picture"><span>Somewhere quiet</span></span></GlassCard>
              <GlassCard className="orbit-card orbit-card-moon"><span className="moon-picture"><Moon size={21} strokeWidth={1.2} /><i /></span></GlassCard>
            </div>
            <div className="hero-portrait" aria-hidden="true">
              <Image src="/mindly/portrait.png" alt="" width={1536} height={1024} priority sizes="(max-width: 700px) 70vw, 470px" />
            </div>
            <div className="hero-orbit-ring orbit-front-layer" aria-hidden="true">
              <GlassCard className="orbit-card orbit-card-ideas"><span className="orbit-icon icon-lilac"><Lightbulb size={15} /></span><span><b>Ideas</b><small>Capture everything</small></span><span className="idea-count">12</span></GlassCard>
              <GlassCard className="orbit-card orbit-card-plan"><span className="orbit-icon icon-peach"><CalendarDays size={14} /></span><span><b>Plan</b><small>Make room to breathe</small></span></GlassCard>
            </div>
          </div>

          <div className="hero-proof">
            <span className="proof-caption">Trusted by 50,000+<br />creators worldwide.</span>
            <AvatarStack />
          </div>
          <div className="hero-signoff"><span className="signoff-star">✦</span><span>Less chaos.<br />More clarity.</span></div>
          <a className="scroll-cue" href="#features" onClick={(event) => handleSectionLink(event, "features")} aria-label="Scroll to features"><ArrowDown size={15} strokeWidth={1.5} /></a>
        </div>
      </section>

      <SectionTransition id="features" className="features-section">
        <div className="features-pin">
          <div className="features-orb features-orb-one" aria-hidden="true" /><div className="features-orb features-orb-two" aria-hidden="true" />
          <div className="features-layout section-inner">
            <div className="feature-story">
              <p className="eyebrow"><span className="eyebrow-number">01 — 03</span> Your mind, in good company</p>
              <h2 className="section-title feature-main-title"><SplitTextReveal>Less noise.</SplitTextReveal><em><SplitTextReveal>More you.</SplitTextReveal></em></h2>
              <p className="feature-intro">A little structure for your inner world. A little more room for everything else.</p>
              <div className="feature-copy-stack">
                {featureContent.map((feature, index) => (
                  <article className="feature-copy-panel" data-feature-copy key={feature.id}>
                    <span className={`feature-index feature-index-${feature.color}`}>{feature.number} <i>·</i> {feature.name}</span>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                    <span className="feature-note"><span className={`feature-note-dot dot-${feature.color}`} />{feature.note}</span>
                  </article>
                ))}
              </div>
              <a className="text-arrow" href="#how" onClick={(event) => handleSectionLink(event, "how")}>A little more about how it works <ArrowRight size={15} /></a>
            </div>
            <div className="feature-showcase">
              <div className="feature-stage-label"><span>Mindly, in three small ways</span><span>Scroll to explore <ArrowDown size={12} /></span></div>
              <div className="feature-stack">
                {featureContent.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <article className={`feature-showcase-card feature-card-${feature.id}`} data-feature-card data-feature={feature.id} key={feature.id}>
                      <div className="feature-card-heading"><span className={`feature-icon feature-icon-${feature.color}`}><Icon size={17} strokeWidth={1.55} /></span><span className="feature-card-name">{feature.name}</span><span className="feature-card-menu">···</span></div>
                      <FeatureMiniature id={feature.id} />
                      <div className="feature-card-foot"><span>{feature.number} / 03</span><span>made for your mind <Sparkles size={12} /></span></div>
                    </article>
                  );
                })}
              </div>
              <div className="feature-morph-chip" aria-hidden="true"><svg viewBox="0 0 24 24"><path id="feature-morph" d="M12 2.5L14.55 8.45L21 9.15L16.1 13.35L17.5 19.7L12 16.4L6.5 19.7L7.9 13.35L3 9.15L9.45 8.45L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            </div>
          </div>
          <div className="features-bottom-note"><span>A clearer way to move through your day.</span><span>✳ &nbsp; MADE FOR REAL LIFE</span></div>
        </div>
      </SectionTransition>

      <section className="how-section" id="how" aria-labelledby="how-title">
        <div className="how-section-top"><p className="eyebrow"><span className="eyebrow-number">02 — THE FLOW</span> A little rhythm, a lot more ease</p><span className="how-section-aside">Nothing to keep up with.<br />Just room to move.</span></div>
        <div className="how-canvas">
          <svg className="how-route-svg" viewBox="0 0 4000 900" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path className="how-route-under" d="M-20 620C290 605 305 270 642 330C910 378 850 710 1196 644C1514 584 1511 260 1846 310C2170 360 2155 698 2498 636C2820 578 2826 250 3150 312C3432 367 3506 635 4020 480" />
            <path className="how-route" d="M-20 620C290 605 305 270 642 330C910 378 850 710 1196 644C1514 584 1511 260 1846 310C2170 360 2155 698 2498 636C2820 578 2826 250 3150 312C3432 367 3506 635 4020 480" />
            <circle className="how-progress-dot" cx="0" cy="620" r="7" />
          </svg>
          <div className="how-track">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article className={`how-step how-step-${step.scene}`} key={step.number}>
                  <div className="how-step-copy">
                    <div className="how-step-meta"><span className="how-step-number">{step.number}</span><span className="step-meta-line" /><span>small step, clear mind</span></div>
                    {step.number === "01" && <h2 id="how-title" className="how-step-title"><SplitTextReveal>It starts</SplitTextReveal><em><SplitTextReveal>with a thought.</SplitTextReveal></em></h2>}
                    {step.number !== "01" && <h2 className="how-step-title">{step.title}<em>{step.number === "04" ? " feels good." : " a little."}</em></h2>}
                    <p>{step.copy}</p>
                    <span className="step-footnote"><Icon size={14} strokeWidth={1.6} />{step.detail}</span>
                  </div>
                  <div className={`how-step-art how-art-${step.scene}`}><HowIllustration scene={step.scene} /><span className="art-index">{step.number} <i> / 04</i></span></div>
                </article>
              );
            })}
          </div>
          <div className="how-progress-label"><span>CAPTURE</span><span>ORGANIZE</span><span>FOCUS</span><span>PROGRESS</span></div>
        </div>
        <div className="how-bottom-line"><span>One small thought can change the shape of your day.</span><span>✦</span></div>
      </section>

      <section className="integrations-section" id="integrations" aria-labelledby="integrations-title">
        <div className="integration-grid-lines" aria-hidden="true" />
        <div className="integration-inner section-inner">
          <div className="integration-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-number">03 — IN YOUR FLOW</span> Your world, in sync</p>
            <h2 className="section-title integration-title" id="integrations-title"><SplitTextReveal>Everything</SplitTextReveal><em><SplitTextReveal>has a place.</SplitTextReveal></em></h2>
            <p className="integration-description">Mindly gets along with the tools you already love. Your ideas stay close, wherever your day takes you.</p>
            <a className="integration-link" href="#pricing">Explore all integrations <ArrowUpRight size={15} /></a>
            <span className="integration-footnote"><span className="integration-status-dot" />A thoughtful little ecosystem</span>
          </div>
          <div className="integration-visual" aria-label="Apps that connect with Mindly">
            <OrbitRing className="integration-orbit integration-orbit-outer">
              <span className="integration-app app-notion app-node-one" title="Notion"><span>N</span></span>
              <span className="integration-app app-calendar app-node-two" title="Google Calendar"><span>31</span></span>
              <span className="integration-app app-slack app-node-three" title="Slack"><span>✳</span></span>
              <span className="integration-app app-notes app-node-four" title="Apple Notes"><span>✎</span></span>
            </OrbitRing>
            <OrbitRing className="integration-orbit integration-orbit-inner">
              <span className="integration-app app-health app-node-one" title="Apple Health"><span>♥</span></span>
              <span className="integration-app app-spotify app-node-two" title="Spotify"><span>≋</span></span>
              <span className="integration-app app-drive app-node-three" title="Google Drive"><span>△</span></span>
              <span className="integration-app app-todoist app-node-four" title="Todoist"><span>◒</span></span>
            </OrbitRing>
            <div className="integration-center-star"><span>✦</span></div>
            <div className="integration-orbit-caption orbit-caption-top">A little more connected</div>
            <div className="integration-orbit-caption orbit-caption-bottom">Everything in its right place</div>
          </div>
        </div>
        <div className="integration-footer"><span>Designed to fit into your life, not the other way around.</span><span className="integration-footer-mark">M<span>®</span></span></div>
      </section>

      <section className="social-section" id="social" aria-labelledby="social-title">
        <div className="social-inner section-inner">
          <div className="social-heading-row">
            <div>
              <p className="eyebrow"><span className="eyebrow-number">04 — KIND WORDS</span> A little less alone</p>
              <h2 className="section-title social-title" id="social-title"><SplitTextReveal>Good things</SplitTextReveal><em><SplitTextReveal>take root.</SplitTextReveal></em></h2>
            </div>
            <div className="social-intro"><AvatarStack /><p>50,000+ thoughtful people<br />making room for what matters.</p><span className="rating-stars" aria-label="Five out of five stars">★★★★★</span></div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <SpotlightCard className={`testimonial-card testimonial-card-${index + 1}`} key={testimonial.name}>
                <span className="testimonial-quote-mark">“</span>
                <p className="testimonial-quote">{testimonial.quote}</p>
                <div className="testimonial-byline"><span className={`testimonial-avatar ${testimonial.tone}`}>{testimonial.initials}</span><span><strong>{testimonial.name}</strong><small>{testimonial.role}</small></span><span className="testimonial-flower">✦</span></div>
              </SpotlightCard>
            ))}
          </div>
          <div className="social-stats">
            <div className="social-stat"><span className="stat-number"><AnimatedCounter target={50} suffix="k+" /></span><span>minds a little lighter</span></div>
            <div className="stat-separator" />
            <div className="social-stat"><span className="stat-number"><AnimatedCounter target={4.9} decimals={1} suffix=" / 5" /></span><span>from people who get it</span></div>
            <div className="stat-separator" />
            <div className="social-stat"><span className="stat-number"><AnimatedCounter target={92} suffix="%" /></span><span>feel more in control</span></div>
          </div>
        </div>
        <div className="marquee-area" aria-label="Notes from the Mindly community">
          <Marquee direction="left" label="Mindly community notes"><span className="marquee-phrase">A little more space <i>✦</i></span><span className="marquee-phrase marquee-serif">“My mind feels like mine again.”</span><span className="marquee-phrase">Gentle by design <i>✳</i></span><span className="marquee-phrase marquee-serif">One thing at a time.</span></Marquee>
          <Marquee direction="right" label="More Mindly community notes"><span className="marquee-phrase marquee-serif">“The calmest part of my day.”</span><span className="marquee-phrase">Less chaos, more clarity <i>✦</i></span><span className="marquee-phrase marquee-serif">A softer kind of focus.</span><span className="marquee-phrase">A home for every thought <i>✳</i></span></Marquee>
        </div>
      </section>

      <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
        <div className="pricing-inner section-inner">
          <div className="pricing-heading">
            <p className="eyebrow"><span className="eyebrow-number">05 — YOUR NEXT CHAPTER</span> Start where you are</p>
            <h2 className="section-title pricing-title" id="pricing-title"><SplitTextReveal>A little clarity,</SplitTextReveal><em><SplitTextReveal>a lot of possibility.</SplitTextReveal></em></h2>
            <p className="pricing-lede">Good things can start small. Find the version that feels right for you.</p>
          </div>
          <div className="billing-control" role="group" aria-label="Billing frequency">
            <button type="button" className={!isAnnual ? "billing-active" : ""} aria-pressed={!isAnnual} onClick={() => setIsAnnual(false)}>Monthly</button>
            <button type="button" className={isAnnual ? "billing-active" : ""} aria-pressed={isAnnual} onClick={() => setIsAnnual(true)}>Yearly <span>−25%</span></button>
            <span className="billing-indicator" aria-hidden="true" />
          </div>
          <div className="pricing-grid">
            <PricingCard name="Free" description="A soft place to begin." price={0} yearlyPrice={0} isAnnual={isAnnual} features={["Capture thoughts as they come", "A calm daily focus session", "Sync across 2 devices", "A little room to organize"]} />
            <PricingCard name="Mindly Plus" description="For everything on your mind." price={8} yearlyPrice={6} isAnnual={isAnnual} featured features={["Unlimited ideas & voice notes", "Gentle plans for every day", "Unlimited devices & integrations", "Focus rituals that feel like you", "Your own quiet corner"]} />
            <PricingCard name="Mindly Family" description="Clarity feels better together." price={14} yearlyPrice={11} isAnnual={isAnnual} features={["Everything in Mindly Plus", "Up to 5 thoughtful minds", "Shared lists & gentle reminders", "A little space for each of you"]} />
          </div>
          <p className="pricing-reassurance"><Heart size={13} strokeWidth={1.6} /> No pressure. No noise. Cancel any time.</p>
        </div>
      </section>

      <section className="final-cta-section" id="final-cta" aria-labelledby="final-title">
        <div className="cta-background-orbit cta-orbit-one" aria-hidden="true" /><div className="cta-background-orbit cta-orbit-two" aria-hidden="true" />
        <div className="final-cta-content">
          <p className="eyebrow"><span className="eyebrow-number">A SMALL INVITATION</span> You can begin right here</p>
          <h2 className="final-title" id="final-title"><SplitTextReveal>A clearer mind.</SplitTextReveal><em><SplitTextReveal>A little more you.</SplitTextReveal></em></h2>
          <p className="final-copy">Take the first small step. We&apos;ll meet you there.</p>
          <div className="final-actions"><MagneticButton href="#pricing">Find your clarity <ArrowRight size={15} /></MagneticButton><span>Free to begin · Here whenever you need</span></div>
          <span className="final-star" aria-hidden="true">✦</span>
        </div>
        <div className="final-bottom-note"><span>Start wherever you are.</span><span>✦ &nbsp; IT&apos;S ALL YOURS</span></div>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-top section-inner">
          <div className="footer-signature"><a href="#top" onClick={(event) => handleSectionLink(event, "top")} className="footer-wordmark">Mindly<span>®</span></a><p>A little more room to think.<br />A lot more room to be.</p><div className="footer-live-clock"><span className="live-dot" /> YOUR LOCAL TIME <strong>{localTime}</strong></div></div>
          <div className="footer-column"><span className="footer-column-title">Take a look</span><TextRollLink href="#features">Features</TextRollLink><TextRollLink href="#how">How it works</TextRollLink><TextRollLink href="#integrations">Integrations</TextRollLink><TextRollLink href="#pricing">Pricing</TextRollLink></div>
          <div className="footer-column"><span className="footer-column-title">A little help</span><TextRollLink href="mailto:hello@mindly.app">Say hello</TextRollLink><TextRollLink href="#pricing">Help & support</TextRollLink><TextRollLink href="#final-cta">Our story</TextRollLink><TextRollLink href="#final-cta">Journal</TextRollLink></div>
          <div className="footer-note"><span className="footer-note-star">✳</span><p>Be gentle with yourself.<br />You’re doing better than you think.</p><a href="mailto:hello@mindly.app">hello@mindly.app <ArrowUpRight size={13} /></a></div>
        </div>
        <div className="footer-wordmark-wrap" aria-hidden="true"><span>Mindly</span><i>®</i></div>
        <div className="footer-bottom section-inner"><span>© 2025 Mindly Studio. Made with a little care.</span><div className="footer-legal"><a href="#footer">Privacy</a><a href="#footer">Terms</a><a href="#footer">Instagram <ArrowUpRight size={12} /></a></div><button className="back-to-top" type="button" onClick={() => scrollTo("#top")}>Back to top <ArrowUpRight size={14} /></button></div>
      </footer>

      {videoOpen && <VideoDialog onClose={() => setVideoOpen(false)} />}
    </main>
  );
}

export default function MindlyExperience() {
  return (
    <SmoothScrollProvider>
      <MindlyLanding />
    </SmoothScrollProvider>
  );
}
