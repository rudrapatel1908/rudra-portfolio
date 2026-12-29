export const projects = [
  {
    name: "TRACE", category: "Media provenance",
    stack: "Python · Solidity · web3.py", repo: "hhgoa-provenance",
    summary: "I built TRACE to check where an image appeared online. It compares sources and stores an evidence fingerprint on Polygon Amoy. TRACE has 78 automated tests.",
  },
  {
    name: "Safe Marg", category: "Road safety",
    stack: "React · FastAPI · YOLOv8", repo: "AegisRoad-v3",
    summary: "Our team of three built Safe Marg to detect road damage in photos and pin hazards on a live map. We used Avalanche Fuji to make repair records verifiable.",
  },
  {
    name: "Shravan", category: "Hindi voice search",
    stack: "Python · FAISS · BM25", repo: "---RAG-Model",
    summary: "I combined keyword and semantic search for Hindi questions. In offline tests, median retrieval time was 43 ms. All 49 queries took less than 200 ms.",
  },
  {
    name: "ID Forge", category: "Event ID builder",
    stack: "Hacker House Goa · 2026", repo: "",
    summary: "I built a badge designer for Hacker House Goa. Participants add a photo, name and team to create a personalised event pass.",
  },
];

export const screenshots = ["trace", "aegisroad", "shravan", "id-forge"];
const W=1280, H=660, half=W/2;
type Pen = CanvasRenderingContext2D;
type Sheet = HTMLCanvasElement;

function paper() {
  const c=document.createElement("canvas");
  c.width=W;
  c.height=H;
  const g=c.getContext("2d")!;
  const pixels=g.createImageData(W,H);
  let seed=715;
  for(let i=0;i<W*H;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const k=i*4, grain=(seed/4294967296-0.5)*13;
    pixels.data[k]=251+grain;
    pixels.data[k+1]=249+grain;
    pixels.data[k+2]=241+grain;
    pixels.data[k+3]=255;
  }
  g.putImageData(pixels,0,0);
  return c;
}

function plates(atlas: HTMLImageElement) {
  const texture=paper();
  return projects.map((_,i)=>{
    const sheet=document.createElement("canvas");
    sheet.width=W;
    sheet.height=H;
    const g=sheet.getContext("2d")!;
    const aw=atlas.naturalWidth/2, ah=atlas.naturalHeight/2;
    g.drawImage(texture,0,0);
    g.save();
    g.globalCompositeOperation="multiply";
    g.globalAlpha=0.94;
    g.drawImage(atlas,(i%2)*aw,Math.floor(i/2)*ah+2,aw,ah-4,44,30,W-88,H-68);
    g.restore();
    g.font="italic 16px Georgia, serif";
    g.fillStyle="#706c5e";
    g.fillText("0"+(i*2+1),31,H-20);
    g.fillText("0"+(i*2+2),W-48,H-20);
    return sheet;
  });
}

function gutter(g:Pen) {
  const shade=g.createLinearGradient(half-100,0,half+80,0);
  for(const [n,color] of [
    [0,"#45301c00"],[0.39,"#5d483713"],[0.54,"#45322748"],
    [0.554,"#211c187d"],[0.562,"#fffefc52"],[0.64,"#60463318"],[1,"#60463300"]
  ] as const) shade.addColorStop(n,color);
  g.fillStyle=shade;
  g.fillRect(half-100,0,180,H);
}

// Project a curved sheet in narrow vertical bands. The back carries
// the left half of the incoming spread. Reverse turns use the same curve.
export function renderTurn(g:Pen, a:Sheet, b:Sheet, progress:number, forward:boolean) {
  if(progress<=0 || progress>=1) {
    g.drawImage(progress<=0?a:b,0,0);
    gutter(g);
    return;
  }
  const from=forward?a:b, to=forward?b:a;
  const p=forward?progress:1-progress;
  g.drawImage(from,0,0,half,H,0,0,half,H);
  g.drawImage(to,half,0,half,H,half,0,half,H);
  gutter(g);
  const theta=p*Math.PI, raised=Math.sin(theta);
  const side=Math.cos(theta)>0?1:-1;
  const shadow=g.createLinearGradient(half,0,half+side*half,0);
  shadow.addColorStop(0,"rgba(32,22,16,"+raised*0.31+")");
  shadow.addColorStop(1,"rgba(45,37,30,0)");
  g.fillStyle=shadow;
  g.fillRect(half,0,side*half,H);
  const step=5;
  let x=0,z=0,prevX=half;
  for(let s=0;s<half;s+=step) {
    const u=(s+step/2)/half;
    const angle=theta+raised*(0.55-1.1*u);
    x+=step*Math.cos(angle);
    z+=step*Math.sin(angle);
    const scale=1/(1-z/3200);
    const edge=Math.round(half+x*scale);
    const front=edge>prevX;
    const left=Math.min(prevX,edge);
    const width=Math.abs(edge-prevX);
    if(!width) continue;
    const height=H*scale;
    const y=(H-height)*0.46-13*raised*u*u;
    g.drawImage(front?from:to,front?half+s:half-s-step,0,step,H,left,y,width,height);
    const shade=raised*(0.07+0.21*Math.sin(Math.PI*u));
    g.fillStyle="rgba(43,33,27,"+shade+")";
    g.fillRect(left,y,width,height);
    prevX=edge;
  }
}

export function connectBook(
  canvas: HTMLCanvasElement, image: HTMLImageElement,
  onPage:(index:number)=>void, onIntro:(active:boolean)=>void, paused=false,
) {
  const ctx=canvas.getContext("2d")!;
  const pages=plates(image);
  canvas.width=W;
  canvas.height=H+208;
  ctx.translate(0,104);
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  let index=0, target=0, frame=0, started=false, auto=false;
  let displayed=0;
  let time=0, duration=0, direction=true, remaining=0;
  const draw=(n:number)=>{
    ctx.clearRect(0,-104,W,H+208);
    renderTurn(ctx,pages[index],pages[target],n,direction);
  };
  let pending: {dest:number; forward:boolean} | null=null;
  function stopIntro(){
    auto=false;
    remaining=0;
    onIntro(false);
  }
  function settle() {
    cancelAnimationFrame(frame);
    frame=0;
    index=target;
    draw(0);
    displayed=index;
    onPage(index);
  }
  function tick(now:number){
    const t=Math.min(1,Math.max(0,(now-time)/duration));
    if(now<time) { frame=requestAnimationFrame(tick); return; }
    draw(t*t*(3-2*t));
    if(t>=0.5 && displayed!==target) {
      displayed=target;
      onPage(displayed);
    }
    if(t<1) frame=requestAnimationFrame(tick);
    else {
      settle();
      if(pending){
        const {dest,forward}=pending;
        pending=null;
        if(dest!==index) begin(dest,forward,650);
      } else if(auto && remaining>0) {
        remaining--;
        begin((index+1)%pages.length,true,remaining===0?760:465);
      } else if(auto) stopIntro();
    }
  }
  function begin(next:number, forward:boolean, ms:number){
    target=next;
    direction=forward;
    time=performance.now();
    duration=ms;
    if(paused || media.matches) settle();
    else frame=requestAnimationFrame(tick);
  }
  function go(next:number,forward=next>displayed){
    started=true;
    const dest=(next+pages.length)%pages.length;
    if(auto) stop();
    // Finish the current curl before switching direction.
    if(frame){
      pending=dest===target?null:{dest,forward};
      return;
    }
    if(dest!==index) begin(dest,forward,760);
  }
  function replay(){
    started=true;
    stopIntro();
    pending=null;
    target=0;
    settle();
    if(paused || media.matches) return;
    auto=true;
    remaining=pages.length-1;
    onIntro(true);
    begin(1,true,510);
    time+=240;
  }
  function stop(){
    pending=null;
    target=displayed;
    stopIntro();
    settle();
  }
  const observer=new IntersectionObserver(([entry])=>{
    if(!started && entry.intersectionRatio>=0.94) replay();
    if(!entry.isIntersecting && auto) {displayed=0;stop();}
  },{threshold:[0,0.94]});
  draw(0);
  // The canvas includes transparent margins for the curling edge.
  observer.observe(canvas.parentElement ?? canvas);
  media.addEventListener("change",stop);
  return {
    go, replay, stop,
    pause(value:boolean){paused=value;if(value)stop();},
    step:(delta:number)=>go((frame && !auto?(pending?.dest ?? target):displayed)+delta,delta>0),
    destroy(){
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change",stop);
    },
  };
}
