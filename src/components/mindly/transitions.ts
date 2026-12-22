import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, MorphSVGPlugin);

const featureMorphs = [
  "M12 2.5L14.55 8.45L21 9.15L16.1 13.35L17.5 19.7L12 16.4L6.5 19.7L7.9 13.35L3 9.15L9.45 8.45L12 2.5Z",
  "M12 2.5C13.2 6.5 15.5 8.8 19.5 10C15.5 11.2 13.2 13.5 12 17.5C10.8 13.5 8.5 11.2 4.5 10C8.5 8.8 10.8 6.5 12 2.5Z",
  "M5 3.5H19V20.5H5V3.5ZM8 8H16M8 12H16M8 16H13",
];

/** Transition 1 — pinned to the hero's full scroll range (top top → bottom top).
 * The orbit loosens, the portrait grows, and a circular aperture hands the stage
 * to Features. All properties are scrubbed so the handoff follows the user's pace.
 */
export function createHeroToFeaturesTransition() {
  return gsap.timeline({
    scrollTrigger: {
      trigger: "#top",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      invalidateOnRefresh: true,
    },
  })
    .to(".hero-title, .hero-lede, .hero-actions", { y: -78, autoAlpha: 0.15, ease: "none" }, 0)
    .to(".hero-side-note", { x: (index) => (index === 0 ? -85 : 85), y: -24, autoAlpha: 0, ease: "none" }, 0.08)
    .to(".hero-orbit-ring", { rotationY: 32, rotationX: -7, scale: 1.14, ease: "none" }, 0.12)
    .to(".hero-portrait", { scale: 1.27, y: -55, autoAlpha: 0.56, ease: "none" }, 0.38)
    .to(".hero-proof, .hero-signoff, .rotating-badge", { y: 28, autoAlpha: 0, ease: "none" }, 0.42)
    .fromTo("#features", { clipPath: "circle(0% at 50% 35%)" }, { clipPath: "circle(155% at 50% 35%)", ease: "none" }, 0.65);
}

/** Transition 2 — Features pins for 1,800px (about three deliberate states).
 * Shared glass cards trade places in a 3D stack while copy, tint, and the inline
 * SVG icon morph together: Focus → Ideas → Plan → a final return to Focus.
 */
export function createFeatureStatesTransition(
  featureSection: HTMLElement | string,
  cards: HTMLElement[],
  copyPanels: HTMLElement[],
) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#features",
      start: "top top",
      end: "+=1800",
      pin: ".features-pin",
      pinSpacing: true,
      scrub: 1,
      anticipatePin: 1,
    },
  });

  cards.forEach((card, index) => {
    gsap.set(card, {
      x: index * 43,
      y: index * 31,
      scale: 1 - index * 0.075,
      rotation: index === 1 ? 4 : index === 2 ? -5 : -1,
      autoAlpha: index === 0 ? 1 : 0.58 - index * 0.12,
      zIndex: 3 - index,
    });
  });
  copyPanels.forEach((panel, index) => {
    gsap.set(panel, { autoAlpha: index === 0 ? 1 : 0, y: index === 0 ? 0 : 22 });
  });

  const featureStates = [
    { index: 1, label: "ideas", color: "#f0edfb" },
    { index: 2, label: "plan", color: "#fff0e6" },
  ];

  featureStates.forEach(({ index, label }, stateIndex) => {
    const color = index === 1 ? "#f0edfb" : "#fff0e6";
    timeline.addLabel(label, stateIndex + 1);
    timeline.to(featureSection, { backgroundColor: color, duration: 0.65 }, label);
    cards.forEach((card, cardIndex) => {
      const distance = cardIndex - index;
      timeline.to(card, {
        x: distance === 0 ? 0 : distance < 0 ? -74 : 50,
        y: distance === 0 ? 0 : Math.abs(distance) * 37,
        scale: distance === 0 ? 1 : distance < 0 ? 0.84 : 0.91,
        rotation: distance === 0 ? 0 : distance < 0 ? -8 : 6,
        autoAlpha: distance === 0 ? 1 : distance < 0 ? 0.34 : 0.62,
        zIndex: distance === 0 ? 3 : distance < 0 ? 1 : 2,
        duration: 0.7,
        ease: "power3.inOut",
      }, label);
    });
    copyPanels.forEach((panel, panelIndex) => {
      timeline.to(panel, {
        autoAlpha: panelIndex === index ? 1 : 0,
        y: panelIndex === index ? 0 : panelIndex < index ? -18 : 18,
        duration: 0.45,
        ease: "power2.inOut",
      }, label);
    });
    timeline.to("#feature-morph", { morphSVG: featureMorphs[index], duration: 0.7, ease: "power2.inOut" }, label);
  });

  timeline.addLabel("focus-return", 3).to(featureSection, { backgroundColor: "#edf1df", duration: 0.55 }, "focus-return");
  return timeline;
}

/** Transition 3 — the How section pins for its measured horizontal travel.
 * The four panels move from Capture to Progress as the orbit path draws and its
 * point traces the same SVG route using DrawSVG and MotionPath.
 */
export function createHowItWorksTransition(canvas: HTMLElement, route: SVGPathElement, dot: SVGCircleElement) {
  const horizontalDistance = () => Math.max(0, canvas.scrollWidth - window.innerWidth);
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#how",
      start: "top top",
      end: () => `+=${horizontalDistance()}`,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  timeline
    .to(canvas, { x: () => -horizontalDistance(), ease: "none" }, 0)
    .fromTo(route, { drawSVG: "0%" }, { drawSVG: "100%", ease: "none" }, 0)
    .to(dot, {
      motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5], autoRotate: false },
      ease: "none",
    }, 0);
  return timeline;
}

/** Transition 4a — How → Integrations, a dark wipe drawn upward.
 * Runs from the Integrations section entering the viewport to its top reaching
 * the first fifth of the screen; the dark palette is already underneath.
 */
export function createIntegrationWipeTransition() {
  return gsap.fromTo(
    "#integrations",
    { clipPath: "inset(100% 0 0 0)" },
    {
      clipPath: "inset(0% 0 0 0)",
      ease: "none",
      scrollTrigger: { trigger: "#integrations", start: "top bottom", end: "top 18%", scrub: 1 },
    },
  );
}

/** Transition 4b — Integrations → Social, one star gathers the orbit inward.
 * Scrubbed across Integrations leaving the viewport; a circular aperture then
 * blooms around the center of the star to reveal Social Proof.
 */
export function createIntegrationToSocialTransition() {
  return gsap.timeline({
    scrollTrigger: { trigger: "#integrations", start: "top top", end: "bottom top", scrub: 1 },
  })
    .to(".integration-orbit-outer", { scale: 0.66, rotation: 28, opacity: 0.72, ease: "none" }, 0)
    .to(".integration-orbit-inner", { scale: 0.78, rotation: -34, opacity: 0.64, ease: "none" }, 0)
    .to(".integration-center-star", { scale: 1.85, rotation: 90, ease: "none" }, 0.38)
    .fromTo("#social", { clipPath: "circle(0% at 50% 22%)" }, { clipPath: "circle(155% at 50% 22%)", ease: "none" }, 0.72);
}

/** Transition 5 — Final CTA → Footer, the CTA becomes a soft curtain.
 * While the footer starts to enter from behind, the invitation rises and fades;
 * its star continues a slow scroll-linked rotation for a calm closing gesture.
 */
export function createFooterCurtainTransition() {
  return gsap.timeline({
    scrollTrigger: { trigger: "#footer", start: "top bottom", end: "top 28%", scrub: 1 },
  }).to(".final-cta-content", { y: -90, autoAlpha: 0.34, ease: "none" }, 0);
}

export function createFinalStarScroll() {
  return gsap.to(".final-star", {
    rotation: 300,
    scale: 1.16,
    ease: "none",
    scrollTrigger: { trigger: "#final-cta", start: "top bottom", end: "bottom top", scrub: 1 },
  });
}
