"use client";

import { useEffect, useRef } from "react";
import { useStudio } from "../studio/Studio";
import { mountContact } from "./contactMotion";

export default function ContactSection() {
  const { settings, change } = useStudio();
  const host = useRef<HTMLElement>(null);
  const studioChange = useRef(change);
  useEffect(() => {
    studioChange.current = change;
  }, [change]);
  useEffect(() => {
    const el = host.current;
    if (el) return mountContact(el, (patch) => studioChange.current(patch));
  }, []);
  return (
    <section
      id="contact"
      ref={host}
      aria-label="Contact Rudra Patel"
      data-preset={settings.preset}
      data-paused={settings.paused}
      style={{ display: "block", width: "100%" }}
    >
      <a href="mailto:patelrudra254@gmail.com">Email Rudra Patel</a>
    </section>
  );
}
