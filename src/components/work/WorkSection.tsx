"use client";

import { useEffect, useRef } from "react";
import { mountEdition } from "./edition";
import "./edition-fonts.css";
import { lightingStyle, useStudio } from "../studio/Studio";

export default function WorkSection() {
  const { settings } = useStudio();
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = section.current;
    if (!host) return;
    let dispose: (() => void) | undefined;
    const mount = () => {
      if (!dispose) dispose = mountEdition(host);
    };
    if (!("IntersectionObserver" in window)) {
      mount();
      return dispose;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        mount();
      }
    }, { rootMargin: "650px 0px" });
    observer.observe(host);
    return () => {
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <section id="work" aria-label="Project Sketchbook" ref={section}
      data-weather={settings.preset} data-still={settings.paused}
      style={{ ...lightingStyle(settings), minHeight: "100svh" }} />
  );
}
