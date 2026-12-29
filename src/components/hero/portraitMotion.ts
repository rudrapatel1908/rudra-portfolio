import { portraitRenderer } from "./portraitRenderer";
import { letterCloth } from "./letterCloth";

export function mountPortrait(canvas:HTMLCanvasElement, photo:HTMLImageElement, button:HTMLButtonElement, paused=false){
  const texture=document.createElement("canvas");
  const draw=portraitRenderer(texture,photo);
  const ctx=canvas.getContext("2d");
  if(!draw || !ctx) return;
  canvas.width=texture.width;canvas.height=texture.height;
  const cloth=letterCloth(texture,ctx);
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const quiet=()=>paused||reduce.matches;
  const events=new AbortController(), options={signal:events.signal};
  let visible=false,seen=button.hasAttribute("data-seen"),hover=false,ignore=false;
  let pinned=button.getAttribute("aria-pressed")==="true",opening=false;
  let amount=pinned?1:0,lastAmount=-1,frame=0,previous=0,acc=0;
  let moving=false,drag=-1,downX=0,downY=0,px=0,py=0,travel=false;
  let intro=0,timer=0,phase=0,lastPhase=0,suppressUntil=0;
  function stop(){
    cancelAnimationFrame(frame);clearTimeout(timer);
    frame=timer=previous=acc=0;
  }
  function wake(){
    clearTimeout(timer);
    if(visible&&!frame) frame=requestAnimationFrame(paint);
  }
  function paint(now:number){
    frame=0;
    if(!visible||!ctx||!draw) return;
    const dt=previous?Math.min(50,now-previous):16.67;
    previous=now;
    const goal=opening||pinned||drag>=0||(hover&&!ignore)?1:0;
    amount=quiet()?goal:goal?Math.min(1,amount+dt/(drag>=0?200:420)):Math.max(0,amount-dt/490);
    if(moving){
      acc+=dt;
      while(acc>=16.66){moving=cloth.step();acc-=16.66;}
      if(!moving) cloth.rest();
    }
    if(amount!==lastAmount || (amount===1&&!quiet()&&now-lastPhase>160)){
      draw(amount,phase++);lastAmount=amount;lastPhase=now;
    }
    if(moving&&amount===1) cloth.render();
    else ctx.drawImage(texture,0,0);
    if(moving||amount!==goal) wake();
    else {
      previous=0;
      if(goal&&!quiet()) timer=window.setTimeout(wake,185);
    }
  }
  function update(){
    button.setAttribute("aria-pressed",String(pinned));
    // The first touch pins ASCII. Only then does the image claim vertical swipes.
    canvas.style.touchAction=pinned&&!quiet()?"none":"pan-y pinch-zoom";
    canvas.style.cursor=quiet()?"pointer":drag>=0?"grabbing":"grab";
    const hint=button.querySelector<HTMLElement>("[data-hint]");
    if(hint) hint.textContent=quiet()?(pinned?"Show photo":"View ASCII"):
      drag>=0?"Release to settle":pinned?"Pull · tap for photo":hover?"Drag to pull":"View ASCII ↗";
    wake();
  }
  function point(e:PointerEvent){
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height];
  }
  canvas.addEventListener("pointerenter",e=>{
    if(e.pointerType==="touch") return;
    hover=true;opening=false;[px,py]=point(e);update();
  },options);
  canvas.addEventListener("pointerleave",()=>{
    hover=false;ignore=false;update();
  },options);
  canvas.addEventListener("pointerdown",e=>{
    if(quiet()||!e.isPrimary||e.button!==0||(e.pointerType==="touch"&&!pinned)) return;
    drag=e.pointerId;travel=false;downX=e.clientX;downY=e.clientY;
    canvas.setPointerCapture(drag);
    const [x,y]=point(e);
    cloth.take(x,y);moving=true;opening=ignore=false;update();
  },options);
  canvas.addEventListener("pointermove",e=>{
    if(quiet()||!e.isPrimary) return;
    const [x,y]=point(e);
    if(e.pointerId===drag){
      if(Math.hypot(e.clientX-downX,e.clientY-downY)>5) travel=true;
      cloth.pull(x,y);
    }else if(hover&&!ignore&&e.pointerType!=="touch") cloth.wind(x,y,x-px,y-py);
    else return;
    px=x;py=y;moving=true;wake();
  },options);
  function release(){
    if(drag<0) return;
    if(travel) suppressUntil=performance.now()+350;
    const id=drag;drag=-1;
    if(canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    cloth.release();update();
  }
  for(const event of ["pointerup","pointercancel","lostpointercapture"])
    canvas.addEventListener(event,release,options);
  button.addEventListener("click",e=>{
    if(e.detail&&performance.now()<suppressUntil) return;
    pinned=!pinned;opening=false;ignore=hover&&!pinned;update();
  },options);
  function clear(){
    release();cloth.rest();moving=hover=opening=ignore=false;
    clearTimeout(intro);update();
  }
  window.addEventListener("blur",clear,options);
  reduce.addEventListener("change",clear,options);
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(!visible){stop();clear();return;}
    if(!seen&&entry.intersectionRatio>=.16){
      seen=true;button.setAttribute("data-seen","");
      if(!quiet()){
        const ink=button.querySelector<HTMLElement>("[data-ink]");
        ink?.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],
          {duration:1250,delay:220,easing:"ease-in-out",fill:"backwards"});
        if(!pinned&&!hover){
          opening=true;amount=1;
          intro=window.setTimeout(()=>{opening=false;wake();},530);
        }
      }
    }
    update();
  },{threshold:[0,.16]});
  draw(amount);ctx.drawImage(texture,0,0);canvas.style.opacity="1";
  update();observer.observe(canvas);
  return ()=>{events.abort();observer.disconnect();clear();stop();};
}
