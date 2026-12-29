"use client";

import { useEffect, useRef, useState } from "react";
import "./tagline.css";

const words = ["performance", "intelligence", "security", "scalability", "efficiency", "reliability", "impact"];
const timing = { start: 350, type: 65, hold: 1000, erase: 35, gap: 100 };

function notify(word: string) {
  window.dispatchEvent(new CustomEvent("rp:word", { detail: word }));
}

export default function Tagline({ ready, paused }: { ready: boolean; paused: boolean }) {
  const slot = useRef<HTMLSpanElement>(null);
  const state = useRef({ index: 0, count: 0, deleting: false });
  const [text, setText] = useState("");

  useEffect(() => {
    const el = slot.current;
    if (!el || !ready || paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = state.current;
    let timer = 0;
    let visible = false;
    let active = false;

    function step() {
      if (!active) return;
      const word = words[cursor.index];
      const full = word + ".";
      if (!cursor.deleting && cursor.count === 0) notify(word);
      cursor.count += cursor.deleting ? -1 : 1;
      setText(full.slice(0, cursor.count));

      let delay: number = cursor.deleting ? timing.erase : timing.type;
      if (cursor.count === full.length) {
        cursor.deleting = true;
        delay = timing.hold;
      } else if (cursor.count === 0) {
        cursor.deleting = false;
        cursor.index = (cursor.index + 1) % words.length;
        delay = timing.gap;
      }
      timer = window.setTimeout(step, delay);
    }

    function sync() {
      const next = visible && !document.hidden && !reduced.matches;
      if (next === active) return;
      active = next;
      window.clearTimeout(timer);
      if (!active) {
        notify("");
        return;
      }
      if (cursor.count) notify(words[cursor.index]);
      timer = window.setTimeout(step, cursor.count ? timing.type : timing.start);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      active = false;
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      notify("");
    };
  }, [ready, paused]);

  return (
    <span className="rp-phrase" ref={slot}>
      Designed for{" "}
      <span className="sr-only">performance.</span>
      <span className="rp-slot" aria-hidden="true" data-static={paused}>
        {words.map(word => <span className="rp-measure" key={word}>{word}.</span>)}
        <span className="rp-typed">{text}</span>
      </span>
    </span>
  );
}