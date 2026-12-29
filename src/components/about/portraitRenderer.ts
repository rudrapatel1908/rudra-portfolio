// Portrait-specific coordinates, expressed in the original 509 × 679 frame.
const crop = { x: 104, y: 0, width: 320, height: 400 };
const outline = [
  [90,400],[94,350],[103,300],[122,258],[133,240],[149,230],[143,218],
  [169,185],[183,172],[212,164],[214,155],[204,150],[200,121],[207,115],
  [195,92],[194,78],[201,62],[211,43],[229,26],[250,15],[271,17],
  [305,27],[328,48],[335,68],[330,93],[322,110],[327,117],[324,139],
  [315,148],[309,150],[308,167],[335,179],[387,212],[383,224],
  [405,234],[418,251],[428,279],[449,400],
];
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));

// Each character is selected from the luminance in its own patch of the image.
// The original colour frame and text frames are cached, so moving the pointer
// never reads image pixels or typesets the entire portrait again.
export function portraitRenderer(canvas: HTMLCanvasElement, photo: HTMLImageElement) {
  const cols = 96, rows = 90, cw = 10, ch = 14;
  const w = cols * cw, h = rows * ch;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  function layer(width: number, height: number) {
    const el = document.createElement("canvas");
    el.width = width;
    el.height = height;
    return el.getContext("2d");
  }
  const picture = layer(w,h);
  const sample = layer(cols*4,rows*4);
  const mask = layer(cols,rows);
  const print = layer(w,h);
  const alternate = layer(w,h);
  if (!ctx || !picture || !sample || !mask || !print || !alternate) return;
  const sx = photo.naturalWidth/509, sy = photo.naturalHeight/679;
  for (const dest of [picture,sample]) {
    dest.imageSmoothingQuality = "high";
    dest.drawImage(photo,crop.x*sx,crop.y*sy,crop.width*sx,crop.height*sy,
      0,0,dest.canvas.width,dest.canvas.height);
  }
  mask.beginPath();
  for (const [x,y] of outline) mask.lineTo((x-crop.x)*cols/crop.width,(y-crop.y)*rows/crop.height);
  mask.closePath();
  mask.fill();
  const shape = mask.getImageData(0,0,cols,rows).data;
  const data = sample.getImageData(0,0,cols*4,rows*4).data;
  const tone = new Float32Array(cols*rows);
  const colors: string[] = [];
  for (let i=0;i<tone.length;i++) {
    const start = (Math.floor(i/cols)*4*cols+i%cols)*4;
    let r=0,g=0,b=0,low=255;
    for(let dy=0;dy<4;dy++) for(let dx=0;dx<4;dx++) {
      const k=4*(start+dy*cols*4+dx);
      r+=data[k]; g+=data[k+1]; b+=data[k+2];
      low=Math.min(low,0.21*data[k]+0.72*data[k+1]+0.07*data[k+2]);
    }
    const mean=(0.21*r+0.72*g+0.07*b)/16;
    tone[i]=(0.78*mean+0.22*low)/255;
    colors.push('rgb('+Math.round(r/16)+','+Math.round(g/16)+','+Math.round(b/16)+')');
  }
  function at(x:number,y:number) {
    return tone[Math.max(0,Math.min(rows-1,y))*cols+Math.max(0,Math.min(cols-1,x))];
  }
  const ramp = [".",":'","-;","+=!","irs","xcv","1tz","oa0","$%&","8#","M@","W"];
  const random = (i:number) => {
    const v = Math.sin(i*45.137+1.89)*43758.5453;
    return v-Math.floor(v);
  };
  for(const dest of [print,alternate]) {
    dest.fillStyle="#081329";
    dest.fillRect(0,0,w,h);
    dest.font='bold 14px "Courier New",monospace';
    dest.textAlign="center";
    dest.textBaseline="middle";
    for(let i=0;i<tone.length;i++) {
      const x=i%cols, y=Math.floor(i/cols);
      const subject=shape[i*4+3]/255;
      const avg=(at(x-2,y)+at(x+2,y)+at(x,y-2)+at(x,y+2))/4;
      const edge=Math.max(Math.abs(at(x+1,y)-at(x-1,y)),Math.abs(at(x,y+1)-at(x,y-1)));
      const value=clamp((tone[i]-0.07)*1.26+(tone[i]-avg)*0.44);
      const intensity=subject*(0.25+0.75*value);
      const options=ramp[Math.round(value*(ramp.length-1))];
      const seed=random(i+(dest===print?0:319));
      const char=subject<0.25 ? "." : options[Math.floor(seed*options.length)];
      dest.globalAlpha=subject<0.25 ? 0.13 : clamp(intensity*1.4+edge*0.15+0.07);
      dest.fillStyle=subject<0.25 ? "#5c83dc" : value>0.54 ? "#f4faff" : value>0.28 ? "#94caff" : "#578cff";
      dest.fillText(char,x*cw+cw/2,y*ch+ch/2+1,cw);
    }
    dest.globalAlpha=1;
  }

  // Resolve each group of cells in a different order. No circular clipping.
  const blocks = Array.from({length:cols*rows/4},(_,i)=>{
    const x=(i%(cols/2))*2, y=Math.floor(i/(cols/2))*2;
    return {x,y,delay:random(i+723)*0.52+0.21*y/rows,seed:random(i+86)};
  });
  return function draw(amount:number, phase=0) {
    if(!ctx || !picture || !print || !alternate) return;
    if(amount<=0) { ctx.drawImage(picture.canvas,0,0); return; }
    ctx.drawImage(print.canvas,0,0);
    ctx.save();
    ctx.beginPath();
    for(const {x,y,delay} of blocks) {
      if(amount<=delay) ctx.rect(x*cw,y*ch,2*cw,2*ch);
    }
    ctx.clip();
    if(amount<1) ctx.drawImage(picture.canvas,0,0);
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    for(const {x,y,delay,seed} of blocks) {
      const tx=x*cw, ty=y*ch;
      const p=clamp((amount-delay)/0.27);
      if (p<=0) continue;
      if (p<1) {
        ctx.globalAlpha=1-ease(p);
        ctx.fillStyle=colors[y*cols+x];
        ctx.fillRect(tx,ty,cw*2,ch*2);
        ctx.globalAlpha=1;
        if (p>0.24 && seed>0.68) {
          ctx.fillStyle="#a3dfff";
          ctx.fillRect(tx,ty,cw,2);
        }
      } else if ((seed+phase*0.137)%1<0.105) {
        ctx.rect(tx,ty,2*cw,2*ch);
      }
    }
    ctx.clip();
    ctx.drawImage(alternate.canvas,0,0);
    ctx.restore();
  };
}
