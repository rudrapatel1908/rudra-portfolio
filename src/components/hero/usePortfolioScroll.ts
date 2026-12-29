"use client";

import { useEffect, type RefObject } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function usePortfolioScroll(
  root: RefObject<HTMLElement | null>,
  ready: boolean,
) {
  useEffect(() => {
    const page = root.current;
    if (!ready || !page) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.105,
        anchors: true,
      });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      const update = () => ScrollTrigger.update();
      lenis.on("scroll", update);
      gsap.ticker.add(tick);

      // Animate only the outer containers. Motion and the intro own the children.
      const copy = page.querySelector<HTMLElement>("[data-hero-copy]");
      const scene = page.querySelector<HTMLElement>("[data-hero-scene]");
      const about = page.querySelector<HTMLElement>("#about");
      if (copy && scene && about) {
        gsap.to(copy, {
          y: -34, opacity: 0.74, ease: "none",
          scrollTrigger: {
            trigger: copy, start: "top 12%", end: "bottom top", scrub: true,
          },
        });
        gsap.to(scene, {
          scale: 0.86, opacity: 0.35, ease: "none",
          scrollTrigger: {
            trigger: scene, start: "center 45%", end: "bottom top", scrub: true,
          },
        });
        gsap.from(about.querySelectorAll("[data-reveal]"), {
          opacity: 0, y: 28, stagger: 0.085, duration: 0.65, ease: "power3.out",
          scrollTrigger: { trigger: about, start: "top 88%", once: true },
        });
      }

      const refresh = requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
      return () => {
        cancelAnimationFrame(refresh);
        gsap.ticker.remove(tick);
        lenis.off("scroll", update);
        lenis.destroy();
      };
    });
    return () => { media.revert(); };
  }, [ready, root]);
}
