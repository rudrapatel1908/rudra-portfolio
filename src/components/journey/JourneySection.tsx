"use client";

import { useEffect, useRef } from "react";
import { lightingStyle, useStudio } from "../studio/Studio";
import { mountTimepiece } from "./timepiece";

const stops = ["school", "lab", "people", "contests", "building", "openenv", "onward"];
const stride = "clamp(360px, 89svh, 960px)";

export default function JourneySection() {
  const { settings } = useStudio();
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current;
    if (node) return mountTimepiece(node);
  }, []);

  return (
    <section id="experience" aria-label="My journey"
      style={{ ...lightingStyle(settings), position: "relative", height: `calc(100svh + 6 * ${stride})` }}>
      {stops.map((id, index) => (
        <span key={id} id={`journey-${id}`} aria-hidden="true"
          style={{ position: "absolute", top: `calc(${index} * ${stride})`, left: 0, pointerEvents: "none" }} />
      ))}
      <div ref={host} data-weather={settings.preset} data-still={settings.paused}
        style={{ position: "sticky", top: 0, height: "100svh", width: "100%" }} />
    </section>
  );
}
