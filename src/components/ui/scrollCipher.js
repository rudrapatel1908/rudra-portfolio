// Keep the original text in flow and expose only the real word to screen readers.
export function mountScrollCipher(title, signal, paused) {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const text = title.firstChild;
  if (!text || text.nodeType !== Node.TEXT_NODE) return;
  const word = text.data;
  const alphabet = "01#/<>{}+*%:AB79";
  const quiet = () => media.matches || paused() || document.hidden;
  let layer, timer, fill, active = false;
  function reset() {
    clearInterval(timer);
    if (!layer) return;
    layer.remove();
    layer = null;
    title.style.webkitTextFillColor = fill;
  }
  function play() {
    if (layer || signal.aborted || quiet()) return;
    const box = title.getBoundingClientRect();
    if (!box.width || box.bottom <= 0 || box.top >= innerHeight) return;
    const range = document.createRange();
    const slots = Array.from(word, (_, i) => {
      range.setStart(text, i);
      range.setEnd(text, i+1);
      const rect = range.getBoundingClientRect();
      return {x: rect.left-box.left, w: rect.width};
    });
    fill = title.style.webkitTextFillColor;
    layer = document.createElement("span");
    layer.setAttribute("aria-hidden","true");
    layer.style.cssText = "position:absolute;inset:0;pointer-events:none;user-select:none;white-space:pre;text-align:left;-webkit-text-fill-color:currentColor";
    const resolved = document.createElement("span");
    resolved.textContent = word;
    resolved.style.cssText = "position:absolute;inset:0;font:inherit;letter-spacing:inherit;color:inherit";
    layer.append(resolved);
    const cells = slots.map(({x,w}) => {
      const cell = document.createElement("span");
      cell.style.cssText = "position:absolute;top:0;text-align:center;font:inherit;letter-spacing:0;color:inherit;left:"+x+"px;width:"+w+"px";
      layer.append(cell);
      return cell;
    });
    title.style.webkitTextFillColor = "transparent";
    title.append(layer);
    const start = performance.now();
    let tick = 0;
    function render() {
      const t = (performance.now()-start)/(920+word.length*30);
      if (t>=1 || quiet()) {reset();return;}
      const count = Math.floor(t*word.length);
      resolved.style.clipPath = "inset(-25% "+(box.width-slots[count].x)+"px -25% -15%)";
      cells.forEach((cell,i)=>{
        cell.hidden = i<count;
        if (i<count) return;
        cell.textContent = word[i]==="." ? "." : alphabet[(i*7+tick*11)%alphabet.length];
        cell.style.opacity = i===count ? "1" : String(.59+.1*((tick+i)%4));
        cell.style.transform = "scaleX("+Math.min(1,slots[i].w/(box.height*.57))+") translateY("+((tick+i)%3-1)*1.2+"px)";
      });
      tick++;
    }
    timer = window.setInterval(render,64);
    render();
  }
  // Re-arm after the heading leaves. Sticky timeline stops do not restart it.
  const observer = new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if (entry.intersectionRatio<.05) {active=false;reset();}
      else if (entry.intersectionRatio>=.55 && !active) {active=true;play();}
    }
  },{threshold:[0,.05,.55,1]});
  observer.observe(title);
  title.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")play()},{signal});
  title.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")play()},{signal});
  title.addEventListener("focus",()=>{if(title.matches(":focus-visible"))play()},{signal});
  media.addEventListener("change",reset,{signal});
  document.addEventListener("visibilitychange",reset,{signal});
  signal.addEventListener("abort",()=>{observer.disconnect();reset()},{once:true});
}
