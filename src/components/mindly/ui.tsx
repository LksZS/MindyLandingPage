"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { useRef, type HTMLAttributes, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "outline";
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel,
  onClick,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const button = buttonRef.current;
      if (!button) return;

      const moveX = gsap.quickTo(button, "x", { duration: 0.55, ease: "power3.out" });
      const moveY = gsap.quickTo(button, "y", { duration: 0.55, ease: "power3.out" });
      const handleMove = (event: PointerEvent) => {
        if (window.matchMedia("(hover: none)").matches) return;
        const bounds = button.getBoundingClientRect();
        moveX((event.clientX - bounds.left - bounds.width / 2) * 0.12);
        moveY((event.clientY - bounds.top - bounds.height / 2) * 0.12);
      };
      const reset = () => {
        moveX(0);
        moveY(0);
      };

      button.addEventListener("pointermove", handleMove);
      button.addEventListener("pointerleave", reset);
      return () => {
        button.removeEventListener("pointermove", handleMove);
        button.removeEventListener("pointerleave", reset);
      };
    },
    { scope: buttonRef },
  );

  return (
    <a
      ref={buttonRef}
      className={`button button-${variant} magnetic-button ${className}`}
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span>{children}</span>
    </a>
  );
}

export function GlassCard({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass-card ${className}`} {...props}>
      {children}
    </div>
  );
}

export function TiltCard({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${x * 6}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${y * -6}deg`);
    event.currentTarget.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
  };

  const resetPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--pointer-x", "50%");
    event.currentTarget.style.setProperty("--pointer-y", "50%");
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      {...props}
    >
      {children}
    </div>
  );
}

export function SpotlightCard({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <TiltCard className={`spotlight-card ${className}`} {...props}>
      {children}
    </TiltCard>
  );
}

export function RotatingBadge() {
  return (
    <div className="rotating-badge" aria-label="More focused every day">
      <svg viewBox="0 0 120 120" role="img" aria-hidden="true">
        <defs>
          <path id="mindly-badge-circle" d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0" />
        </defs>
        <text>
          <textPath href="#mindly-badge-circle" startOffset="0%">
            MORE FOCUSED EVERY DAY · MORE FOCUSED EVERY DAY ·
          </textPath>
        </text>
      </svg>
      <span className="badge-star" aria-hidden="true">✦</span>
    </div>
  );
}

export function SplitTextReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`split-reveal ${className}`} data-split-reveal>{children}</span>;
}

export function Marquee({
  children,
  direction = "left",
  label,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  label?: string;
}) {
  return (
    <div className={`marquee marquee-${direction}`} aria-label={label}>
      <div className="marquee-track" data-marquee-track>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

export function TextRollLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={`text-roll-link ${className}`} href={href} aria-label={String(children)}>
      <span className="text-roll-inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  );
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  return (
    <span
      className="animated-counter"
      data-counter
      data-counter-target={target}
      data-counter-suffix={suffix}
      data-counter-prefix={prefix}
      data-counter-decimals={decimals}
      aria-label={`${prefix}${target.toLocaleString("en-US")}${suffix}`}
    >
      {prefix}{decimals ? target.toFixed(decimals) : "0"}{suffix}
    </span>
  );
}

export function OrbitRing({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`orbit-ring ${className}`} {...props}>
      {children}
    </div>
  );
}

export function SectionTransition({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return <div id={id} className={`section-transition ${className}`} data-section-transition>{children}</div>;
}

export function IconLabel({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <span className="icon-label">
      <Icon size={15} strokeWidth={1.6} aria-hidden="true" />
      {children}
    </span>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="arrow-link" href={href}>
      <span>{children}</span>
      <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
    </a>
  );
}
