"use client";

import DecryptedText from "../ui/DecryptedText";

import { useEffect, useRef } from "react";
import { useStudio, lightingStyle } from "../studio/Studio";
import s from "./Contact.module.css";

const email = "patelrudra254@gmail.com";
const questions = [
  ["What kinds of opportunities interest you?", "I’m looking for software engineering internships and research opportunities in applied AI or cybersecurity. I’m especially interested in search systems, Python backends and network security."],
  ["What should I include in my first email?", "Tell me what you’re building, where I could help and any dates that matter. A job description or project link is useful too."],
  ["Can we team up for a hackathon?", "Yes. Send me the event link, dates and your idea. I can help with backend development, search or integrating AI into the prototype."],
  ["Where can I see your code?", "The Project Sketchbook links to the public repositories. If you have a question about a design decision or a test result, send it my way."]
];

// Paint only the small button surfaces while interacting. CSS supplies the resting finish.
function bindMetal(button: HTMLButtonElement, signal: AbortSignal) {
  const canvas = button.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0, last = 0, active = false, strength = 0;
  let x = 0, y = 0, tx = 0, ty = 0, originX = 0, originY = 0, pressed = -Infinity;
  let w = 0, h = 0;

  function locate(event?: PointerEvent) {
    const box = button.getBoundingClientRect();
    w = Math.round(box.width);
    h = Math.round(box.height);
    const scale = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) {
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
    }
    tx = event ? event.clientX - box.left : w / 2;
    ty = event ? event.clientY - box.top : h / 2;
    if (!frame) { x = tx; y = ty; }
    wake();
  }

  function wake() {
    if (!frame && !reduced.matches && !button.closest('[data-paused="true"]')) frame = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    frame = 0;
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    if (reduced.matches || button.closest('[data-paused="true"]') || document.hidden) { strength = 0; return; }
    const dt = Math.min(48, now - last);
    last = now;
    const follow = 1 - Math.exp(-dt / 65);
    x += (tx - x) * follow;
    y += (ty - y) * follow;
    strength += ((active ? 1 : 0) - strength) * (1 - Math.exp(-dt / 110));
    const age = (now - pressed) / 720;
    const phase = now / 760;
    if (strength > .005) {
      // Asymmetric moving reflections around a dark depression at the pointer.
      ctx.save();
      ctx.globalAlpha = strength;
      ctx.translate(x, y);
      ctx.rotate(.22 * Math.sin(phase));
      ctx.scale(1.6, 1);
      const well = ctx.createRadialGradient(0, 0, 0, 0, 0, h * 1.05);
      well.addColorStop(0, "#140b0ae0");
      well.addColorStop(.32, "#1a0d0c90");
      well.addColorStop(.48, "#e6a36a52");
      well.addColorStop(.54, "#ffe8be55");
      well.addColorStop(.63, "#a5cbe62d");
      well.addColorStop(1, "#b8703900");
      ctx.fillStyle = well;
      ctx.fillRect(-2*h, -2*h, 4*h, 4*h);
      ctx.restore();
      // Bent bands catch light around the pointer, with a cool glint at the edges.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i=0; i<3; i++) {
        const a = x + Math.sin(phase*1.5+i)*h*.32;
        const b = (i-1)*h*.46;
        const band = ctx.createLinearGradient(0,0,0,h);
        const tint = i===1 ? "#ffe8ba" : i===0 ? "#91caff" : "#ffaf71";
        band.addColorStop(0,tint+"d0");
        band.addColorStop(.36,tint+"0a");
        band.addColorStop(.66,tint+"10");
        band.addColorStop(1,tint+"bc");
        ctx.fillStyle = band;
        ctx.globalAlpha = strength*.68;
        ctx.beginPath();
        ctx.moveTo(a+b-19,0);
        ctx.bezierCurveTo(x+b-38,y,x+b+19,y,a+b-10,h);
        ctx.lineTo(a+b+8,h);
        ctx.bezierCurveTo(x+b+56,y,x+b-38,y,a+b+15,0);
        ctx.fill();
      }
      ctx.restore();
      const sheen = ctx.createLinearGradient(x-h, 0, x+h, h);
      sheen.addColorStop(0, "#ffdea000");
      sheen.addColorStop(.5, "#fff6cfef");
      sheen.addColorStop(.74, "#bfdaff99");
      sheen.addColorStop(1, "#ffd9af00");
      ctx.save();
      ctx.globalAlpha = strength;
      ctx.strokeStyle = sheen;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      const r = h/2 - 1;
      ctx.arc(w-h/2, h/2, r, -Math.PI/2, Math.PI/2);
      ctx.arc(h/2, h/2, r, Math.PI/2, 1.5*Math.PI);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    if (age < 1) {
      const radius = 3 + (1 - (1-age)**2) * Math.hypot(Math.max(originX,w-originX),h);
      ctx.save();
      ctx.translate(originX, originY);
      ctx.rotate(age * .25);
      for (let i = 0; i < 24; i++) {
        const turn = Math.PI/12;
        ctx.beginPath();
        ctx.moveTo(radius*.68, 0);
        ctx.lineTo(radius, 0);
        ctx.lineTo(radius*Math.cos(turn), radius*Math.sin(turn));
        ctx.closePath();
        ctx.fillStyle = i%3 === 0 ? "#fff0cc" : i%3 === 1 ? "#c5dbff" : "#de9050";
        ctx.globalAlpha = (1-age)*.35;
        ctx.fill();
        ctx.rotate(turn);
      }
      ctx.restore();
    }
    if (active || strength > .005 || age < 1) wake();
  }

  const leave = () => { active = false; wake(); };
  button.addEventListener("pointerenter", e => { active = true; locate(e); }, {signal});
  button.addEventListener("pointermove", e => locate(e), {signal});
  button.addEventListener("pointerleave", leave, {signal});
  button.addEventListener("pointercancel", leave, {signal});
  button.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") leave(); }, {signal});
  button.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    locate(e);
    originX = tx; originY = ty; pressed = performance.now();
  }, {signal});
  button.addEventListener("click", e => {
    if (e.detail !== 0) return;
    locate();
    originX = tx; originY = ty; pressed = performance.now();
  }, {signal});
  window.addEventListener("blur", leave, {signal});
  const visibility = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) leave();
  });
  visibility.observe(button);
  signal.addEventListener("abort", () => visibility.disconnect(), {once:true});
  signal.addEventListener("abort", () => cancelAnimationFrame(frame), {once:true});
}

// Each word keeps its natural layout slot. Only the painted position changes.
function scatterLine(text: string) {
  return text.split(" ").map((word, i) => (
    <span key={i}>{i > 0 ? " " : ""}<span data-word="">{word}</span></span>
  ));
}

function bindEntrance(section: HTMLElement, signal: AbortSignal) {
  const words = Array.from(section.querySelectorAll<HTMLElement>("#contact-title [data-word], [data-intro] [data-word]"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const still=()=>reduce.matches||section.dataset.paused==="true";
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const smooth = (n: number) => n * n * (3 - 2 * n);
  const seeds = words.map((el,i) => ({
    el, dx: i<5 ? [-.34,0,.34,-.23,.21][i] : Math.sin(2.4*i+1),
    dy: i<5 ? [-.5,-.8,-.4,.35,.6][i] : Math.cos(3.7*i+.4),
    depth: i<5 ? .1 : Math.sin(i*1.75+.4), delay: (i*7%13)/13 * .35 + (i<5 ? 0 : .12)
  }));
  // Measure untransformed offsets once per layout change. No scroll library or second ticker.
  const parts = Array.from(section.querySelectorAll<HTMLElement>(
    "[data-in],form label,details,footer,form"
  )).map((el,index)=>({
    el, index, top:0, value:-1, lastValue:-1,
    words:el.tagName==="FORM" ? [] : Array.from(el.querySelectorAll<HTMLElement>("[data-word]"))
  }));
  let dirty = true;
  function measure() {
    for (const item of parts) {
      let y = 0;
      let node: HTMLElement | null = item.el;
      while (node && node!==section) {
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      item.top = y;
    }
    dirty = false;
  }
  function revealRows(top:number,height:number,dt:number) {
    if (dirty) measure();
    const space = section.offsetHeight;
    let running = false;
    for (const part of parts) {
      const {el,words,index} = part;
      const y = top+part.top;
      // Shorten the last reveals so the footer always finishes by the end of the page.
      const span = Math.min(words.length ? 210 : 128,height*.29,Math.max(36,space-part.top-12));
      const immediate = still() || el.contains(document.activeElement);
      const goal = immediate ? 1 : clamp((height-y)/span);
      if (immediate || part.value<0 || y>height+80 || y<0) part.value=goal;
      else part.value+=(goal-part.value)*(1-Math.exp(-dt/80));
      if (Math.abs(goal-part.value)<.002) part.value=goal;
      else running=true;
      if (part.lastValue===part.value) continue;
      part.lastValue=part.value;
      const t=smooth(part.value);
      const k=1-t;
      if (words.length) {
        words.forEach((word,i)=>{
          const delay=(i*5%7)*.034;
          const p=smooth(clamp((part.value-delay)/(1-delay)));
          const d=(1-p)**2;
          const x=(i-(words.length-1)/2)*Math.min(38,126/words.length);
          word.style.transform=p===1?"none":
            `translate3d(${d*x}px,${d*(i%2?45:-26)}px,0) scale(${1+d*(i%2 ? .52:-.28)})`;
          word.style.opacity=String(Math.min(1,p*1.5));
          word.style.filter=p===1||p===0?"none":`blur(${d*4}px)`;
        });
      } else if (el.tagName==="FORM") {
        el.style.opacity=String(t);
        el.style.transform=k===0?"none":`perspective(950px) translateY(${32*k}px) rotateX(${-8*k}deg) rotateZ(${2*k}deg)`;
      } else {
        el.style.opacity=String(t);
        el.style.translate=k===0?"none":`${k*(index%2?9:-9)}px ${k*18}px`;
      }
    }
    return running;
  }

  // Separate wrappers let the stamp land while the plane banks and the ink appears.
  const stamp=section.querySelector<SVGSVGElement>("[data-stamp]")!;
  const flight=section.querySelector<SVGGElement>("[data-flight]")!;
  const seal=section.querySelector<SVGGElement>("[data-seal]")!;
  const ink=section.querySelector<SVGPathElement>("[data-ink]")!;
  const length=ink.getTotalLength();
  ink.style.strokeDasharray=String(length);
  function drawStamp(progress:number) {
    const land=smooth(clamp((progress-.13)/.61));
    const fly=smooth(clamp((progress-.26)/.64));
    const press=clamp((progress-.73)/.27);
    stamp.style.opacity=String(land);
    stamp.style.transform=land===1?"none":
      `perspective(800px) translate3d(${58*(1-land)}px,${-42*(1-land)}px,0) rotateY(${-40*(1-land)}deg) rotate(${18*(1-land)}deg) scale(${.64+.36*land})`;
    flight.setAttribute("transform",`translate(${-290*(1-fly)} ${94*(1-fly)-50*Math.sin(fly*Math.PI)}) rotate(${-25*(1-fly)} 200 195)`);
    flight.style.opacity=String(Math.min(1,fly*3));
    ink.style.strokeDashoffset=String(length*(1-smooth(clamp((progress-.1)/.7))));
    seal.style.opacity=String(Math.min(1,press*2));
    const z=1+.65*(1-press)**2-.1*Math.sin(press*Math.PI);
    seal.setAttribute("transform",`translate(92 126) scale(${z}) translate(-92 -126)`);
  }
  let frame = 0, last = 0, current = -1, previous = -1;
  function paint(now: number) {
    frame = 0;
    const top = section.getBoundingClientRect().top;
    const height = window.innerHeight || 1;
    // Share native scroll position with Journey and Lenis, including direct anchor jumps.
    const target = still() ? 1 : clamp((.94-top/height)/.84);
    if (current < 0 || still() || top >= height || top < -height) current = target;
    else current += (target-current)*(1-Math.exp(-Math.min(now-last,48)/98));
    const running = revealRows(top,height,Math.min(56,now-last));
    last = now;
    if (Math.abs(target-current)<.001) current = target;
    if (current !== previous) {
      previous = current;
      const width = Math.min(1220,window.innerWidth);
      const reach = Math.min(170,height*.21);
      for (const {el,dx,dy,depth,delay} of seeds) {
        const t = clamp((current-delay)/(1-delay));
        const away = (1-t)**2;
        el.style.opacity = String(smooth(clamp(t*1.8)));
        el.style.transform = t===1 ? "none" :
          `translate3d(${dx*width*.24*away}px,${dy*reach*away}px,0) scale(${1+away*(depth>0?depth*2.7:depth*.75)})`;
        el.style.filter = t>.83 || t===0 ? "none" : `blur(${(1-t)**3*6}px)`;
      }
      section.style.setProperty("--arrival",String(smooth(current)));
      drawStamp(current);
    }
    if (running || current!==target) queue();
  }
  function queue() { if (!frame) frame=requestAnimationFrame(paint); }
  window.addEventListener("scroll",queue,{passive:true,signal});
  function invalidate(){dirty=true;queue();}
  section.addEventListener("focusin",queue,{signal});
  section.addEventListener("focusout",queue,{signal});
  window.addEventListener("resize",invalidate,{signal});
  reduce.addEventListener("change",queue,{signal});
  const preferences=new MutationObserver(invalidate);
  preferences.observe(section,{attributes:true,attributeFilter:["data-paused"]});
  signal.addEventListener("abort",()=>preferences.disconnect(),{once:true});
  const resize = new ResizeObserver(invalidate);
  resize.observe(document.body);
  resize.observe(section);
  parts.forEach(({el})=>resize.observe(el));
  signal.addEventListener("abort",()=>{cancelAnimationFrame(frame);resize.disconnect();},{once:true});
  queue();
}

function attachContact(section: HTMLElement) {
  // Read local time only after hydration, never during prerender.
  const year = section.querySelector<HTMLTimeElement>("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const controller = new AbortController();
  const { signal } = controller;
  const form = section.querySelector("form")!;
  const note = form.querySelector("textarea")!;
  const mail = section.querySelector<HTMLAnchorElement>("[data-email]")!;
  const status = section.querySelector<HTMLElement>("[data-status]")!;
  const feedback = form.querySelector<HTMLElement>("[data-feedback]")!;
  const count = form.querySelector<HTMLElement>("[data-count]")!;
  const copy = section.querySelector<HTMLButtonElement>("[data-copy]")!;
  section.querySelectorAll<HTMLButtonElement>("button").forEach(button => bindMetal(button, signal));
  bindEntrance(section,signal);
  let timer = 0;

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      if (signal.aborted) return;
      status.textContent = "Email copied";
    } catch {
      if (signal.aborted) return;
      const range = document.createRange();
      range.selectNodeContents(mail);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      status.textContent = "Copy the selected email address";
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => { status.textContent = ""; }, 3200);
  }, {signal});

  form.addEventListener("input", event => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      event.target.setCustomValidity("");
    }
    feedback.textContent = "";
    count.textContent = note.value.length + " / 500";
  }, {signal});

  const send = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = send.querySelector("span")!;
  let lastPayload = "";
  let requestId = "";
  let pending = false;

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) || "").trim();
    for (const key of ["sender", "message"]) {
      if (!value(key)) {
        const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
        field.setCustomValidity("Please enter more than spaces.");
        field.reportValidity();
        return;
      }
    }
    const payload = {
      sender: value("sender"), reply: value("reply"), topic: value("topic"),
      message: value("message"), website: value("website"),
    };
    const serialized = JSON.stringify(payload);
    const controls = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input, textarea, select");
    pending = true;
    send.disabled = true;
    controls.forEach(control => { control.disabled = true; });
    form.setAttribute("aria-busy", "true");
    label.textContent = "Sending…";
    feedback.textContent = "";
    try {
      // Retry an unchanged submission with the same id if the first response was lost.
      if (serialized !== lastPayload) {
        requestId = crypto.randomUUID();
        lastPayload = serialized;
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, id: requestId }),
        signal: AbortSignal.any([signal, AbortSignal.timeout(15000)]),
      });
      const receipt = await response.json().catch(() => null);
      if (signal.aborted) return;
      if (response.ok && receipt?.ok === true) {
        form.reset();
        lastPayload = "";
        count.textContent = "0 / 500";
        feedback.textContent = "Thanks! Your message has been accepted for delivery.";
      } else if (response.status === 429) {
        feedback.textContent = "Please wait a minute before trying again.";
      } else if (response.status === 400) {
        feedback.textContent = "Check your name, email and message, then try again.";
      } else {
        feedback.textContent = "Couldn’t confirm delivery. Please retry or email " + email + ".";
      }
    } catch {
      if (!signal.aborted) feedback.textContent = "Couldn’t confirm delivery. Retry or email " + email + ".";
    } finally {
      pending = false;
      controls.forEach(control => { control.disabled = false; });
      send.disabled = false;
      label.textContent = "Send message";
      form.removeAttribute("aria-busy");
    }
  }, {signal});

  // Keep FAQ rows native and keyboard accessible.
  const rows = section.querySelectorAll("details");
  rows.forEach(row => row.addEventListener("toggle", () => {
    if (row.open) rows.forEach(other => { if (other !== row) other.open = false; });
  }, {signal}));

  const observer = new IntersectionObserver(([entry]) => {
    section.toggleAttribute("data-arrived",entry.isIntersecting);
  }, {threshold:0.04});
  observer.observe(section.querySelector("[data-stamp]")!);
  return () => {
    controller.abort();
    clearTimeout(timer);
    observer.disconnect();
  };
}

export default function ContactSection() {
  const {settings}=useStudio();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { if (ref.current) return attachContact(ref.current); }, []);
  return (
    <section className={s.contact} ref={ref} id="contact" style={lightingStyle(settings)} data-paused={settings.paused} data-light={settings.preset} aria-labelledby="contact-title">
      <div aria-hidden="true" className={s.light}/>
      <div className={s.inner}>
        <header data-in="" className={s.mast}>
          <span>04 / Contact</span><span>Anand, India &nbsp; · &nbsp; UTC +5:30</span>
        </header>
        <div className={s.lead}>
          <div className={s.invitation}>
            <h2 id="contact-title">{scatterLine("Let’s talk about")}<br/><em>{scatterLine("your project.")}</em></h2>
            <p data-intro="">{scatterLine("Hiring an intern, exploring a research question or putting together a hackathon team? I’d love to hear from you.")}</p>
          </div>
          <svg className={s.orbit} viewBox="0 0 470 230" fill="none" aria-hidden="true">
            <defs>
              <mask id="contact-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="470" height="230">
                <path data-ink="" d="M5 200C132 214 245 127 187 100S126 221 323 132" stroke="white" strokeWidth="8" />
              </mask>
            </defs>
            <path mask="url(#contact-ink)" className={s.trail} d="M5 200C132 214 245 127 187 100S126 221 323 132" stroke="var(--copper)" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="4 9"/>
          </svg>
          <div className={s.art} aria-hidden="true">
            <svg data-stamp="" viewBox="0 0 400 400" fill="none">
              <defs>
                <linearGradient id="mail-wing" x2="0.8" y2="1">
                  <stop stopColor="#FFF8F0"/><stop offset="1" stopColor="#C08552"/>
                </linearGradient>
                <linearGradient id="mail-sky" x2=".3" y2="1">
                  <stop stopColor="#4B2E2B"/><stop offset=".68" stopColor="var(--stamp)"/><stop offset="1" stopColor="#FFF8F0"/>
                </linearGradient>
              </defs>
              <g transform="rotate(9 210 202)">
                <path d="M92 36H343V354H92Z" fill="#FFF8F0" stroke="#FFF8F0" strokeWidth="17" strokeDasharray="10 7"/>
                <path d="M102 46H333V344H102Z" fill="url(#mail-sky)"/>
                <circle cx="232" cy="195" r="91" stroke="#FFF8F0" opacity=".36"/>
                <circle cx="232" cy="195" r="73" stroke="#FFF8F0" opacity=".4"/>
                <circle cx="285" cy="121" r="17" fill="#C08552"/>
                <path d="M118 70H164M141 62V78M301 246H317M309 238V254" stroke="#FFF8F0" strokeWidth="2"/>
                <text x="315" y="82" textAnchor="end" fill="#FFF8F0" fontFamily="monospace" fontSize="18">RP / IN</text>
                <path d="M102 295Q161 274 215 297T333 295V344H102Z" fill="#FFF8F0" opacity=".25"/>
                <text x="218" y="324" textAnchor="middle" fill="#4B2E2B" fontFamily="monospace" letterSpacing="5" fontSize="14">AIR MAIL</text>
                <g data-flight=""><g className={s.plane}>
                  <path d="M116 189L315 103 241 269 205 211 179 236 180 203Z" fill="#4B2E2B" opacity=".38" transform="translate(1 9)"/>
                  <path d="M116 189L315 103 180 203Z" fill="#FFF8F0"/>
                  <path d="M180 203L315 103 179 236Z" fill="#C08552"/>
                  <path d="M179 236L204 191 218 206Z" fill="#4B2E2B"/>
                  <path d="M204 191L315 103 241 269Z" fill="url(#mail-wing)"/>
                </g></g>
              </g>
              <path className={s.postmark} d="M5 305C140 346 153 275 104 275S87 348 171 239" stroke="var(--copper)" strokeWidth="2.3" strokeDasharray="6 7" strokeLinecap="round"/>
              <g data-seal=""><g transform="rotate(-13 92 126)" stroke="var(--copper)" strokeWidth="2" opacity=".82">
                <circle cx="92" cy="126" r="56"/><circle cx="92" cy="126" r="48"/>
                <path d="M51 112H133M51 140H133M145 114q15 -9 30 0t30 0M148 125q15 -9 30 0t30 0M145 136q15 -9 30 0t30 0"/>
                <text x="92" y="132" textAnchor="middle" fill="#C08552" stroke="none" fontSize="16" fontFamily="monospace">RUDRA</text>
              </g></g>
            </svg>
          </div>

        </div>
        <div className={s.pair}>
          <div className={s.info}>
            <span data-in="" className={s.tag}>01 / Write to me</span>
            <h3 data-in="">{scatterLine("Get in")} <em>{scatterLine("touch.")}</em></h3>
            <p data-in="">{scatterLine("Email me directly, connect on LinkedIn or explore the code on GitHub.")}</p>
            <div data-in="" className={s.email}>
              <a href={"mailto:"+email} data-email=""><DecryptedText text={email} trigger="hover" duration={480} enabled={!settings.paused} /></a>
              <button aria-label="Copy email address" title="Copy email address" type="button" data-copy="">
                <canvas aria-hidden="true"/>
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
                  <rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v7a2 2 0 0 0 2 2"/>
                </svg>
              </button>
            </div>
            <div className={s.status} role="status" data-status=""/>
            <div data-in="" className={s.socials}>
              <a href="https://github.com/rudrapatel1908" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
              <a href="https://www.linkedin.com/in/rudra-patel-7000a7324/" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a>
            </div>
          </div>
          <form className={s.paper} aria-label="Compose an email" action="/api/contact" method="post">
            <input name="website" type="text" tabIndex={-1} aria-hidden="true" autoComplete="off" style={{display:"none"}}/>
            <div className={s.formHead}><strong data-in="">{scatterLine("Write a note")}</strong><span data-in="">To / Rudra Patel</span></div>
            <div className={s.fields}>
              <label>Your name<input required name="sender" maxLength={60} autoComplete="name" placeholder="Full name"/></label>
              <label>Your email<input type="email" required name="reply" maxLength={120} autoComplete="email" placeholder="you@company.com"/></label>
            </div>
            <label>What’s it about?
              <select name="topic">
                <option>Project collaboration</option><option>Internship or role</option>
                <option>Research</option><option>Hackathon</option><option>Just saying hello</option>
              </select>
            </label>
            <label>Message <span className={s.count} data-count="">0 / 500</span>
              <textarea required name="message" maxLength={500} rows={3} placeholder="Tell me a little about what you’re working on…"/>
            </label>
            <button data-in="" className={s.send} type="submit"><canvas aria-hidden="true"/><span>Send message</span><svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 14 14 4M4 4H14V14"/></svg></button>
            <div data-in="" className={s.hint}>Your note goes directly to Rudra via Resend.</div>
            <div role="status" className={s.feedback} data-feedback=""/>
          </form>
        </div>
        <div className={s.faq}>
          <div><span data-in="" className={s.tag}>02 / FAQ</span><h3 data-in="">{scatterLine("Quick")} <em>{scatterLine("answers.")}</em></h3></div>
          <div className={s.rows}>
            {questions.map(([q,a])=>(
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
        <footer className={s.foot}><span>© <time data-year="" /> Rudra Patel</span><a href="#top">Back to top ↑</a></footer>
      </div>
    </section>
  );
}
