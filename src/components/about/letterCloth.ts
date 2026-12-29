// Verlet coordinates are in portrait texture pixels, independent of device DPR.
export function letterCloth(texture: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const w=texture.width, h=texture.height, nx=24, ny=30, stride=nx+1;
  const dx=w/nx, dy=h/ny, n=stride*(ny+1);
  const nodes=Array.from({length:n},(_,i)=>{
    const col=i%stride,row=Math.floor(i/stride);
    const x=col*dx,y=row*dy;
    return {x,y,ox:x,oy:y,u:x,v:y,free:col>0&&col<nx&&row>0&&row<ny};
  });
  const springs:{a:number;b:number;rest:number;k:number}[]=[];
  function connect(a:number,b:number,k:number){
    const p=nodes[a],q=nodes[b];
    springs.push({a,b,k,rest:Math.hypot(p.x-q.x,p.y-q.y)});
  }
  nodes.forEach((_,i)=>{
    if(i%stride) connect(i,i-1,.37);
    if(i>=stride) connect(i,i-stride,.37);
    if(i>=stride && i%stride) {
      connect(i,i-stride-1,.13);
      connect(i-1,i-stride,.13);
    }
  });
  let grab=-1, tx=0,ty=0;
  function pull(x:number,y:number){
    if(grab<0) return;
    const p=nodes[grab],ax=x-p.u,ay=y-p.v;
    const f=1/Math.sqrt(1+(ax*ax+ay*ay)/(230*230));
    tx=p.u+ax*f;ty=p.v+ay*f;
  }
  function take(x:number,y:number){
    let best=Infinity;
    nodes.forEach((p,i)=>{
      const d=(p.x-x)**2+(p.y-y)**2;
      if(p.free&&d<best){grab=i;best=d;}
    });
    pull(x,y);
  }
  function wind(x:number,y:number,vx:number,vy:number){
    const scale=Math.min(1,48/Math.max(1,Math.hypot(vx,vy)));
    for(const p of nodes) if(p.free){
      const f=Math.max(0,1-((p.x-x)**2+(p.y-y)**2)/42000);
      p.ox-=vx*scale*f*f*.083;
      p.oy-=vy*scale*f*f*.083;
    }
  }
  function step(){
    for(const p of nodes) if(p.free){
      const x=p.x,y=p.y;
      p.x+=(p.x-p.ox)*.892+(p.u-p.x)*.026;
      p.y+=(p.y-p.oy)*.892+(p.v-p.y)*.026;
      p.ox=x;p.oy=y;
      if(grab>=0){
        const a=nodes[grab];
        const f=Math.max(0,1-((p.u-a.u)**2+(p.v-a.v)**2)/30000);
        p.x+=((tx-a.u)-(p.x-p.u))*.24*f*f;
        p.y+=((ty-a.v)-(p.y-p.v))*.24*f*f;
      }
    }
    for(let pass=0;pass<3;pass++) for(const s of springs){
      const p=nodes[s.a],q=nodes[s.b],x=q.x-p.x,y=q.y-p.y;
      const k=(1-s.rest/Math.max(.01,Math.sqrt(x*x+y*y)))*s.k;
      if(p.free){p.x+=x*k;p.y+=y*k;}
      if(q.free){q.x-=x*k;q.y-=y*k;}
    }
    let energy=0;
    for(const p of nodes) energy=Math.max(energy,Math.abs(p.x-p.u),Math.abs(p.y-p.v));
    return grab>=0 || energy>.35;
  }
  function rest(){
    grab=-1;
    for(const p of nodes){p.x=p.ox=p.u;p.y=p.oy=p.v;}
  }
  // Local warp and weft tangents shear each strip of two letters.
  function render(){
    ctx.save();
    ctx.fillStyle="#081329";ctx.fillRect(0,0,w,h);
    for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){
      const index=j*stride+i;
      const a=nodes[index],b=nodes[index+1],c=nodes[index+stride],d=nodes[index+stride+1];
      const bendX=d.x-c.x-b.x+a.x,bendY=d.y-c.y-b.y+a.y;
      for(let row=0;row<3;row++) for(let col=0;col<2;col++){
        const u=(col+.5)/2,v=(row+.5)/3;
        const x=a.x+(b.x-a.x)*u+(c.x-a.x)*v+bendX*u*v;
        const y=a.y+(b.y-a.y)*u+(c.y-a.y)*v+bendY*u*v;
        const ax=(b.x-a.x+bendX*v)/dx,ay=(b.y-a.y+bendY*v)/dx;
        const bx=(c.x-a.x+bendX*u)/dy,by=(c.y-a.y+bendY*u)/dy;
        ctx.setTransform(ax,ay,bx,by,x,y);
        ctx.globalAlpha=Math.min(1,Math.max(.59,.99+.36*ay-.23*bx));
        ctx.drawImage(texture,(i+col/2)*dx,(j+row/3)*dy,dx/2,dy/3,-dx/4-.35,-dy/6-.35,dx/2+.7,dy/3+.7);
      }
    }
    ctx.restore();
  }
  return {take,pull,wind,step,render,rest,release(){grab=-1;}};
}
