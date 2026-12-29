import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

// Edit here. Each row after the start contains C control1, control2, endpoint.
// Each leg gets one scroll interval, independent of its arc length.
export const settings = {
  scrub: {slides:1.08,plane:1.52},
  title:"Rudra Patel", subtitle:"Reviewing his journey with you",
  // Points in a normalized 1000 x 1000 coordinate space.
  desktop:[
    [526,204],
    [702,24,970,220,942,581],
    [921,866,533,906,495,676],
    [455,412,87,81,383,124],
    [684,168,336,865,493,745],
    [650,625,729,126,944,174]
  ],
  portrait:[
    [168,210],
    [378,68,949,166,901,317],
    [846,488,257,145,100,359],
    [51,486,862,560,899,459],
    [932,358,71,297,85,141],
    [235,48,723,191,885,242]
  ],
  tints:[["#c6deff","#ffe1b8"],["#c5c9ff","#a3e6fa"],["#adeee6","#ffd0bb"],
         ["#ffdda1","#fed2ca"],["#e2c7ff","#ffd8be"],["#cdbfff","#bfdfff"]]
};

const clamp=(n:number,a=0,b=1)=>Math.min(b,Math.max(a,n));

export function mountJourney(root:HTMLElement) {
  gsap.registerPlugin(ScrollTrigger,MotionPathPlugin);
  const controller=new AbortController();
  const {signal}=controller;
  const one=<T extends Element=HTMLElement>(selector:string)=>root.querySelector<T>(selector)!;
  const list=<T extends Element=HTMLElement>(selector:string)=>Array.from(root.querySelectorAll<T>(selector));
  const stage=one("[data-stage]"), route=one("[data-route]"), count=one("[data-count]");
  const slides=list("[data-chapter]"),anchors=list("[data-anchor]");
  const links=list<HTMLAnchorElement>("[data-point]"),washes=list("[data-wash]");
  const arrows=list<HTMLButtonElement>("[data-step]");
  const dialogs=list<HTMLDialogElement>("dialog");
  const pilot=one<HTMLButtonElement>("[data-pilot]"),tip=one('[role="tooltip"]');
  const svg=one<SVGSVGElement>("[data-air]"),curve=one<SVGPathElement>("[data-curve]");
  const tail=list<SVGPathElement>("[data-tail]");
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const reduced=()=>media.matches||root.dataset.paused==="true";
  let ink="",edge="";
  function palette(){
    const css=getComputedStyle(root);
    ink=css.getPropertyValue("--sea").trim()||"#086c70";
    edge=css.getPropertyValue("--copper").trim()||"#aa582f";
  }
  palette();
  const parts=slides.map(panel=>({
    text:Array.from(panel.querySelectorAll<HTMLElement>("[data-copy] > *")),
    art:panel.querySelector<HTMLElement>("[data-art]")!
  }));
  const max=slides.length-1;
  let width=0,height=0,stride=1,current=0,active=-1,airborne=0;
  let portrait=false, visible=false, hovering=false, tapped=false, focused=false;
  let frame=0,refreshFrame=0;
  let pin:ScrollTrigger|undefined,flight:ScrollTrigger|undefined;
  const canvas=one<HTMLCanvasElement>("canvas"),ctx=canvas.getContext("2d");
  let orbitFrame=0,painted=-100;
  const viewer={get open(){return dialogs.some(dialog=>dialog.open)}};
  washes.forEach((wash,i)=>{
    wash.style.setProperty("--tint",settings.tints[i][0]);
    wash.style.setProperty("--mist",settings.tints[i][1]);
  });
  function sizeOrbits(){
    const dpr=Math.min(1.4,devicePixelRatio||1,Math.sqrt(1450000/(width*height)));
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function orbit(now:number){
    orbitFrame=0;
    if(!ctx||!visible||document.hidden||viewer.open)return;
    if(now-painted>=32||reduced()){
      painted=now;
      const t=reduced()?0:now*.001,turn=Math.PI*2;
      ctx.clearRect(0,0,width,height);
      // Continuous signal across all six chapters. Movement follows the same
      // fractional page position as the artwork, even on a fast reversal.
      ctx.save();
      const baseY=portrait?.325:.78;
      const amplitude=height*(portrait?.037:.049);
      const wave=(x:number,j:number)=>height*baseY+amplitude*(
        Math.sin(x*6.8-current*1.94+t*.35+j*.095)
        +.46*Math.sin(x*12+current*1.2-t*.27-j*.23)+j*.084);
      for(let j=-5;j<=5;j++){
        ctx.strokeStyle=j===0?ink:j<0?edge:ink;
        ctx.globalAlpha=j===0?.48:.135;
        ctx.lineWidth=j===0?1.35:.8;
        ctx.beginPath();
        for(let i=0;i<=96;i++)ctx.lineTo(i*width/96,wave(i/96,j));
        ctx.stroke();
      }
      for(let k=0;k<12;k++){
        const x=(k/12+current*.137+t*.018)%1;
        const y=wave(x,0);
        ctx.fillStyle=k%3?ink:edge;
        ctx.globalAlpha=.105;
        ctx.beginPath();ctx.arc(x*width,y,7,0,turn);ctx.fill();
        ctx.globalAlpha=.8;
        ctx.beginPath();ctx.arc(x*width,y,2,0,turn);ctx.fill();
      }
      ctx.restore();
      const r=portrait?Math.min(width*.32,height*.141):Math.min(width*.19,height*.267);
      ctx.save();
      ctx.translate(width*((portrait ? .5:.733)+(reduced()?0:(current-active-.68*Math.sin(2*Math.PI*(current-active))/(2*Math.PI))*.47)),height*(portrait ? .263:.472));
      ctx.globalAlpha=reduced()?1:clamp(1-Math.abs(current-active)*2);
      for(let j=0;j<2;j++){
        const a=r*(1.36+j*.15),b=r*(.67+j*.23);
        ctx.save();ctx.rotate(-.36+j*.58+.07*Math.cos(t*.4));
        ctx.beginPath();ctx.ellipse(0,0,a,b,0,0,turn);
        ctx.strokeStyle=j?edge+"45":ink+"55";ctx.lineWidth=1;ctx.stroke();
        for(let k=0;k<3;k++){
          const u=t*(.24+j*.11)+k*turn/3+j*1.6;
          const x=Math.cos(u)*a,y=Math.sin(u)*b;
          const radius=(k?3.4:6)*(portrait ? .72:1);
          const glow=ctx.createRadialGradient(x-radius*.32,y-radius*.4,0,x,y,radius);
          glow.addColorStop(0,"#fff");glow.addColorStop(.45,["#79a6ff","#ffc85b","#62d7cf"][k]);
          glow.addColorStop(1,[ink,edge,ink][k]);
          ctx.beginPath();ctx.arc(x,y,radius,0,turn);ctx.fillStyle=glow;ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }
    if(!reduced())orbitFrame=requestAnimationFrame(orbit);
  }
  function wake(){cancelAnimationFrame(orbitFrame);orbit(performance.now())}
  function placeTip(){
    if(!tip.hasAttribute("data-open"))return;
    const r=pilot.getBoundingClientRect(),box=stage.getBoundingClientRect();
    const w=tip.offsetWidth,h=tip.offsetHeight;
    const x=clamp((r.left+r.right-w)/2-box.left,10,width-w-10);
    const y=clamp(r.top-box.top>h+20?r.top-box.top-h-10:r.bottom-box.top+10,10,height-h-10);
    tip.style.transform="translate3d("+x+"px,"+y+"px,0)";
  }
  function tooltip(){
    const open=(hovering||tapped||focused)&&!viewer.open;
    pilot.toggleAttribute("data-open",open);
    pilot.setAttribute("aria-expanded",String(open));
    tip.toggleAttribute("data-open",open);
    tip.setAttribute("aria-hidden",String(!open));
    placeTip();
  }
  function dismiss(){hovering=tapped=focused=false;tooltip()}
  pilot.addEventListener("pointerenter",e=>{hovering=e.pointerType==="mouse";tooltip()},{signal});
  pilot.addEventListener("pointerleave",()=>{hovering=false;tooltip()},{signal});
  pilot.addEventListener("focus",()=>{focused=pilot.matches(":focus-visible");tooltip()},{signal});
  pilot.addEventListener("blur",dismiss,{signal});
  pilot.addEventListener("click",()=>{focused=false;tapped=!tapped;tooltip()},{signal});
  document.addEventListener("pointerdown",e=>{
    if(e.target instanceof Node&&!pilot.contains(e.target))dismiss();
  },{signal});

  function checkHit(){
    if(frame||!visible)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(active<0)return;
      const r=pilot.getBoundingClientRect();
      const targets=[...arrows,route,...Array.from(slides[active].querySelectorAll("a,button"))];
      pilot.toggleAttribute("data-clear",targets.some(el=>{
        const b=el.getBoundingClientRect();
        return r.right>b.left&&r.left<b.right&&r.top<b.bottom&&r.bottom>b.top;
      }));
      placeTip();
    });
  }
  type Leg={tween:gsap.core.Tween;length:number;before:number};
  let legs:Leg[]=[];
  function fly(n:number){
    if(!legs.length)return;
    airborne=clamp(n,0,max);
    const i=Math.min(max-1,Math.floor(airborne)),u=airborne-i;
    const leg=legs[i];
    if(u===0||u===1)leg.tween.progress(u===0?0.000001:0.999999);
    leg.tween.progress(u);
    const distance=leg.before+leg.length*u;
    const step=Math.min(35,width*.026);
    tail.forEach((stroke,k)=>stroke.setAttribute("stroke-dashoffset",String((k+1)*step-distance)));
    checkHit();
  }
  function buildPath(){
    legs.forEach(leg=>leg.tween.kill());
    legs=[];
    svg.setAttribute("viewBox","0 0 "+width+" "+height);
    const [origin,...rows]=(portrait?settings.portrait:settings.desktop).map(row=>
      row.map((n,i)=>{
        const size=i%2?height:width;
        return clamp(n*size/1000,34,size-34);
      }));
    if(!portrait&&height<580)rows[4][5]=height*.31;
    let start=origin,total=0,whole="M"+start.join(" ");
    for(const row of rows){
      const d="M"+start.join(" ")+" C"+row.join(" ");
      curve.setAttribute("d",d);
      const length=curve.getTotalLength();
      const tween=gsap.to(pilot,{duration:1,paused:true,ease:"none",immediateRender:false,
        motionPath:{path:d,autoRotate:true,resolution:40}});
      legs.push({tween,length,before:total});
      total+=length;whole+=" C"+row.join(" ");start=row.slice(-2);
    }
    curve.setAttribute("d",whole);
    tail.forEach(stroke=>{
      stroke.setAttribute("d",whole);
      stroke.setAttribute("stroke-dasharray",(Math.min(35,width*.026)+.5)+" "+(total+500));
    });
    fly(airborne);
  }

  // The rest of the portfolio owns Lenis. Every control follows a real anchor.
  function navigate(i:number){
    if(i<0||i>max)return;
    if(reduced())anchors[i].scrollIntoView({block:"start",behavior:"instant"});
    else links[i].click();
  }
  function updateHash(){
    if(active<0||!visible||viewer.open)return;
    const rect=root.getBoundingClientRect();
    if(rect.top>1||rect.bottom<height-2)return;
    const hash="#"+anchors[active].id;
    if(location.hash!==hash)history.replaceState(history.state,"",hash);
  }
  function render(n:number){
    current=clamp(n,0,max);
    const i=Math.round(current);
    if(active!==i){
      active=i;
      count.textContent=String(i+1).padStart(2,"0");
      arrows[0].disabled=i===0;arrows[1].disabled=i===max;
      slides.forEach((panel,k)=>{
        panel.inert=k!==i;
        panel.setAttribute("aria-hidden",String(k!==i));
        panel.style.visibility=k===i?"visible":"hidden";
        if(k!==i)panel.style.opacity="0";
        links[k].toggleAttribute("data-past",k<i);
        if(k===i)links[k].setAttribute("aria-current","step");
        else links[k].removeAttribute("aria-current");
      });
      updateHash();
    }
    route.style.setProperty("--done",String(current/max));
    washes.forEach((wash,k)=>wash.style.opacity=String(Math.max(0,1-Math.abs(k-current))));
    const delta=current-i,phase=reduced()?0:delta-.68*Math.sin(delta*2*Math.PI)/(2*Math.PI);
    const amount=clamp(Math.abs(phase)*2),travel=phase*width;
    gsap.set(slides[i],{x:travel*.47,opacity:1-.94*amount**2.8});
    gsap.set(parts[i].art,{x:travel*.13,y:amount*8});
    parts[i].text.forEach((node,k)=>{
      const lag=amount*(1+k*.075);
      gsap.set(node,{x:-travel*.085,y:lag*(5+k*3),opacity:1-.32*clamp((lag-.5)*1.17)});
    });
    checkHit();
  }

  let swipe:{x:number;y:number}|null=null;
  stage.addEventListener("touchstart",e=>{
    swipe=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
  },{signal,passive:true});
  stage.addEventListener("touchend",e=>{
    if(!swipe)return;
    const dx=e.changedTouches[0].clientX-swipe.x,dy=e.changedTouches[0].clientY-swipe.y;
    if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.4)navigate(active+(dx>0?1:-1));
    swipe=null;
  },{signal,passive:true});
  stage.addEventListener("touchcancel",()=>{swipe=null},{signal});
  arrows.forEach((button,k)=>button.addEventListener("click",()=>navigate(active+(k?1:-1)),{signal}));
  window.addEventListener("keydown",e=>{
    if(e.key==="Escape")dismiss();
    if(!visible||viewer.open||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented)return;
    if(e.target instanceof Element&&e.target.closest("input, textarea, select, [contenteditable=true]"))return;
    const rect=root.getBoundingClientRect();
    if(rect.top>1||rect.bottom<height-2)return;
    const step=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;
    if(step){e.preventDefault();navigate(active+step)}
  },{signal});
  const photos=list<HTMLButtonElement>("[data-expand]");
  dialogs.forEach((dialog,i)=>{
    photos[i].addEventListener("click",()=>{
      dismiss();root.setAttribute("data-modal","");
      dialog.showModal();
    },{signal});
    dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()},{signal});
    dialog.addEventListener("close",()=>{
      root.removeAttribute("data-modal");
      if(root.isConnected)photos[i].focus({preventScroll:true});
      wake();
    },{signal});
  });

  const firstHash=anchors.findIndex(a=>location.hash==="#"+a.id);
  function measure(){
    width=root.clientWidth||innerWidth;
    height=innerHeight;
    portrait=width<=760&&height>=width;
    stride=Math.round(clamp(width*.78+height*.15,520,1500));
    root.style.setProperty("--vh",height+"px");
    root.style.height=height+max*stride+"px";
    anchors.forEach((anchor,i)=>anchor.style.top=i*stride+"px");
    sizeOrbits();buildPath();wake();
  }
  function staticScroll(){
    if(!reduced()||!visible)return;
    const n=clamp(Math.round(-root.getBoundingClientRect().top/stride),0,max);
    if(n!==active){render(n);fly(n);painted=-100;wake()}
    updateHash();
  }
  function stopTriggers(){
    const a=pin?.animation,b=flight?.animation;
    flight?.kill();pin?.kill();a?.kill();b?.kill();
    pin=flight=undefined;
  }
  function setup(){
    stopTriggers();
    root.toggleAttribute("data-static",reduced());
    measure();
    const p=clamp(-root.getBoundingClientRect().top/stride,0,max);
    render(reduced()?Math.round(p):p);
    fly(reduced()?Math.round(p):p);
    if(!reduced()){
      const slidesState={p:0},flightState={p:0};
      const common={trigger:root,start:"top top",end:()=>"+="+stride*max};
      pin=ScrollTrigger.create({...common,pin:stage,pinSpacing:false,scrub:settings.scrub.slides,
        animation:gsap.to(slidesState,{p:max,duration:1,ease:"none",paused:true,onUpdate:()=>render(slidesState.p)}),
        onEnter:()=>updateHash(),onEnterBack:()=>updateHash()});
      flight=ScrollTrigger.create({...common,scrub:settings.scrub.plane,
        animation:gsap.to(flightState,{p:max,duration:1,ease:"none",paused:true,onUpdate:()=>fly(flightState.p)})});
    }
    root.setAttribute("data-ready","");
    cancelAnimationFrame(refreshFrame);
    refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
  }
  gsap.set(pilot,{transformOrigin:"50% 50%"});
  setup();
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(!visible)dismiss();
    else{staticScroll();checkHit();updateHash()}
    wake();
  });
  observer.observe(root);
  if(firstHash>=0)requestAnimationFrame(()=>{
    if(!signal.aborted&&location.hash==="#"+anchors[firstHash].id)
      anchors[firstHash].scrollIntoView({behavior:"instant",block:"start"});
  });
  let timer=0;
  window.addEventListener("resize",()=>{
    clearTimeout(timer);
    timer=window.setTimeout(()=>{
      measure();ScrollTrigger.refresh();staticScroll();render(current);fly(airborne);
    },130);
  },{signal});
  const prefs=new MutationObserver(records=>{
    palette();
    painted=-100;
    if(records.some(r=>r.attributeName==="data-paused"))setup();
    wake();
  });
  prefs.observe(root,{attributes:true,attributeFilter:["data-paused","data-light"]});
  media.addEventListener("change",setup,{signal});
  document.addEventListener("visibilitychange",wake,{signal});
  window.addEventListener("scroll",staticScroll,{passive:true,signal});
  return ()=>{
    controller.abort();observer.disconnect();prefs.disconnect();
    clearTimeout(timer);cancelAnimationFrame(refreshFrame);
    cancelAnimationFrame(orbitFrame);cancelAnimationFrame(frame);
    stopTriggers();legs.forEach(leg=>leg.tween.kill());
    dialogs.forEach(dialog=>{if(dialog.open)dialog.close()});
    root.removeAttribute("data-ready");root.removeAttribute("data-modal");
    root.style.removeProperty("height");
    root.style.removeProperty("--vh");
  };
}
