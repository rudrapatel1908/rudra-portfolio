"use client";

import DecryptedText from "../ui/DecryptedText";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { chapters } from "./chapters";
import { mountJourney, settings } from "./journeyMotion";
import { lightingStyle, useStudio } from "../studio/Studio";
import s from "./Journey.module.css";

function Flight() {
  return (
    <div className={s.flight}>
      <svg data-air="" aria-hidden="true" preserveAspectRatio="none" fill="none">
        <defs>
          <filter id="journey-alpha" colorInterpolationFilters="sRGB">
            <feComponentTransfer><feFuncA type="linear" slope="1.125" intercept="-0.125"/></feComponentTransfer>
          </filter>
          <mask id="journey-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%" stroke="white" strokeWidth="5" fill="none">
            {Array.from({length:9},(_,i)=><path key={i} data-tail="" opacity={(1-i/9)**1.45}/>)}
          </mask>
        </defs>
        <path data-curve="" stroke="var(--sea)" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" opacity=".68" mask="url(#journey-fade)" />
      </svg>
      <button className={s.pilot} data-pilot="" type="button" aria-label="Rudra Patel, your journey guide" aria-describedby="journey-tooltip" aria-expanded="false">
        <svg viewBox="0 0 54 44" aria-hidden="true">
          <defs><linearGradient id="journey-wing" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#f2ffff"/><stop offset=".6" stopColor="var(--sea)"/><stop offset="1" stopColor="var(--ink)"/>
          </linearGradient></defs>
          <path d="M2 3L52 22 2 41 12 22Z" fill="#fff" stroke="white" strokeWidth="3" strokeLinejoin="round"/>
          <path d="M2 3L52 22 12 22Z" fill="url(#journey-wing)"/>
          <path d="M2 41L52 22 12 22Z" fill="var(--sea)"/>
          <path d="M12 22L52 22 10 31Z" fill="var(--ink)"/>
          <path d="M12 22L52 22 13 19Z" fill="#e9faff"/>
          <path d="M2 3L13 7 9 13Z" fill="var(--copper)"/>
        </svg>
      </button>
      <div id="journey-tooltip" className={s.tooltip} role="tooltip" aria-hidden="true">
        <strong>{settings.title}</strong><span>{settings.subtitle}</span>
      </div>
    </div>
  );
}

export default function JourneySection() {
  const {settings:studio}=useStudio();
  const root=useRef<HTMLElement>(null);
  useEffect(()=>{
    if(root.current) return mountJourney(root.current);
  },[]);
  return (
    <section id="experience" style={lightingStyle(studio)} data-light={studio.preset} data-paused={studio.paused} ref={root} className={s.journey} aria-labelledby="journey-title">
      <div data-stage="" className={s.stage}>
        <div className={s.sky} aria-hidden="true">
          {chapters.map(item=><div key={item.id} data-wash="" className={s.wash}/>)}
        </div>
        <canvas aria-hidden="true" className={s.wave}/>
        <header className={s.header}>
          <h2 id="journey-title">My <span><DecryptedText text="journey." enabled={!studio.paused} delay={140} /></span></h2>
          <div className={s.controls}>
            <span><b aria-live="polite" data-count="">01</b> / {String(chapters.length).padStart(2,"0")}</span>
            <button type="button" data-step="-1" aria-label="Previous milestone">←</button>
            <button type="button" data-step="1" aria-label="Next milestone">→</button>
          </div>
        </header>
        <div className={s.track}>
          {chapters.map((c,i)=>{
            const photo=c.image==="trace"||c.image==="openenv";
            const next=chapters[(i+1)%chapters.length];
            const pic=<Image unoptimized src={"/journey/"+c.image+".webp"} alt={c.alt}
              width={c.image==="trace"?1349:photo?1242:627}
              height={c.image==="trace"?682:photo?1218:627}
              className={photo?undefined:s.object}/>;
            return (
              <article key={c.id} className={s.chapter} data-chapter="" aria-label={c.short}>
                <div className={s.copy} data-copy="">
                  <small><b >{c.date}</b> {c.place}</small>
                  <h3>{c.title}<br/><em >{c.accent}</em></h3>
                  <p>{c.text}</p>
                  <a href={"#journey-"+next.id}>{i===chapters.length-1?"Back to start ↺":"Next step · "+next.short+" →"}</a>
                </div>
                <div className={s.art} data-art="">
                  {photo?<button className={s.photo} type="button" data-expand="" aria-label={"Enlarge "+c.short+" image"}>
                    {pic}
                    <span>{c.image==="trace"?"TRACE · Hacker House Goa":"OpenEnv · Hackathon finalists"} ↗</span>
                    <i aria-hidden="true">★</i><i aria-hidden="true">✦</i>
                  </button>:pic}
                </div>
              </article>
            );
          })}
        </div>
        <nav className={s.route} data-route="" aria-label="Journey milestones">
          {chapters.map(c=><a key={c.id} data-point="" href={"#journey-"+c.id}>{c.short}</a>)}
        </nav>
        <Flight/>
      </div>
      {chapters.map(c=><span key={c.id} data-anchor="" id={"journey-"+c.id} className={s.anchor} aria-hidden="true"/>)}
      {chapters.filter(c=>c.image==="trace"||c.image==="openenv").map(c=>
        <dialog key={c.id} className={s.viewer} data-lenis-prevent="" aria-label={c.short}>
          <form method="dialog"><button className={s.close} aria-label="Close preview">×</button></form>
          <Image unoptimized src={"/journey/"+c.image+".webp"} alt={c.alt}
            width={c.image==="trace"?1349:1242} height={c.image==="trace"?682:1218}/>
        </dialog>
      )}
    </section>
  );
}
