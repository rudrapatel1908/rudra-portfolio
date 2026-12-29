"use client";

import { useEffect, type RefObject } from "react";
import { lightingStyle, useStudio } from "../studio/Studio";
import "./liquid-button.css";

// Decorate existing controls without replacing their links, refs, or event handlers.
const targets = [
  ['[data-action="primary"] .rp-shell, #work [data-opening] button', "ink"],
  ['[data-action="outline"] .rp-shell, [data-action="compact"] .rp-shell, #work [data-opening] a', "glass"],
  ['#work > div:first-child button', "replay"],
  ['#experience [data-step]', "float"],
  ['#experience [data-copy] a', "ink"],
  ['#contact button[type="submit"], #contact button[data-copy]', "draft"],
] as const;

export default function LiquidButton({ root }: {root: RefObject<HTMLElement|null>}) {
  const {settings}=useStudio();
  const {preset,paused}=settings;
  useEffect(()=>{
    const host=root.current;
    if(!host) return;
    const light=lightingStyle({preset,paused,power:100,blinds:100,angle:0});
    const abort=new AbortController();
    const opts={signal:abort.signal};
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    const quiet=()=>paused||reduce.matches;
    const controls:HTMLElement[]=[];
    const timers=new Map<HTMLElement,number>();
    function pulse(el:HTMLElement,kind:string){
      if(quiet()) return;
      clearTimeout(timers.get(el));
      el.dataset.flash=kind;
      timers.set(el,window.setTimeout(()=>{delete el.dataset.flash;timers.delete(el);},750));
    }
    host.style.setProperty("--lb-ink",String(light["--sea"]));
    host.style.setProperty("--lb-paper",String(light["--base"]));
    host.style.setProperty("--lb-edge",String(light["--copper"]));
    host.setAttribute("data-lb-pause", String(paused));
    const visible=new IntersectionObserver(entries=>{
      for(const entry of entries) entry.target.toggleAttribute("data-lit",entry.isIntersecting);
    });
    // Weak membership lets conditional project links be garbage-collected.
    const bound=new WeakMap<HTMLElement,AbortController>();
    function bind(scope:HTMLElement){
    for(const [selector,kind] of targets){
      scope.querySelectorAll<HTMLElement>(selector).forEach(el=>{
        if(bound.has(el)) return;
        const binding=new AbortController();
        bound.set(el,binding);
        const opts={signal:binding.signal};
        const hit=el.closest<HTMLElement>("[data-action]")??el;
        controls.push(el);
        visible.observe(el);
        el.dataset.liquid=kind;
        if(kind==="draft") return; // Contact already renders its own canvas ripples.
        function locate(e:PointerEvent){
          if(quiet()) return;
          const box=hit.getBoundingClientRect();
          const x=Math.max(0,Math.min(1,(e.clientX-box.left)/Math.max(box.width,1)));
          const y=Math.max(0,Math.min(1,(e.clientY-box.top)/Math.max(box.height,1)));
          el.style.setProperty("--lx",x*100+"%");
          el.style.setProperty("--lyp",y*100+"%");
          el.style.setProperty("--bend",((x-.5)*115+(y-.5)*55)+"deg");
        }
        hit.addEventListener("pointermove",locate,opts);
        hit.addEventListener("pointerleave",()=>el.style.removeProperty("--bend"),opts);
        hit.addEventListener("pointerdown",e=>{
          if(e.button!==0 || quiet())return;
          locate(e);
          for(const axis of ["lx","lyp"])
            el.style.setProperty("--hit-"+axis,el.style.getPropertyValue("--"+axis));
          pulse(el,"wave");
        },opts);
        hit.addEventListener("click",e=>{
          if(e.detail===0){
            el.style.setProperty("--hit-lx","50%");
            el.style.setProperty("--hit-lyp","50%");
            pulse(el,"wave");
          }
        },opts);
      });
    }
    }
    bind(host);
    const details=host.querySelector<HTMLElement>("#work [data-opening]");
    const links=new MutationObserver(()=>{
      if(!details)return;
      for(let i=controls.length-1;i>=0;i--){
        if(!controls[i].isConnected){
          bound.get(controls[i])?.abort();
          bound.delete(controls[i]);
          visible.unobserve(controls[i]);
          controls.splice(i,1);
        }
      }
      bind(details);
    });
    if(details)links.observe(details,{childList:true,subtree:true});
    const send=host.querySelector<HTMLElement>('#contact button[type="submit"]');
    send?.closest("form")?.addEventListener("submit",e=>{
      const form=e.currentTarget as HTMLFormElement;
      queueMicrotask(()=>{if(!abort.signal.aborted && form.matches(":valid"))pulse(send,"fill");});
    },opts);

    // Observe the actual current page, including changes from replay and swipes.
    const nav=host.querySelector<HTMLElement>('#work nav[aria-label="Project index"]');
    function align(){
      const active=nav?.querySelector<HTMLElement>('[aria-current="page"]');
      if(!nav||!active)return;
      nav.style.setProperty("--tab-x",active.offsetLeft+"px");
      nav.style.setProperty("--tab-w",active.offsetWidth+"px");
      nav.dataset.lens="on";
    }
    const resize=new ResizeObserver(align);
    const changes=new MutationObserver(align);
    if(nav){
      resize.observe(nav);
      nav.querySelectorAll("button").forEach(b=>resize.observe(b));
      changes.observe(nav,{attributes:true,subtree:true,attributeFilter:["aria-current"]});
      align();
    }
    return ()=>{
      abort.abort();links.disconnect();visible.disconnect();resize.disconnect();changes.disconnect();
      timers.forEach(id=>clearTimeout(id));
      controls.forEach(el=>{
        bound.get(el)?.abort();delete el.dataset.lit;delete el.dataset.liquid;delete el.dataset.flash;
        for(const key of ["lx","lyp","bend","hit-lx","hit-lyp"])el.style.removeProperty("--"+key);
      });
      if(nav){delete nav.dataset.lens;nav.style.removeProperty("--tab-x");nav.style.removeProperty("--tab-w");}
      host.removeAttribute("data-lb-pause");
      for(const key of ["lb-ink","lb-paper","lb-edge"])host.style.removeProperty("--"+key);
    };
  },[root,preset,paused]);
  return null;
}
