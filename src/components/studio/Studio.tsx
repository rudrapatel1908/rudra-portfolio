"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { refract } from "./studioLens";

export const rigs = [
  // name, surface, ink, text, accent, copper, glow, wash, glass, shadow, bead, rim, intensity, blinds
  [
    "Daylight",
    "#fff8f0",
    "#392826",
    "#594743",
    "#086c70",
    "#aa582f",
    "#82d9c3ad",
    "#eeb48d99",
    "#fffaf1df",
    "#80532f",
    "#127875",
    "#96e8d7",
    88,
    87,
  ],
  [
    "Golden",
    "#fff1d9",
    "#402813",
    "#694329",
    "#90421c",
    "#903e19",
    "#ffb648bc",
    "#e47845a3",
    "#fff4dfeb",
    "#ad5818",
    "#b25b24",
    "#ffd486",
    93,
    35,
  ],
  [
    "Dusk",
    "#f7edf2",
    "#362543",
    "#52425f",
    "#684398",
    "#95452c",
    "#b9a1f7b0",
    "#ffac729c",
    "#fff5fae6",
    "#7a438c",
    "#7956ae",
    "#edbcaf",
    84,
    65,
  ],
  [
    "Rain",
    "#edf3f3",
    "#182d3c",
    "#394e5c",
    "#24567a",
    "#82411d",
    "#92badac9",
    "#84c8c6ae",
    "#eff7f8ec",
    "#31536b",
    "#427297",
    "#a1cdcf",
    67,
    75,
  ],
  [
    "Moonlit",
    "#0c1525",
    "#f5f1ef",
    "#c0d4de",
    "#95e2e5",
    "#edbc89",
    "#224f86db",
    "#593c9180",
    "#14223af0",
    "#98bef4",
    "#30699d",
    "#96f6ff",
    90,
    64,
  ],
] as const;
const storageKey = "rp-studio-light-v1";
type Settings = {
  preset: number;
  power: number;
  blinds: number;
  angle: number;
  paused: boolean;
};
const initial: Settings = {
  preset: 0,
  power: 88,
  blinds: 87,
  angle: 0,
  paused: false,
};
const StudioContext = createContext<{
  settings: Settings;
  change: (patch: Partial<Settings>) => void;
} | null>(null);
export function useStudio() {
  const state = useContext(StudioContext);
  if (!state) throw new Error("StudioProvider is missing");
  return state;
}
export function StudioProvider({ children }: { children: ReactNode }) {
  const [settings, set] = useState(initial);
  const [ready, enable] = useState(false);
  const change = useCallback(
    (patch: Partial<Settings>) => set((old) => ({ ...old, ...patch })),
    [],
  );
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const values = JSON.parse(localStorage.getItem(storageKey) ?? "null");
        if (
          Array.isArray(values) &&
          values.length === 4 &&
          values.every(Number.isFinite)
        ) {
          const [preset, power, blinds, angle] = values;
          if (
            Number.isInteger(preset) &&
            rigs[preset] &&
            power >= 0 &&
            power <= 100 &&
            blinds >= 0 &&
            blinds <= 100 &&
            Math.abs(angle) <= 180
          )
            change({ preset, power, blinds, angle });
        }
      } catch {
        /* Private browsing can disable storage. */
      }
      enable(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [change]);
  useEffect(() => {
    if (!ready) return;
    const { preset, power, blinds, angle } = settings;
    const save = () => {
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify([preset, power, blinds, angle]),
        );
      } catch {}
    };
    // Save presets promptly and debounce continuous slider edits.
    if (power === rigs[preset][12] && blinds === rigs[preset][13]) {
      save();
      return;
    }
    const id = window.setTimeout(save, 120);
    window.addEventListener("pagehide", save);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("pagehide", save);
    };
  }, [settings, ready]);
  return (
    <StudioContext.Provider value={{ settings, change }}>
      {children}
    </StudioContext.Provider>
  );
}

type Vars = CSSProperties & Record<string, string | number>;
export function lightingStyle({ preset, power, blinds }: Settings): Vars {
  const [, base, ink, text, sea, copper, glow, wash, glass, slat] =
    rigs[preset];
  return {
    "--base": base,
    "--ink": ink,
    "--text": text,
    "--sea": sea,
    "--copper": copper,
    "--rp-glow": glow,
    "--rp-wash": wash,
    "--glass": glass,
    "--slat": slat,
    "--line": preset === 4 ? "#c7e1ff44" : "#67473535",
    "--intensity": (power / 100) * (0.45 + 0.0061 * blinds),
    "--shade": (power / 100) * (1 - blinds / 100) * 0.46,
  };
}
export function Atmosphere() {
  return (
    <>
      <div id="rays" aria-hidden="true" />
      <div id="rain" aria-hidden="true">
        {Array.from({ length: 54 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 43) % 134) + "%",
              animationDelay: -((i * 327) % 2000) + "ms",
              animationDuration: 1250 + ((i * 13) % 37) * 31 + "ms",
            }}
          />
        ))}
      </div>
    </>
  );
}
const swatches = [
  ["#fff3d7", "#158987"],
  ["#ffe7a3", "#c95e2a"],
  ["#fcd4b1", "#7553a8"],
  ["#bedce1", "#426280"],
  ["#8ea8d6", "#0c1635"],
];
const sliders = [
  ["power", "Light intensity", 0, 100],
  ["blinds", "Blinds open", 0, 100],
  ["angle", "Network angle", -180, 180],
] as const;

export function StudioSwitch({
  open,
  toggle,
}: {
  open: boolean;
  toggle: () => void;
}) {
  const {
    settings: { preset },
  } = useStudio();
  return (
    <button
      type="button"
      id="lights"
      aria-controls="panel"
      aria-expanded={open}
      aria-label={`Studio lighting, ${rigs[preset][0]}`}
      title="Studio lighting"
      onClick={toggle}
    >
      <svg
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4.3" />
        <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
      </svg>
      <span>{rigs[preset][0]}</span>
    </button>
  );
}
export function StudioPanel({
  open,
  close,
}: {
  open: boolean;
  close: () => void;
}) {
  const reduced = useReducedMotion();
  const { settings, change } = useStudio();
  const panel = useRef<HTMLElement>(null);
  // RP Studio touch v1. A touch can end without a follow-up click.
  const presetTouch = useRef<{
    id: number; index: number; x: number; y: number;
  } | null>(null);
  const choosePreset = (index: number) => {
    const rig = rigs[index];
    if (settings.preset === index && settings.power === rig[12] &&
        settings.blinds === rig[13]) return;
    change({ preset: index, power: rig[12], blinds: rig[13] });
  };
  const drag = useRef<number[] | null>(null);
  const dismiss = useCallback(() => {
    close();
    document.getElementById("lights")?.focus({ preventScroll: true });
  }, [close]);
  useEffect(() => {
    const box = panel.current;
    if (!open || !box) return;
    const controller = new AbortController();
    const { signal } = controller;
    const cleanup = refract(box);
    box
      .querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      ?.focus({ preventScroll: true });
    const outside = (e: Event) => {
      if (
        e.target instanceof Element &&
        !box.contains(e.target) &&
        !e.target.closest("#lights")
      )
        close();
    };
    document.addEventListener("pointerdown", outside, { signal });
    document.addEventListener("focusin", outside, { signal });
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") dismiss();
        if (e.key === "Tab") {
          const items = box.querySelectorAll<HTMLElement>("button,input");
          const first = items[0],
            last = items[items.length - 1];
          if (document.activeElement === (e.shiftKey ? first : last)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          }
        }
      },
      { signal },
    );
    window.addEventListener(
      "resize",
      () => {
        box.style.left = "";
        box.style.top = "";
      },
      { signal },
    );
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) close();
    });
    watch.observe(box.parentElement!);
    return () => {
      controller.abort();
      watch.disconnect();
      cleanup();
    };
  }, [open, close, dismiss]);
  return (
    <>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter
            id="panel-glass"
            colorInterpolationFilters="sRGB"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
          >
            <feImage
              id="distortion"
              x="0"
              y="0"
              preserveAspectRatio="none"
              result="field"
            />
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="1.3"
              result="edge"
            />
            <feDisplacementMap
              in="edge"
              in2="field"
              xChannelSelector="R"
              yChannelSelector="G"
              scale="48"
              result="lens"
            />
            <feGaussianBlur in="lens" stdDeviation="10" result="frost" />
            <feColorMatrix
              in="field"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0"
              result="inner"
            />
            <feComposite in="frost" in2="inner" operator="in" result="middle" />
            <feMerge>
              <feMergeNode in="lens" />
              <feMergeNode in="middle" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      <AnimatePresence>
        {open && (
          <motion.aside
            id="panel"
            ref={panel}
            data-lenis-prevent=""
            role="dialog"
            aria-labelledby="paneltitle"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.95,
              transition: { duration: reduced ? 0 : 0.18 },
            }}
            transition={{
              duration: reduced ? 0 : 0.42,
              ease: [0.18, 0.88, 0.24, 1.04],
            }}
            onPointerMove={(e) => {
              const box = e.currentTarget,
                r = box.getBoundingClientRect();
              box.style.setProperty("--px", e.clientX - r.left + "px");
              box.style.setProperty("--py", e.clientY - r.top + "px");
              if (!drag.current) return;
              box.style.left =
                Math.max(
                  8,
                  Math.min(
                    innerWidth - box.offsetWidth - 8,
                    e.clientX - drag.current[0],
                  ),
                ) + "px";
              box.style.top =
                Math.max(
                  8,
                  Math.min(
                    innerHeight - box.offsetHeight - 8,
                    e.clientY - drag.current[1],
                  ),
                ) + "px";
            }}
          >
            <div
              className="handle"
              onPointerDown={(e) => {
                if (
                  innerWidth <= 760 ||
                  !panel.current ||
                  (e.target as Element).closest("button")
                )
                  return;
                const r = panel.current.getBoundingClientRect();
                drag.current = [e.clientX - r.left, e.clientY - r.top];
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
            >
              <strong id="paneltitle">Studio lighting</strong>
              <button
                type="button"
                aria-label="Close lighting controls"
                id="shut"
                onClick={dismiss}
              >
                ×
              </button>
            </div>
            <div className="bar" role="group" aria-label="Light presets">
              {rigs.map((rig, i) => (
                <button
                  type="button"
                  key={rig[0]}
                  aria-pressed={settings.preset === i}
                  style={
                    {
                      "--a": swatches[i][0],
                      "--b": swatches[i][1],
                    } as CSSProperties
                  }
                  onPointerDown={(e) => {
                    presetTouch.current = e.pointerType === "touch" && e.isPrimary
                      ? { id: e.pointerId, index: i, x: e.clientX, y: e.clientY }
                      : null;
                  }}
                  onPointerMove={(e) => {
                    const tap = presetTouch.current;
                    if (tap && tap.id === e.pointerId &&
                        Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 12)
                      presetTouch.current = null;
                  }}
                  onPointerCancel={() => { presetTouch.current = null; }}
                  onPointerUp={(e) => {
                    const tap = presetTouch.current;
                    presetTouch.current = null;
                    if (!tap || tap.index !== i || tap.id !== e.pointerId ||
                        Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 12) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    if (e.clientX >= rect.left && e.clientX <= rect.right &&
                        e.clientY >= rect.top && e.clientY <= rect.bottom)
                      choosePreset(i);
                  }}
                  onClick={() => choosePreset(i)}
                >
                  <b />
                  {rig[0]}
                </button>
              ))}
              <i
                id="halo"
                aria-hidden="true"
                style={{ left: 10 + settings.preset * 20 + "%" }}
              />
            </div>
            <div className="controls">
              {sliders.map(([field, name, min, max]) => (
                <div key={field}>
                  <label htmlFor={"studio-" + field}>
                    {name}
                    <output>
                      {settings[field]}
                      {field === "angle" ? "°" : "%"}
                    </output>
                  </label>
                  <input
                    type="range"
                    id={"studio-" + field}
                    min={min}
                    max={max}
                    value={settings[field]}
                    style={
                      {
                        "--amount":
                          (100 * (settings[field] - min)) / (max - min) + "%",
                      } as CSSProperties
                    }
                    onChange={(e) =>
                      change({ [field]: e.currentTarget.valueAsNumber })
                    }
                  />
                </div>
              ))}
            </div>
            <div className="bottom">
              <button
                type="button"
                onClick={() => change({ ...initial, paused: settings.paused })}
              >
                ↺ Reset to daylight
              </button>
              <button type="button" id="apply" onClick={dismiss}>
                Done
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
