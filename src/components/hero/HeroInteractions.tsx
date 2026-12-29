"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

const spring = { stiffness: 310, damping: 23, mass: 0.68 };

function offset(position: number, start: number, size: number, limit: number) {
  if (size <= 0) return 0;
  const ratio = (2 * (position - start)) / size - 1;
  return Math.max(-1, Math.min(1, ratio)) * limit;
}

// Measure the stationary wrapper so the moving layer cannot chase its own bounds.
function useMagnet(horizontal: number, vertical: number) {
  const reduced = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function reset() {
    x.set(0);
    y.set(0);
  }

  function move(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      event.clientX - box.left + "px",
    );
    event.currentTarget.style.setProperty(
      "--my",
      event.clientY - box.top + "px",
    );
    x.set(offset(event.clientX, box.left, box.width, horizontal));
    y.set(offset(event.clientY, box.top, box.height, vertical));
  }

  return {
    style: reduced ? {} : { x, y },
    handlers: {
      onPointerMove: move,
      onPointerLeave: reset,
      onPointerCancel: reset,
      onBlur: reset,
    },
  };
}

function SlidingArrow() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block size-[1.15em] shrink-0 overflow-hidden"
    >
      <span className="absolute inset-0 grid place-items-center leading-none motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-full motion-safe:group-hover:-translate-y-full motion-safe:group-focus-visible:translate-x-full motion-safe:group-focus-visible:-translate-y-full">
        ↗
      </span>
      <span className="absolute inset-0 grid -translate-x-full translate-y-full place-items-center leading-none motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-0 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-x-0 motion-safe:group-focus-visible:translate-y-0">
        ↗
      </span>
    </span>
  );
}

const variants = {
  primary:
    "bg-foreground px-5 py-4 text-sm text-white group-hover:bg-[#254bd8] group-focus-visible:bg-[#254bd8] sm:px-7",
  outline:
    "border border-[var(--border)] px-5 py-4 text-sm group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent sm:px-7",
  compact:
    "border border-[var(--border)] px-3 py-2.5 text-xs group-hover:border-accent group-hover:text-accent group-focus-visible:border-accent sm:px-5 sm:text-sm",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant: keyof typeof variants;
  arrow?: boolean;
};

export function MagneticLink({
  href,
  children,
  variant,
  arrow = false,
}: ButtonProps) {
  const external = href.endsWith(".pdf") || /^https?:\/\//i.test(href);
  const magnet = useMagnet(variant === "compact" ? 4 : 6, 3);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      {...magnet.handlers}
      data-action={variant}
      className="group inline-flex min-h-11 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <motion.span
        style={magnet.style}
        className="pointer-events-none inline-flex"
      >
        <span
          className={`rp-shell inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold group-active:opacity-80 motion-safe:transition-[background-color,border-color,color,scale] motion-safe:duration-200 motion-safe:group-active:scale-95 ${variants[variant]}`}
        >
          {children}
          {arrow && <SlidingArrow />}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </span>
      </motion.span>
    </a>
  );
}

export function NavigationLink({
  href, children, paused = false,
}: { href: string; children: ReactNode; paused?: boolean }) {
  const magnet = useMagnet(2, 1.5);
  return (
    <a href={href} {...(paused ? {} : magnet.handlers)}
      className="group relative inline-flex min-h-11 items-center rounded-sm hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-safe:transition-colors">
      <motion.span style={paused ? {} : magnet.style} className="inline-block">{children}</motion.span>
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 bottom-1 size-1 -translate-x-1/2 rounded-full bg-accent opacity-0 shadow-[0_0_7px_var(--accent)] group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=location]:opacity-100 motion-safe:transition-opacity" />
    </a>
  );
}

export function MagneticWord({ children }: { children: ReactNode }) {
  const magnet = useMagnet(0, 2);
  return (
    <span {...magnet.handlers} className="inline-block">
      <motion.span style={magnet.style} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}
