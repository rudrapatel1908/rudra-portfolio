"use client";

import DecryptedText from "../ui/DecryptedText";

import { StudioProvider, useStudio } from "../studio/Studio";
import HeroContent from "./HeroContent";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// Load the 3D scene in the browser only.
const NetworkScene = dynamic(() => import("./NetworkScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[min(72vw,34svh)] w-full items-center justify-center md:h-[460px] lg:h-[560px]">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#086c70] border-t-transparent" />
    </div>
  ),
});

export default function HeroSceneLoader() {
  return (
    <StudioProvider>
      <Experience />
    </StudioProvider>
  );
}
function Experience() {
  const { change } = useStudio();
  const [run, restart] = useState(0);
  const [progress, setProgress] = useState(1);
  const [sceneReady, setSceneReady] = useState(false);

  const [showPreloader, setShowPreloader] = useState(true);

  const [built, setBuilt] = useState(false);
  const [settled, setSettled] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const replay = useCallback(() => {
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
    window.scrollTo({ top: 0, behavior: "instant" });
    change({ paused: false });
    setBuilt(false);
    setSkipped(false);
    setSettled(false);
    setProgress(1);
    setShowPreloader(true);
    restart((v) => v + 1);
  }, [change]);
  const finishBuild = useCallback(() => setBuilt(true), []);
  const finishMove = useCallback(() => setSettled(true), []);
  const skip = useCallback(() => {
    setSkipped(true);
    setBuilt(true);
    setSettled(true);
    setShowPreloader(false);
  }, []);

  useEffect(() => {
    if (settled) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Replay the network on browser reload. Keep fresh deep links and Back/Forward intact.
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const replayReload = navigation?.type === "reload" && !media.matches;
    const previousRestoration = history.scrollRestoration;
    if (replayReload) history.scrollRestoration = "manual";
    const restored = (event?: Event) => {
      const hash = window.location.hash;
      if (replayReload && event?.type !== "hashchange") {
        if (hash) {
          history.replaceState(history.state, "", location.pathname + location.search);
        }
        if (window.scrollY !== 0) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
        return;
      }
      if (window.scrollY > 2 || (hash && hash !== "#top")) skip();
    };
    const check = () => {
      if (media.matches) skip();
    };
    restored();
    window.addEventListener("scroll", restored, { passive: true });
    window.addEventListener("pageshow", restored);
    window.addEventListener("hashchange", restored);
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    check();
    media.addEventListener("change", check);
    window.addEventListener("keydown", key);
    const old = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // Keep the page accessible even if WebGL stops delivering frames.
    const timeout = window.setTimeout(skip, showPreloader ? 15000 : 8500);
    return () => {
      window.clearTimeout(timeout);
      if (replayReload) history.scrollRestoration = previousRestoration;
      media.removeEventListener("change", check);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", restored);
      window.removeEventListener("pageshow", restored);
      window.removeEventListener("hashchange", restored);
      document.documentElement.style.overflow = old;
    };
  }, [showPreloader, settled, skip]);

  const preloaderRef = useRef<HTMLDivElement>(null);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  // Hold the last five steps for WebGL. Never skip visible count values on slow frames.
  useEffect(() => {
    if (
      !showPreloader ||
      skipped ||
      progress === 100 ||
      (progress === 95 && !sceneReady)
    )
      return;
    const id = window.setTimeout(
      () => setProgress((n) => Math.min(n + 1, 100)),
      progress < 95 ? 52 : 78,
    );
    return () => window.clearTimeout(id);
  }, [progress, sceneReady, showPreloader, skipped]);
  useEffect(() => {
    if (!showPreloader || sceneReady) return;
    const id = window.setTimeout(handleSceneReady, 8500);
    return () => window.clearTimeout(id);
  }, [handleSceneReady, sceneReady, showPreloader]);
  const canDismiss = progress === 100 && showPreloader;

  // PRELOADER ENTRANCE ANIMATION.
  useGSAP(
    () => {
      if (!preloaderRef.current) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set(
          ".preloader-brand, .preloader-mark, .preloader-title, .preloader-status, .preloader-footer",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
          },
        );

        gsap.set(".preloader-lines path", {
          strokeDashoffset: 0,
        });

        gsap.set(".preloader-node", {
          scale: 1,
        });

        return;
      }

      const intro = gsap.timeline();

      intro
        .fromTo(
          ".preloader-brand",
          { y: -12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: "power2.out",
          },
        )

        .fromTo(
          ".preloader-mark",
          {
            scale: 0.8,
            autoAlpha: 0,
            rotation: -8,
          },
          {
            scale: 1,
            autoAlpha: 1,
            rotation: 0,
            duration: 0.8,
            ease: "back.out(1.6)",
          },
          0.1,
        )

        .to(
          ".preloader-lines path",
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.09,
            ease: "power2.out",
          },
          0.35,
        )

        .fromTo(
          ".preloader-node",
          {
            scale: 0,
            transformOrigin: "center center",
          },
          {
            scale: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: "back.out(2)",
          },
          0.75,
        )

        .fromTo(
          ".preloader-title",
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
          },
          0.8,
        )

        .fromTo(
          ".preloader-status, .preloader-footer",
          { y: 8, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
          },
          0.95,
        );
    },
    {
      scope: preloaderRef,
      dependencies: [run],
      revertOnUpdate: true,
    },
  );

  // Leave 100% visible before starting the network.
  useGSAP(
    () => {
      if (!canDismiss || skipped || !preloaderRef.current) return;
      gsap.to(preloaderRef.current, {
        delay: 0.34,
        opacity: 0,
        duration: 0.48,
        ease: "power2.inOut",
        onComplete: () => setShowPreloader(false),
      });
    },
    {
      scope: preloaderRef,
      dependencies: [canDismiss, skipped, run],
      revertOnUpdate: true,
    },
  );

  // The counter can update without reconciling the rest of the portfolio.
  const content = useMemo(
    () => (
      <HeroContent
        onReplay={replay}
        playIntro={settled}
        built={built}
        skipped={skipped}
        onSettled={finishMove}
      >
        <NetworkScene
          onReady={handleSceneReady}
          playIntro={!showPreloader}
          onBuilt={finishBuild}
          skipped={skipped}
        />
      </HeroContent>
    ),
    [
      replay,
      settled,
      built,
      skipped,
      finishMove,
      handleSceneReady,
      showPreloader,
      finishBuild,
    ],
  );

  // DYNAMIC STATUS MESSAGES.
  const statusText =
    progress === 100
      ? "SYSTEM READY"
      : progress < 28
        ? "MAPPING NETWORK STRUCTURE"
        : progress < 55
          ? "CONNECTING DIGITAL NODES"
          : progress < 82
            ? "INITIALIZING 3D ENVIRONMENT"
            : "PREPARING YOUR EXPERIENCE";

  return (
    <>
      {content}
      {!settled && (
        <button
          type="button"
          onClick={skip}
          className="fixed bottom-4 right-4 z-[120] rounded-full border border-black/15 bg-white/95 px-4 py-2 font-mono text-xs text-slate-800 hover:text-[#086c70]"
        >
          Skip intro ↗
        </button>
      )}

      {/* FULL-SCREEN PRELOADER */}

      {showPreloader && (
        <div
          ref={preloaderRef}
          data-rp-boot=""
          className="fixed inset-0 z-[100] flex min-h-dvh flex-col justify-between bg-[var(--background)] px-6 pt-7 pb-16 sm:px-10 sm:pt-9"
          role="region"
          aria-label="Preparing the portfolio experience"
        >
          {/* HEADER */}

          <header className="flex items-center justify-between">
            <div className="preloader-brand text-xl font-bold tracking-tight">
              RUDRA
              <span className="text-[var(--accent)]">.</span>
            </div>

            <span className="preloader-footer font-mono text-[10px] tracking-widest text-[var(--muted)]">
              PORTFOLIO / EXPERIENCE 001
            </span>
          </header>

          {/* CUSTOM R-SHAPED NETWORK LOGO */}

          <div className="flex flex-1 flex-col items-center justify-center">
            <svg
              viewBox="-35 -35 190 190"
              className="preloader-mark h-44 w-44 sm:h-56 sm:w-56"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#086c70" strokeWidth=".55" opacity=".36">
                <circle cx="60" cy="60" r="83" strokeDasharray="1 4" />
                <circle cx="60" cy="60" r="69" />
                <path d="M-30 60H0M120 60H150M60-30V0M60 120V150" />
              </g>
              <g transform={`rotate(${progress * 3.6} 60 60)`}>
                <path d="M-23 60a83 83 0 0 1 83-83" stroke="#aa582f" />
                <circle cx="60" cy="-23" r="3" fill="#aa582f" />
                <circle cx="60" cy="143" r="2.5" fill="#086c70" />
              </g>
              <g
                className="preloader-lines"
                stroke="var(--accent)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M33 98 V22"
                  pathLength="1"
                  strokeDasharray="1 1"
                  strokeDashoffset="1"
                />
                <path
                  d="M33 22 H61 C88 22 88 61 61 61 H33"
                  pathLength="1"
                  strokeDasharray="1 1"
                  strokeDashoffset="1"
                />
                <path
                  d="M55 61 L86 98"
                  pathLength="1"
                  strokeDasharray="1 1"
                  strokeDashoffset="1"
                />
              </g>
              <g
                fill="var(--background)"
                stroke="var(--accent)"
                strokeWidth="3"
              >
                <circle className="preloader-node" cx="33" cy="98" r="4" />
                <circle className="preloader-node" cx="86" cy="98" r="4" />
              </g>
            </svg>

            <h2 className="preloader-title mt-9 text-center text-sm font-semibold tracking-[0.18em] text-[var(--foreground)] sm:text-base">
              INITIALIZING EXPERIENCE
            </h2>

            <p className="preloader-status mt-3 text-center font-mono text-[10px] tracking-widest text-[var(--muted)] sm:text-xs">
              <DecryptedText text={statusText} trigger="change" duration={statusText === "SYSTEM READY" ? 0 : 320} />
            </p>
          </div>

          {/* NUMERIC PROGRESS INDICATOR */}

          <div className="preloader-footer mx-auto w-full max-w-xl">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[9px] tracking-widest text-[var(--muted)] sm:text-[10px]">
                  PREPARING YOUR EXPERIENCE
                </span>

                <span className="font-mono text-[9px] tracking-widest text-[var(--muted)]">
                  AI · SOFTWARE · SECURITY
                </span>
              </div>

              <span
                className="font-mono text-xl font-medium tabular-nums text-[var(--accent)] sm:text-2xl"
                aria-label={`${progress} percent`}
              >
                {progress}%
              </span>
            </div>

            <div
              className="h-[3px] w-full overflow-hidden bg-[var(--accent-light)]/40"
              role="progressbar"
              aria-label="Portfolio intro"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="h-full bg-[var(--accent)] transition-none"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex justify-end">
              <span className="font-mono text-[9px] tracking-widest text-[var(--muted)]">
                RUDRA / SYSTEMS
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
