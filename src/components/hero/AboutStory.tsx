"use client";

import { useEffect, useRef, useState, useId } from "react";
import s from "./AboutStory.module.css";

const previews = {
  ai: ["artificial intelligence", "Shravan · Voice RAG", "Ask in Hindi by voice or text. Shravan checks the source material before answering."],
  cyber: ["cybersecurity", "Network security", "I’m curious about how devices communicate and where a network places its trust."],
  backend: ["backend engineering", "Behind TRACE", "A Python pipeline connects image search, source checks and a record of the result."],
  gym: ["gym", "Away from the keyboard", "I like lifting weights. Progress is a little easier to measure here."],
  events: ["hackathons", "OpenEnv finalist", "My team was among 800 finalists from 31,000+ registered teams."],
} as const;
const categories={ai:"Voice AI",cyber:"Networks",backend:"Architecture",gym:"Off screen",events:"Competition"};
type Topic = keyof typeof previews;

function Art({topic}:{topic:Topic}) {
  if(topic==="events") return <span className={s.events}><span>TOP 800<small>OF 31,000+</small></span></span>;
  if(topic==="ai") return <span className={s.ai}><span className={s.wave}>
    {Array.from({length:38},(_,i)=><i key={i} style={{height:4+Math.abs(Math.sin(i*.7)*Math.cos(i*.23))*23,animationDelay:(-i*.117)+"s"}}/>)}
  </span></span>;
  return <svg className={s.art} data-topic={topic} viewBox="0 0 260 104" fill="none" stroke="currentColor" strokeWidth="1.6">
    {topic==="gym" ? <g className={s.lift} transform="rotate(-12 130 52)" fill="currentColor">
      <rect x="42" y="48" width="176" height="8" rx="4"/>
      {[54,75,167,188].map((x,i)=><rect key={x} x={x} y={i===0||i===3?32:21} width="18" height={i===0||i===3?40:62} rx="5" stroke="#bfe7df" />)}
    </g> : topic==="cyber" ? <>
      <path strokeDasharray="4 5" className={s.flow} d="M20 69 73 21 130 52 181 19 239 72 130 52 75 85 73 21 M181 19 188 87 130 52 20 69"/>
      {[[20,69],[73,21],[130,52],[181,19],[239,72],[188,87],[75,85]].map(([x,y],i)=><circle key={x} cx={x} cy={y} r={i===2?14:5} fill={i===2?"currentColor":"#ecfff8"}/>)}
      <path stroke="#fff" strokeWidth="1.75" d="M130 42l8 4v6q0 6-8 10-8-4-8-10v-6z M126 52l3 3 5-6"/>
      <circle className={s.signal} cx="130" cy="52" r="24"/>
    </> : <>
      <path d="M43 42H217" strokeDasharray="4 4" className={s.flow}/>
      {["SEARCH","CHECK","RECORD"].map((name,i)=><g key={name} transform={`translate(${44+i*86} 42)`}>
        <rect className={s.stage} style={{animationDelay:(i*.8)+"s"}} x="-19" y="-19" width="38" height="38" rx="10" fill="#effff9"/>
        {i===0?<><circle cx="-2" cy="-2" r="6"/><path d="m2 2 7 7"/></>:i===1?<path d="m-9 0 6 6L9 -6"/>:<path d="M-8 -8H8V8H-8ZM-4 -3H4M-4 2H2"/>}
        <text y="39" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none">{name}</text>
      </g>)}
    </>}
  </svg>;
}

function Keyword({topic}:{topic:Topic}) {
  const [word,title,note]=previews[topic];
  const id=useId();
  const key=useRef<HTMLButtonElement>(null);
  const panel=useRef<HTMLSpanElement>(null);
  const [active,setActive]=useState(false);
  const pinned=useRef(false);
  const timer=useRef(0);
  function close(){
    clearTimeout(timer.current);
    pinned.current=false;
    setActive(false);
  }
  function show(){
    clearTimeout(timer.current);
    window.dispatchEvent(new CustomEvent("rp:preview",{detail:id}));
    setActive(true);
  }
  function lean(pointer: React.PointerEvent<HTMLButtonElement>) {
    const card=panel.current;
    if (!card || pointer.pointerType!=="mouse") return;
    const box=pointer.currentTarget.getBoundingClientRect();
    const t=Math.min(1,Math.max(0,(pointer.clientX-box.left)/box.width));
    card.style.setProperty("--glint",t*100+"%");
    card.style.setProperty("--roll",(t-.5)*7+"deg");
  }
  function leave(){
    if(!pinned.current) timer.current=window.setTimeout(close,180);
  }
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  useEffect(()=>{
    const card=panel.current,button=key.current;
    if(!active||!card||!button) return;
    card.showPopover?.();
    const story=button.closest("div");
    function place(){
      if(!card||!button) return;
      const r=button.getBoundingClientRect();
      const w=card.offsetWidth,h=card.offsetHeight;
      if(r.bottom<0||r.top>innerHeight){close();return;}
      const bounds=story?.getBoundingClientRect();
      const left=bounds?.left??0;
      const photo=button.closest("section")?.querySelector("canvas")?.getBoundingClientRect();
      const safeTop=photo?photo.top+photo.height*.56:10;
      const beside=left>w+40;
      const x=beside?left-w-24:Math.max(10,Math.min(innerWidth-w-10,r.left+(r.width-w)/2));
      const y=beside?Math.min(innerHeight-h-12,Math.max(safeTop,r.top-h*.33)):
        bounds&&bounds.top>h+26?bounds.top-h-14:
        r.top>innerHeight/2?Math.max(10,r.top-h-14):Math.min(innerHeight-h-10,r.bottom+14);
      card.style.left=x+"px";
      card.style.top=Math.max(10,y)+"px";
    }
    place();
    const controller=new AbortController();
    const options={signal:controller.signal};
    window.addEventListener("rp:preview",e=>{if((e as CustomEvent).detail!==id) close();},options);
    window.addEventListener("scroll",place,{...options,passive:true});
    window.addEventListener("resize",place,options);
    document.addEventListener("keydown",e=>{if(e.key==="Escape") close();},options);
    document.addEventListener("pointerdown",e=>{
      if(!button.contains(e.target as Node)&&!card.contains(e.target as Node)) close();
    },options);
    return ()=>{ controller.abort();card.hidePopover?.(); };
  },[active,id]);
  return <>
    <button type="button" className={s.keyword} ref={key} aria-expanded={active}
      aria-describedby={active?id:undefined}
      onPointerMove={lean} onPointerEnter={e=>{if(e.pointerType==="mouse") show();}}
      onPointerLeave={leave}
      onFocus={e=>{if(e.currentTarget.matches(":focus-visible")) show();}}
      onBlur={close}
      onClick={()=>{if(pinned.current) close();else {pinned.current=true;show();}}}>{word}</button>
    {active&&<span popover="manual" ref={panel} id={id} role="tooltip" className={s.preview}
      onPointerEnter={()=>clearTimeout(timer.current)} onPointerLeave={leave}>
      <span className={s.surface}>
        <span className={s.meta} aria-hidden="true"><span>{categories[topic]}</span><span>0{Object.keys(previews).indexOf(topic)+1} / 05</span></span>
        <span className={s.visual} aria-hidden="true"><Art topic={topic}/></span>
        <strong>{title}</strong>{note}
      </span>
    </span>}
  </>;
}

export function AboutStory(){
  return <div data-reveal="" className={s.story}>
    <p>I’ve always been curious about what happens behind the scenes. How machines learn, how networks communicate and what makes systems vulnerable.</p>
    <p>That curiosity has drawn me towards <Keyword topic="ai"/>, <Keyword topic="cyber"/> and <Keyword topic="backend"/>. I enjoy building things from scratch, experimenting with new technologies and understanding what happens when things don’t go as planned.</p>
    <p>Beyond the screen, you’ll usually find me at the <Keyword topic="gym"/>, participating in <Keyword topic="events"/> or getting involved in the tech community.</p>
    <span className={s.instruction}><svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 3l14 6-6 2-2 6z"/></svg> <span>Explore the underlined words</span></span>
  </div>;
}

const skills=["Python","Cybersecurity","AI","Networking","Linux","Backend"];
export function SkillMarquee({paused}:{paused:boolean}){
  const track=useRef<HTMLDivElement>(null);
  const elapsed=useRef(0);
  const [held,setHeld]=useState(false);
  useEffect(()=>{
    const el=track.current;
    if(!el) return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const animation=el.animate([{transform:"translateX(0)"},{transform:"translateX(-50%)"}],{duration:41000,iterations:Infinity});
    animation.currentTime=elapsed.current;
    let visible=false,previous=scrollY,rate=1,frame=0;
    function sync(){
      if(!visible||paused||held||reduced.matches) animation.pause();
      else animation.play();
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;previous=scrollY;sync();
    });
    observer.observe(el);
    function settle(){
      rate+=(Math.sign(rate)-rate)*.095;
      animation.updatePlaybackRate(rate);
      frame=Math.abs(rate)>1.02?requestAnimationFrame(settle):0;
    }
    function scroll(){
      const delta=scrollY-previous;previous=scrollY;
      if(!visible||!delta||reduced.matches||held||paused) return;
      rate=Math.sign(delta)*(1+Math.min(3,Math.abs(delta)*.055));
      if(rate<0 && Number(animation.currentTime)<41000) animation.currentTime=Number(animation.currentTime)+410000;
      if(!frame) frame=requestAnimationFrame(settle);
    }
    sync();
    window.addEventListener("scroll",scroll,{passive:true});
    reduced.addEventListener("change",sync);
    return ()=>{
      window.removeEventListener("scroll",scroll);
      reduced.removeEventListener("change",sync);
      elapsed.current=Number(animation.currentTime);
      observer.disconnect();cancelAnimationFrame(frame);animation.cancel();
    };
  },[paused,held]);
  return <div className={s.band}>
    <div className={s.cut}><div ref={track} className={s.track}>
      {[0,1].map(i=><div key={i} aria-hidden={i===1}>{skills.map(skill=><span key={skill}>{skill}</span>)}</div>)}
    </div></div>
    {!paused&&<button type="button" aria-label={held?"Play skills marquee":"Pause skills marquee"} onClick={()=>setHeld(!held)}><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="currentColor"><path d={held?"M5 2L18 10 5 18Z":"M4 3H8V17H4ZM12 3H16V17H12Z"}/></svg></button>}
  </div>;
}

function NetworkMark({github}:{github:boolean}) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
    {github ? <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.14c-3.21.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.97.1-.75.41-1.26.74-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.3-.51-1.47.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.05.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .8Z"/> :
    <path fillRule="evenodd" d="M4 1h16q3 0 3 3v16q0 3-3 3H4q-3 0-3-3V4q0-3 3-3ZM4.5 9.4v10h3.1v-10ZM6.05 4a1.81 1.81 0 1 0 0 3.62A1.81 1.81 0 0 0 6.05 4ZM10 9.4v10h3.1v-5.1c0-1.35.32-2.46 1.9-2.46 1.56 0 1.65 1.39 1.65 2.56v5h3.13v-5.65c0-2.76-.59-4.63-3.69-4.63-1.48 0-2.53.82-2.97 1.61H13V9.4Z"/>}
  </svg>;
}

export function AboutLinks({github,linkedin,paused=false}:{github:string;linkedin:string;paused?:boolean}){
  return <div className={s.links} data-reveal="" data-quiet={paused}>
    {[github,linkedin].map((href,index)=>{
      const name=index===0?"GitHub":"LinkedIn";
      return <a key={name} className={s.link} href={href} target="_blank" rel="noopener noreferrer"
        aria-label={name+" (opens in a new tab)"}
        onPointerMove={e=>{
          if(paused||e.pointerType!=="mouse") return;
          const el=e.currentTarget,box=el.getBoundingClientRect();
          const x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
          el.style.setProperty("--spot",x*100+"% "+y*100+"%");
          el.style.setProperty("--pull-x",(x-.5)*7+"px");
          el.style.setProperty("--pull-y",(y-.5)*5+"px");
        }}
        onPointerDown={e=>{
          if(paused||matchMedia("(prefers-reduced-motion:reduce)").matches) return;
          const ripple=e.currentTarget.querySelector<HTMLElement>("[data-drop]");
          if(!ripple) return;
          const rect=ripple.parentElement!.getBoundingClientRect();
          ripple.style.left=e.clientX-rect.left+"px";
          ripple.style.top=e.clientY-rect.top+"px";
          ripple.animate([{transform:"scale(0)",opacity:.42},{transform:"scale(1)",opacity:0}],{duration:560,easing:"ease-out"});
        }}>
        <span className={s.pill}>
          <span data-drop="" aria-hidden="true"/>
          <NetworkMark github={index===0}/>{name}
          <span className={s.exit} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.65" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 12.5l9-9m-8 0h8v8"/></svg>
          </span>
        </span>
      </a>;
    })}
  </div>;
}
