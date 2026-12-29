"use client";

import { useEffect, useRef } from "react";
import styles from "./DecryptedText.module.css";

type Props = {
  text: string;
  trigger?: "hover" | "enter" | "change";
  duration?: number;
  delay?: number;
  enabled?: boolean;
  characters?: string;
  color?: string;
  nav?: boolean;
};

// Minimum durations in milliseconds, including the original site's shorter overrides.
const pace = { navigation: 980, label: 1200, email: 1350, hero: 1500, status: 680, step: 85 };

function readable(node: HTMLElement) {
  if (!node.getClientRects().length || getComputedStyle(node).visibility !== "visible") return false;
  for (let el: HTMLElement | null = node; el; el = el.parentElement) {
    if (Number(getComputedStyle(el).opacity) < 0.55 || el.hasAttribute("inert")) return false;
  }
  return true;
}

// The real text stays in the layout. Only decorative glyphs are animated.
export default function DecryptedText({
  text, trigger = "enter", duration = 420, delay = 0, enabled = true,
  characters = "01#%+<>/XYZ79", color, nav = false,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) return;
    const host = node.closest("a,button") ?? node;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cells = Array.from(node.querySelectorAll<HTMLElement>("[data-cell] > i"));
    const pool = Array.from(characters || "01");
    const status = trigger === "change";
    const email = !!node.closest("a[href^='mailto:']");
    const minimum = nav ? pace.navigation : status ? pace.status : email ? pace.email
      : text.length > 25 ? pace.hero : pace.label;
    const length = Math.max(minimum, duration);
    const events = new AbortController();
    const options = { signal: events.signal };
    let timer = 0;
    let frame = 0;
    let busy = false;
    let observer: IntersectionObserver | undefined;

    function reset() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      busy = false;
      for (const cell of cells) {
        delete cell.dataset.symbol;
        delete cell.dataset.caret;
      }
    }

    function play(wait = 0) {
      if (busy || reduced.matches || !cells.length || duration <= 0) return;
      busy = true;
      // Intersection alone cannot tell whether GSAP has revealed the parent.
      function begin() {
        if (document.hidden || !node || !readable(node)) {
          timer = window.setTimeout(begin, 75);
          return;
        }
        let start = -1;
        let last = -1;
        function draw(time: number) {
          if (start < 0) start = time;
          const elapsed = time - start;
          if (elapsed >= length) return reset();
          const tick = Math.floor(elapsed / pace.step);
          if (tick !== last) {
            last = tick;
            const edge = Math.floor(cells.length * Math.max(0, elapsed / length - 0.1) / 0.9);
            cells.forEach((cell, index) => {
              delete cell.dataset.caret;
              if (index < edge) delete cell.dataset.symbol;
              else cell.dataset.symbol = pool[Math.floor(Math.random() * pool.length)];
              if (nav && index === edge) cell.dataset.caret = "";
            });
          }
          frame = requestAnimationFrame(draw);
        }
        frame = requestAnimationFrame(draw);
      }
      timer = window.setTimeout(begin, wait);
    }

    reduced.addEventListener("change", reset, options);
    if (status) {
      play(delay);
    } else {
      // A quick pass should still complete. Clicks and text selection use clean text.
      host.addEventListener("pointerenter", e => {
        if ((e as PointerEvent).pointerType !== "touch") play();
      }, options);
      host.addEventListener("focus", () => {
        if (host.matches(":focus-visible")) play();
      }, options);
      host.addEventListener("pointerdown", reset, options);
      if (trigger === "enter" || email) {
        if ("IntersectionObserver" in window) {
          let inside = false;
          observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
              if (!entry.isIntersecting) {
                inside = false;
                reset();
              } else if (!inside && entry.intersectionRatio >= 0.5) {
                inside = true;
                play(delay);
              }
            }
          }, { threshold: [0, 0.5] });
          observer.observe(node);
        } else play(delay);
      }
    }
    return () => {
      events.abort();
      observer?.disconnect();
      reset();
    };
  }, [characters, delay, duration, enabled, nav, text, trigger]);

  // Section tracking works for both #experience and its pinned milestones.
  useEffect(() => {
    const link = ref.current?.closest("a");
    if (!link || !nav) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    function sync() {
      if (!section || !link) return;
      const rect = section.getBoundingClientRect();
      const marker = innerHeight * 0.36;
      if (rect.top <= marker && rect.bottom > marker) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      link.removeAttribute("aria-current");
    };
  }, [nav]);

  return (
    <span ref={ref} className={styles.word} style={color ? { "--decode": color } as React.CSSProperties : undefined}>
      {Array.from(text).map((char, index) => /[a-z0-9]/i.test(char) ? (
        <span key={index} className={styles.cell} data-cell="">
          {char}<i aria-hidden="true" />
        </span>
      ) : char)}
    </span>
  );
}