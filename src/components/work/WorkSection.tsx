"use client";

import DecryptedText from "../ui/DecryptedText";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { connectBook, projects, screenshots } from "./sketchbook";
import { lightingStyle, useStudio } from "../studio/Studio";
import s from "./Book.module.css";

export default function WorkSection() {
  const {settings}=useStudio();
  const swipeTime=useRef(-1000);
  const paused=useRef(settings.paused);
  useEffect(()=>{
    paused.current=settings.paused;
    book.current?.pause(settings.paused);
  },[settings.paused]);
  const canvas=useRef<HTMLCanvasElement>(null);
  const book=useRef<ReturnType<typeof connectBook> | null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const touch=useRef<[number,number] | null>(null);
  const requested=useRef<number|null>(null);
  const [preview,setPreview]=useState(false);
  const [page,setPage]=useState(0);
  const [intro,setIntro]=useState(false);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const project=projects[page];
  useEffect(()=>{
    const target=canvas.current;
    if(!target) return;
    let disposed=false;
    let atlas:HTMLImageElement|null=null;
    let observer:IntersectionObserver|undefined;

    function load(original=false){
      if(disposed || !target) return;
      const img=new window.Image();
      atlas=img;
      img.decoding="async";
      img.onerror=()=>{
        if(!original) load(true);
        else setFailed(true);
      };
      img.onload=()=>{
        if(disposed) return;
        if(!target.getContext("2d")){setFailed(true);return;}
        const selected=requested.current;
        const instance=connectBook(target,img,setPage,setIntro,paused.current || selected!==null);
        book.current=instance;
        // Honour taps while downloading without restarting the opening over them.
        if(selected!==null){
          instance.go(selected);
          instance.pause(paused.current);
        }
        setReady(true);
        img.onload=null;
        img.onerror=null;
        atlas=null;
      };
      img.src=original?"/sketchbook/plates.png":"/sketchbook/plates-v2.webp";
    }

    // Warm up roughly one screen before the book becomes visible.
    if("IntersectionObserver" in window){
      observer=new IntersectionObserver(entries=>{
        if(!entries.some(entry=>entry.isIntersecting)) return;
        observer?.disconnect();
        load();
      },{rootMargin:Math.min(850,window.innerHeight)+"px 0px"});
      observer.observe(target);
    }else load();
    return ()=>{
      disposed=true;
      observer?.disconnect();
      if(atlas){atlas.onload=null;atlas.onerror=null;}
      book.current?.destroy();
      book.current=null;
    };
  },[]);
  function choose(i:number) {
    if(book.current) book.current.go(i);
    else {requested.current=i;setPage(i);}
  }
  function step(delta:number) {
    if(book.current) book.current.step(delta);
    else choose(((requested.current??page)+delta+projects.length)%projects.length);
  }
  return (
    <section id="work" aria-labelledby="work-title" tabIndex={-1} className={s.section} style={lightingStyle(settings)} data-paused={settings.paused}
      onKeyDown={e=>{
        if(e.ctrlKey||e.altKey||e.metaKey||dialog.current?.open) return;
        if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
          e.preventDefault();
          step(e.key==="ArrowLeft"?-1:1);
        }
      }}>
      <div className={s.top}>
        <span><DecryptedText text="02 / WORK" enabled={!settings.paused} delay={120} /></span>
        <h2 id="work-title">
          Project{" "}
          <em>
            <DecryptedText
              text="Sketchbook"
              enabled={!settings.paused}
              delay={200}
              duration={1400}
            />
          </em>
        </h2>
        <button type="button" disabled={!ready || settings.paused} onClick={()=>intro?book.current?.stop():book.current?.replay()}>
          <span>{intro?"Skip opening":"Replay"}</span>{!intro && <i aria-hidden="true">↻</i>}
        </button>
      </div>
      <nav className={s.index} aria-label="Project index">
        {projects.map((p,i)=>(
          <button key={p.name} type="button" aria-current={page===i?"page":undefined}
            onClick={()=>choose(i)}>
            {p.name}
          </button>
        ))}
      </nav>
      <div className={s.stage}>
        <div className={s.book}
          onClickCapture={e=>{
            if(e.detail && performance.now()-swipeTime.current<400) e.stopPropagation();
          }}
          onTouchStart={e=>{const t=e.touches[0];touch.current=e.touches.length===1?[t.clientX,t.clientY]:null;}}
          onTouchCancel={()=>{touch.current=null;}}
          onTouchEnd={e=>{
            const start=touch.current;
            touch.current=null;
            if(!start) return;
            const dx=e.changedTouches[0].clientX-start[0];
            const dy=e.changedTouches[0].clientY-start[1];
            if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.4){
              swipeTime.current=performance.now();
              step(dx<0?1:-1);
            }
          }}>
          <canvas ref={canvas} aria-hidden="true" className={s.canvas}/>
          {!ready && (failed?
            <Image src={`/sketchbook/${screenshots[page]}.webp`} alt="" fill unoptimized style={{objectFit:"contain"}}/>:
            <span className={s.loading}>Opening the sketchbook…</span>)}
          <button className={s.prev} type="button" aria-label="Previous project" onClick={()=>step(-1)}><span>←</span></button>
          <button className={s.next} type="button" aria-label="Next project" onClick={()=>step(1)}><span>→</span></button>
        </div>
      </div>
      <div className={s.details} data-opening={intro}>
        <div aria-live={intro?"off":"polite"}>
          <span>0{page+1} / 04</span>
          <h3 key={intro?"opening":page}>{project.name}</h3>
        </div>
        <div>
          <strong className={s.tag}>{project.category}</strong>
          <p>{project.summary}</p>
          <small>{project.stack}</small>
        </div>
        <div className={s.links}>
          <button type="button" onClick={()=>{if(!book.current) requested.current=page;book.current?.stop();setPreview(true);dialog.current?.showModal();}}>View interface ⤢</button>
          {project.repo && <a href={`https://github.com/rudrapatel1908/${project.repo}`} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        </div>
      </div>
      <dialog onClose={()=>setPreview(false)} ref={dialog} data-lenis-prevent="" aria-label={project.name+" interface"} className={s.dialog}
        onClick={e=>{if(e.target===dialog.current) dialog.current?.close();}}>
        <div><strong>{project.name}</strong><button type="button" onClick={()=>dialog.current?.close()}>Close ×</button></div>
        {preview && <Image src={`/sketchbook/${screenshots[page]}.webp`} alt={project.name+" project screenshot"}
          width={1360} height={680} unoptimized style={{width:"100%",height:"auto"}} />}
      </dialog>
    </section>
  );
}
