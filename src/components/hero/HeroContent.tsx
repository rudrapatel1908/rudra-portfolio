"use client";
import { AboutLinks, AboutStory, SkillMarquee } from "../about/AboutStory";

import DecryptedText from "../ui/DecryptedText";

import { useRef, useState, useCallback, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  useStudio,
  StudioSwitch,
  StudioPanel,
  Atmosphere,
  lightingStyle,
} from "../studio/Studio";
import "../about/about-studio.css";
import LiquidButton from "../ui/LiquidButton";
import Tagline from "./Tagline";
import AsciiPortrait from "../about/AsciiPortrait";
import WorkSection from "../work/WorkSection";
import JourneySection from "../journey/JourneySection";
import ContactSection from "../contact/ContactSection";
import Link from "next/link";
import { usePortfolioScroll } from "../../hooks/usePortfolioScroll";
import { MagneticLink, MagneticWord, NavigationLink } from "./HeroInteractions";
import { motion, useReducedMotion } from "motion/react";

type HeroContentProps = {
  playIntro: boolean;
  children: ReactNode;
  built: boolean;
  skipped: boolean;
  onReplay: () => void;
  onSettled: () => void;
};

const navigation = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function HeroContent({
  playIntro,
  children,
  built,
  skipped,
  onReplay,
  onSettled,
}: HeroContentProps) {
  const reduceMotion = useReducedMotion();
  const { settings, change } = useStudio();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const page = useRef<HTMLElement>(null);
  usePortfolioScroll(page, playIntro);

  const slot = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  // The same canvas moves from the centre to its responsive grid position.
  useGSAP(
    () => {
      const anchor = slot.current;
      const canvas = stage.current;
      const paper = grid.current;
      if (!anchor || !canvas || !paper) return;
      if (skipped || reduceMotion || playIntro) {
        gsap.set(canvas, { x: 0, y: 0, scale: 1 });
        gsap.set(paper, { opacity: 0 });
        return;
      }
      const position = () => {
        const box = anchor.getBoundingClientRect();
        const size = Math.max(1, Math.min(box.width, box.height));
        gsap.set(canvas, {
          x: (window.innerWidth - box.width) / 2 - box.left,
          y: (window.innerHeight - box.height) / 2 - box.top,
          scale: Math.min(
            1.8,
            (Math.min(window.innerWidth, window.innerHeight) * 0.94) / size,
          ),
        });
      };
      position();
      if (!built) {
        const observer = new ResizeObserver(position);
        observer.observe(anchor);
        window.addEventListener("resize", position);
        return () => {
          observer.disconnect();
          window.removeEventListener("resize", position);
        };
      }
      gsap
        .timeline({ onComplete: onSettled })
        .to(paper, { opacity: 0, duration: 0.74 }, 0)
        .to(
          canvas,
          { x: 0, y: 0, scale: 1, duration: 1.08, ease: "power3.inOut" },
          0,
        );
    },
    {
      dependencies: [built, skipped, reduceMotion, onSettled, playIntro],
      revertOnUpdate: true,
    },
  );

  // Motion begins only once the canvas has reached its final position.
  function reveal(delay: number, distance = 16) {
    return {
      initial: false as const,
      animate: {
        opacity: playIntro ? 1 : 0,
        y: playIntro ? 0 : distance,
      },
      transition: {
        duration: playIntro && !skipped && !reduceMotion ? 0.62 : 0,
        delay: playIntro && !skipped && !reduceMotion ? delay : 0,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    };
  }

  return (
    <main
      ref={page}
      id="top"
      tabIndex={-1}
      inert={!playIntro}
      className="min-h-screen overflow-clip bg-background text-foreground"
    >
      <LiquidButton root={page} />
      <div
        className="rp-hero"
        data-weather={settings.preset}
        data-adjusting={open}
        data-still={settings.paused}
        data-ready={playIntro}
        style={lightingStyle(settings)}
        onPointerMove={(e) => {
          if (
            !playIntro ||
            open ||
            reduceMotion ||
            settings.paused ||
            e.pointerType !== "mouse"
          )
            return;
          e.currentTarget.style.setProperty(
            "--lx",
            73 + (8 * e.clientX) / window.innerWidth + "%",
          );
          e.currentTarget.style.setProperty(
            "--ly",
            44 + (10 * e.clientY) / window.innerHeight + "%",
          );
        }}
      >
        <Atmosphere />
        <div
          ref={grid}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#086c7019 1px,transparent 1px),linear-gradient(90deg,#086c7019 1px,transparent 1px)",
            backgroundSize: "36px 36px",
            backgroundPosition: "center",
            maskImage:
              "radial-gradient(ellipse at center,black 32%,transparent 78%)",
          }}
        />
        <div className="rp-wrap">
          <motion.header
            {...reveal(0, -16)}
            className="flex min-h-20 items-center justify-between gap-3 border-b border-[var(--border)]"
          >
            <Link
              href="/"
              className="rounded-sm text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-2xl"
            >
              RUDRA PATEL<span className="text-accent">.</span>
            </Link>
            <nav
              aria-label="Main"
              className="hidden items-center gap-8 text-sm font-medium lg:flex"
            >
              {navigation.map(({ href, label }) => (
                <NavigationLink key={href} href={href} paused={settings.paused}>
                  <DecryptedText nav text={label} trigger="hover" duration={380} enabled={!settings.paused} />
                </NavigationLink>
              ))}
            </nav>
            <div className="tools">
              <StudioSwitch open={open} toggle={() => setOpen((v) => !v)} />
              <MagneticLink href="#contact" variant="compact" arrow>
                Let&apos;s connect
              </MagneticLink>
            </div>
          </motion.header>

          <section aria-labelledby="hero-heading" className="rp-split">
            <div
              data-hero-copy
              className="relative z-10 flex min-w-0 flex-col items-start"
            >
              <motion.div {...reveal(0.06)} className="rp-label">
                <DecryptedText text="SOFTWARE ENGINEERING · AI · CYBERSECURITY" enabled={playIntro && !settings.paused} delay={330} duration={610} />
              </motion.div>
              <h1 id="hero-heading">
                <span className="rp-mask">
                  <motion.span {...reveal(0.12, 76)}>
                    I build
                  </motion.span>
                </span>{" "}
                <span className="rp-mask">
                  <motion.span {...reveal(0.24, 76)}>
                    <MagneticWord>systems.</MagneticWord>
                  </motion.span>
                </span>
              </h1>
              <motion.em {...reveal(0.42)}>
                <Tagline key={playIntro ? "live" : "intro"} ready={playIntro} paused={settings.paused} />
              </motion.em>
              <motion.p {...reveal(0.61)} className="rp-copy">
                I’m Rudra Patel, a Computer Science undergraduate at{" "}
                <strong style={{ color: "var(--sea)" }}>SRM University AP</strong>{" "}
                who enjoys building intelligent software, exploring networks and
                understanding how systems work, especially when they don’t.
              </motion.p>
              <motion.div
                {...reveal(0.76)}
                className="rp-actions flex flex-wrap items-center gap-4 sm:gap-7"
              >
                <MagneticLink href="#work" variant="primary" arrow>
                  Explore my work
                </MagneticLink>
                <MagneticLink href="/Rudra-Patel-Resume.pdf" variant="outline">
                  View résumé <span aria-hidden="true">↓</span>
                </MagneticLink>
              </motion.div>
            </div>

            {/* Mount the canvas immediately so it can report readiness behind the loader. */}
            <div
              ref={slot}
              data-hero-scene
              className="relative order-last mx-auto w-full min-w-0 max-w-[620px]"
            >
              <div ref={stage} className="relative">
                <div className="rp-shadow" aria-hidden="true" />
                {children}
              </div>
            </div>
          </section>

          <motion.footer
            {...reveal(0.9)}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] py-6 text-xs text-muted"
          >
            <span className="rp-caption">01 / NETWORK</span>
            <a href="#experience">My journey →</a>
            <div className="rp-play">
              <button
                type="button"
                onClick={() => {
                  close();
                  onReplay();
                }}
              >
                ↻ Replay intro
              </button>

              <button
                type="button"
                onClick={() => change({ paused: !settings.paused })}
              >
                {settings.paused ? "Resume motion" : "Pause motion"}
              </button>
            </div>
          </motion.footer>
        </div>
        <StudioPanel open={open && playIntro} close={close} />
      </div>
      <section
        style={{ ...lightingStyle(settings), visibility: playIntro ? "visible" : "hidden" }}
        id="about"
        data-still={settings.paused}
        aria-labelledby="about-title"
        tabIndex={-1}
        className="rp-bio flex min-h-svh flex-col justify-center gap-8 px-5 py-12 sm:px-10 md:gap-12 lg:px-16"
      >
        <div
          data-reveal
          className="rp-bio-row flex items-center gap-5 font-mono text-xs tracking-widest"
        >
          <span className="text-accent"><DecryptedText text="01 / ABOUT" enabled={playIntro && !settings.paused} delay={160} /></span>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
          <a
            href="#top"
            className="py-3 hover:text-accent focus-visible:outline-2"
          >
            BACK TO TOP ↑
          </a>
        </div>
        <div className="rp-bio-row grid items-center gap-8 md:grid-cols-2 lg:gap-14">
          {playIntro ? (
            <div className="rp-print"><AsciiPortrait /></div>
          ) : (
            <div
              aria-hidden="true"
              className="mx-auto aspect-[4/5] w-full max-w-[430px] mb-[52px] md:max-w-[min(430px,57svh)]"
            />
          )}
          <div className="max-w-xl space-y-6 text-base leading-7 sm:text-lg sm:leading-8">
            <h2
              id="about-title"
              data-reveal
              className="text-5xl font-semibold leading-[1.04] tracking-tight lg:text-7xl"
            >
              Still curious?
              <br />
              <em>
                <DecryptedText
                  text="Me too."
                  enabled={playIntro && !settings.paused}
                  delay={200}
                  duration={1400}
                />
              </em>
            </h2>
            <AboutStory />
            <p
              data-reveal
              className="font-mono text-xs tracking-wider rp-disciplines"
            >
              B.TECH · COMPUTER SCIENCE AND ENGINEERING
            </p>
            <AboutLinks github="https://github.com/rudrapatel1908" linkedin="https://www.linkedin.com/in/rudra-patel-7000a7324/" paused={settings.paused} />
          </div>
        </div>
        <SkillMarquee paused={settings.paused || !playIntro} />
      </section>
      <div style={{ visibility: playIntro ? "visible" : "hidden" }}>
        <WorkSection />
        <JourneySection />
        <ContactSection />
      </div>
    </main>
  );
}
