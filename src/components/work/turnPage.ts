// A flexible page is a chain of vertical strips. Each starts at the
// previous strip's endpoint, preserving the paper width as it bends.
export function bend(t: number, width: number, count: number) {
  const progress = t*t*(3-2*t);
  const curl = 0.85*Math.sin(Math.PI*progress);
  const step = width/count;
  let x=0, z=0;
  return Array.from({length:count},(_,i)=>{
    const angle = Math.PI*progress + curl*(0.5-(i+0.5)/count);
    const pose = {x,z,angle};
    x += step*Math.cos(angle);
    z += step*Math.sin(angle);
    return pose;
  });
}

export function turnPage(book: HTMLElement, forward: boolean, finish: ()=>void) {
  const current=book.querySelector<HTMLElement>("[data-current]")!;
  const next=book.querySelector<HTMLElement>("[data-next]")!;
  const leaf=book.querySelector<HTMLElement>("[data-leaf]")!;
  const mobile=window.matchMedia("(max-width: 759px)").matches;
  const low=forward?current:next;
  const high=forward?next:current;
  const front=low.children[1] as HTMLElement;
  const back=high.children[0] as HTMLElement;
  const width=book.getBoundingClientRect().width/(mobile?1:2);
  const count=mobile?12:18;
  const step=width/count;

  // The right-hand sheet of the earlier spread has the next illustration
  // printed on its reverse. On phones the reverse goes off the left edge.
  function face(source: HTMLElement, offset:number, flip:boolean) {
    const clip=document.createElement("div");
    clip.style.cssText="position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;";
    if(flip) clip.style.transform="rotateY(180deg)";
    const copy=source.cloneNode(true) as HTMLElement;
    copy.style.cssText=`position:absolute;top:0;left:${-offset}px;width:${width}px;height:100%;pointer-events:none;`;
    copy.querySelectorAll("a").forEach(a=>a.removeAttribute("href"));
    clip.append(copy);
    return clip;
  }
  const strips=Array.from({length:count},(_,i)=>{
    const strip=document.createElement("div");
    strip.style.cssText=`position:absolute;top:0;left:0;width:${step+0.45}px;height:100%;transform-origin:left center;transform-style:preserve-3d;`;
    strip.append(face(front,i*step,false));
    if(!mobile) strip.append(face(back,width-(i+1)*step,true));
    leaf.append(strip);
    return strip;
  });

  // Reveal the stationary pages underneath the moving sheet.
  front.style.visibility="hidden";
  back.style.visibility="hidden";
  const start=performance.now();
  let frame=0;
  function render(now:number) {
    const t=Math.min(1,Math.max(0,(now-start)/(mobile?680:940)));
    const poses=bend(forward?t:1-t,width,count);
    poses.forEach(({x,z,angle},i)=>{
      const strip=strips[i];
      strip.style.transform=`translate3d(${x}px,0,${z}px) rotateY(${-angle}rad)`;
      const light=1-0.24*Math.sin(angle);
      for(const side of Array.from(strip.children)) {
        (side as HTMLElement).style.filter=`brightness(${light})`;
      }
    });
    if(t<1) frame=requestAnimationFrame(render);
    else finish();
  }
  render(start);
  function resize() { cancelAnimationFrame(frame); finish(); }
  window.addEventListener("resize",resize);
  return ()=>{
    cancelAnimationFrame(frame);
    window.removeEventListener("resize",resize);
    front.style.visibility="";
    back.style.visibility="";
    leaf.replaceChildren();
  };
}
