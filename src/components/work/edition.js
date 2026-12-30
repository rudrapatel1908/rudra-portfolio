import { mountScrollCipher } from "../ui/scrollCipher";
// Each mount owns its canvas, timers and observers. Shadow styles stay inside Work.
export function mountEdition(host) {
  const shadow = host.shadowRoot ?? host.attachShadow({mode:"open"});
  const controller = new AbortController();
  const {signal} = controller;
  const scope = document.createElement("div");
  scope.className = "edition";
  scope.innerHTML = `<style>



*{box-sizing:border-box}
.edition{--ink:#362923;--sea:#096a68;--copper:#ac5f34;--line:#44352d2b;margin:0;color:var(--ink);font:16px RudraEditionSans,Arial;background:#fff9ef}
.wash{position:absolute;inset:0;z-index:-2;background:radial-gradient(ellipse 50% 66% at 12% 54%,var(--a),transparent),radial-gradient(ellipse 55% 70% at 85% 39%,var(--b),transparent);opacity:0;transition:opacity .86s}
.wash.on{opacity:1}
main{width:min(89%,1280px);margin:auto;min-height:100svh;display:flex;flex-direction:column;justify-content:center;gap:clamp(18px,3vh,38px);padding:clamp(18px,3vh,40px) 0}
header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center}
small,.mono{font:11px/1.4 'Courier New',monospace;letter-spacing:.11em;text-transform:uppercase;color:var(--sea)}
h1,h2,h3,p{margin:0}h1{font-size:clamp(40px,4.4vw,72px);letter-spacing:-.065em;line-height:1.13}
em{font:italic 400 1.03em/1 RudraEditionSerif,Georgia;letter-spacing:-.065em;color:var(--sea)}
button,a{font:700 14px RudraEditionSans,Arial;border:0;border-radius:999px;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:10px;text-decoration:none;transition:transform .32s,box-shadow .32s,color .3s;min-height:44px;touch-action:manipulation}
button{background:none;padding:0}button:focus-visible,a:focus-visible{outline:3px solid var(--sea);outline-offset:4px}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.glass,nav{border:1px solid #fff9;background:#fffcf1aa;box-shadow:0 7px 21px -12px #543a3070,inset 0 1px 2px white,0 0 0 1px #32201112;backdrop-filter:blur(18px)}
#replay{justify-self:end;padding:0 17px;font-size:13px}
#replay svg{transition:transform .65s}#replay:hover svg{transform:rotate(-320deg)}
nav{z-index:3;display:flex;width:max-content;margin:auto;position:relative;background:#fffaf0bf;border-radius:50px;padding:4px;isolation:isolate;max-width:100%}
nav button{width:clamp(106px,8vw,132px);font-size:14px;font-weight:400}
nav button[aria-current]{color:white}
#lens{position:absolute;left:4px;top:4px;height:calc(100% - 8px);width:calc(25% - 2px);border-radius:50px;z-index:-1;background:linear-gradient(155deg,#ffffff28,transparent 70%),var(--sea);box-shadow:inset 0 1px 4px #fff8,0 3px 8px #2b393a23;transition:transform .55s cubic-bezier(.18,.84,.19,1),background .6s}
.stage{display:grid;place-items:center;position:relative;margin:2px 0 5px}
.book{width:min(68%,88vh,840px);aspect-ratio:1280/660;position:relative;touch-action:pan-y pinch-zoom;isolation:isolate;background:#fcfaf1;box-shadow:0 2px #e9ddc9,0 3px #fff,0 4px #d7c6b0,0 6px #f4ead7,0 7px #b59b7c7a,0 22px 28px -12px #3b251f40,0 8px 24px #3b251f12}
.book:after{content:"";position:absolute;inset:100% 2% -5%;background:#24130c4d;filter:blur(15px);z-index:-1;border-radius:50%}
canvas{position:absolute;top:-15.757576%;width:100%;height:131.51515%;left:0}
.arrow{width:48px;height:48px;position:absolute;top:calc(50% - 24px);color:var(--ink);background:#fffdf6e6}
.arrow svg{width:21px}#prev{left:-24px}#next{right:-24px}
.note{position:absolute;width:14%;text-align:center;pointer-events:none;color:var(--sea);opacity:.76;animation:float 6s ease-in-out infinite}
.note:nth-child(2){left:0;top:18%}.note:nth-child(3){right:0;bottom:15%;animation-delay:-3s}
.note svg{width:clamp(58px,6.4vw,100px);height:auto;stroke-width:1.4;display:block;margin:auto auto 11px}
.note small{font-size:10px;letter-spacing:.13em}.note path.dash{stroke-dasharray:3 5;animation:flow 6s linear infinite}
@keyframes float{50%{translate:0 -7px}}@keyframes flow{to{stroke-dashoffset:-80}}
.details{position:relative;z-index:2;border-top:1px solid var(--line);padding-top:clamp(17px,2.8vh,36px);display:grid;grid-template-columns:21% 1fr auto;gap:2.5%;align-items:start}
h2{font-size:clamp(32px,3.05vw,54px);letter-spacing:-.055em;line-height:1.1;margin-top:5px}
#category{color:var(--copper)}p{line-height:1.5;font-size:clamp(15px,1.17vw,18px);color:#4c403a;margin:6px 0 12px;text-wrap:pretty}
.tags,.actions{display:flex;flex-wrap:wrap;align-items:center;gap:7px}
.tags span{font:12px RudraEditionSans;border:1px solid var(--line);padding:5px 11px;border-radius:30px;background:#fff9ed80}
.actions{gap:12px;padding-top:4px}
.pill{position:relative;overflow:hidden;min-height:49px;padding:0 19px;font-size:14px;border:1px solid transparent;background:linear-gradient(#fffaf1,#fffaf1) padding-box,linear-gradient(135deg,#cbad80,#ffffff,#678d8b) border-box;box-shadow:inset 0 1px 3px #fff9,0 9px 18px -12px #26120563}
.primary{background:radial-gradient(circle at var(--x,0%) var(--y,0%),#fff3,transparent 39%),linear-gradient(var(--sea),var(--sea)) padding-box,linear-gradient(115deg,#a0774d,#fff,#397072,#fff) border-box;color:white}
.pill:after{content:"";position:absolute;inset:-30%;background:linear-gradient(115deg,transparent 36%,#fff5,transparent 60%);transform:translateX(-100%);pointer-events:none}
.pill:hover:after{transform:translateX(100%);transition:.66s}
.pill svg{width:16px;transition:transform .35s}
.pill:hover svg{transform:translate(2px,-2px)}
.glass:hover,.pill:hover{transform:translateY(-2px);box-shadow:0 9px 15px -7px #2f251640,inset 0 1px 3px #fff7}
button:active,.pill:active{scale:.96}
dialog{margin:0 0 0 auto;border:1px solid #fff9;background:#fffaf1f5;color:var(--ink);max-width:100%;width:min(605px,100%);height:100dvh;max-height:none;padding:0;box-shadow:-15px 0 65px #122b3026;overscroll-behavior:contain}
dialog[open]{animation:slide .48s cubic-bezier(.16,.82,.23,1)}dialog::backdrop{background:#22292852;backdrop-filter:blur(8px)}
@keyframes slide{from{transform:translateX(95%);opacity:.2}}
.edition:has(dialog[open]){overflow:hidden}
.bar{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;align-items:center;padding:12px 6%;background:#fffaf1ed;backdrop-filter:blur(20px);border-bottom:1px solid var(--line)}
#close{width:44px}.case{padding:26px 6% 42px}.case img{width:100%;display:block;border-radius:14px;margin:24px 0;box-shadow:0 9px 22px -12px #39282166}
h3{font-size:21px;letter-spacing:-.04em;margin:22px 0 6px}
.case p{font-size:16px;line-height:1.58}
.case img.crop{aspect-ratio:2.78;object-fit:cover;object-position:top}.case ol{padding:0;list-style:none}.case li{display:flex;align-items:baseline;gap:16px;border-bottom:1px solid var(--line);padding:13px 0;line-height:1.42}
.case .tags{margin:14px 0 10px}.case a{margin-top:16px}
[hidden]{display:none!important}
@media(max-width:1050px){.details{grid-template-columns:26% 1fr;gap:14px}.actions{grid-column:2}.book{width:73%}.note small{font-size:9px}}
#mobile{display:none} @media(prefers-reduced-motion:reduce){*,*::after{animation:none!important;transition:none!important}} @media(max-width:740px){
main{width:91%;min-height:0;gap:22px;padding:20px 0 32px}header{grid-template-columns:1fr auto;row-gap:12px}h1{grid-row:2;grid-column:1/-1;text-align:center;font-size:clamp(30px,8.7vw,48px)}
nav{width:100%}nav button{font-size:clamp(11px,3.25vw,14px);width:25%}#replay{padding:0 12px}
.book{width:100%}.note{display:none}.arrow{width:44px;height:44px;top:calc(100% + 15px)}
#prev{left:0}#next{right:0}.stage{margin-bottom:55px}
.details{display:block;padding-top:18px}.title{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse;margin-bottom:12px}.title small{display:none}#mobile{display:block;position:absolute;top:calc(100% + 29px)}
.title h2{width:100%;margin:0}.actions{margin-top:17px;gap:9px}.pill{padding:0 14px;font-size:13px}
}
.edition{background:#f9f6ed;--ink:#282620;--line:#57462f3b;--copper:#89542a;overflow-x:hidden}
.wash{opacity:0;background:radial-gradient(ellipse 60% 70% at 86% 31%,var(--b),transparent),radial-gradient(ellipse 47% 49% at 34% 90%,var(--a),transparent)}
.wash.on{opacity:.63}
.edition:before{content:"";position:absolute;inset:0;background:url(/sketchbook/edition/grain.png);opacity:.07;z-index:-1;pointer-events:none}
.edition:after{content:"";position:absolute;inset:-22%;background:repeating-linear-gradient(122deg,transparent 0 118px,#684f3112 120px 150px,transparent 152px 168px);filter:blur(14px);mask-image:linear-gradient(210deg,#0008,transparent 60%);pointer-events:none;z-index:-1;animation:day 22s ease-in-out infinite alternate}
@keyframes day{to{transform:translateX(7%)}}
main{width:min(90%,1540px);padding:0;gap:0;display:grid;grid-template-rows:auto 1fr auto;min-height:100svh;align-items:center}
header{border-bottom:1px solid var(--line);padding:clamp(18px,3.25vh,44px) 0;position:relative}
header:after{position:absolute;content:'✦';bottom:-9px;left:50%;transform:translateX(-50%);color:var(--copper);background:#f8f5ed;text-align:center;width:42px;font-size:14px}
h1{font-size:clamp(32px,3.48vw,57px);font-weight:700;letter-spacing:-.062em}
h1 em{margin-left:.04em}
header small{display:flex;align-items:center;gap:13px;letter-spacing:.18em;font-weight:bold}
header small:before{content:"";height:7px;width:7px;background:var(--sea);transform:rotate(45deg)}
#replay{box-shadow:none;border:1px solid var(--line);background:#fff6;padding:0 18px;font-size:13px}
#replay:hover{background:#fff9}
.spread{display:grid;grid-template-columns:32% 63%;gap:5%;align-items:center;padding:clamp(48px,6.2vh,90px) 0 clamp(26px,4vh,62px)}
.details{display:flex;flex-direction:column;align-items:stretch;gap:0;border:none;padding:0;z-index:1}
.title{display:flex;flex-direction:column;align-items:start}
#counter{display:none}
#category{font:bold 11px/1.4 'Courier New',monospace;letter-spacing:.14em;color:var(--sea);display:flex;align-items:center;gap:13px}
#category:before{content:'';width:32px;height:1px;background:currentColor}
#title{font:400 clamp(52px,6.65vw,118px)/1.09 Georgia,'Times New Roman',serif;letter-spacing:-.065em;margin:13px 0 17px;white-space:nowrap}
#summary{font:400 clamp(16px,1.27vw,21px)/1.6 RudraEditionSans,Arial;color:#514a40;margin:0;max-width:38ch;text-wrap:pretty}
.tags{margin:20px 0 0;gap:9px}
.tags span{background:transparent;border:none;border-radius:0;font:12px/1.4 'Courier New',monospace;letter-spacing:.02em;color:var(--sea);padding:0}
.tags span+span:before{content:"/";margin-right:9px;color:#a99a80}
.actions{margin-top:clamp(22px,3.7vh,45px);padding:0;gap:clamp(14px,1.8vw,36px)}
.primary{padding:0 11px 0 23px;gap:20px;min-height:54px}
.primary svg{box-sizing:border-box;width:32px;height:32px;border-radius:50%;background:#fffcf122;padding:8px}
.repo{background:none;border:0;border-radius:0;box-shadow:none;padding:0 2px;gap:7px}
.repo:after{inset:auto 0 8px;height:1px;background:currentColor;transform:scaleX(.4);transform-origin:left}
.repo:hover{box-shadow:none}
.repo:hover:after{transform:scaleX(1)}
.stage{margin:0;min-width:0;display:flex;flex-direction:column;gap:clamp(28px,4.8vh,72px)}
.book{width:min(100%,113vh);margin:0 auto;transform:rotate(-1.65deg);border-radius:4px;box-shadow:0 2px 2px #63422045,0 15px 11px -7px #4f39213b,0 30px 32px -13px #3b2c1e42,1px 50px 66px -30px #4035284a}
.book:before{content:'';position:absolute;inset:0 -5px -8px;border:2px solid #8b6344;border-bottom:4px solid #624a32;background:repeating-linear-gradient(0deg,#e1cda8 0 1px,#fff8e8 1px 2.5px);border-radius:6px;z-index:-1;box-shadow:0 3px 2px #50372440}
.book:after{inset:0 0 0 0;background:linear-gradient(100deg,#fff5,transparent 38%,#3c1b0506 48%,transparent 50%,#fff3 55%,transparent 86%,#7b4a0c0b);filter:none;z-index:1;pointer-events:none;border-radius:2px}
canvas{clip-path:inset(2% 0 2%);cursor:ew-resize}
.ribbon{position:absolute;top:-3px;right:8%;width:4.7%;height:15%;background:linear-gradient(90deg,#0003,#fff1 12%,transparent 30% 82%,#0002 93%),var(--sea);color:#fff8de;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);display:grid;place-content:center;padding-bottom:2%;font:italic 1.12vw Georgia;pointer-events:none;transition:background-color .6s;z-index:2}
.tools{display:flex;align-items:center;justify-content:center;gap:18px;position:relative;z-index:3}
.arrow,.tool{position:static;width:44px;height:44px;color:var(--ink);border:1px solid var(--line);box-shadow:0 4px 12px #4130150b,inset 0 1px 1px white;background:#fff8}
.arrow:hover,.tool:hover,.tool[aria-pressed=true]{background:var(--sea);color:white}
.paging{font:italic 17px Georgia;color:#3a332b;min-width:72px;text-align:center;letter-spacing:.04em}
.tools:after{content:"";height:18px;width:1px;background:var(--line);order:1}
.tool{order:2}
#loupe{display:none;position:absolute;width:clamp(108px,15vw,260px);aspect-ratio:1;border:4px solid #fff9ef;border-radius:50%;box-shadow:0 0 0 1px #846e4b9e,0 10px 25px #271c125e,inset 0 0 18px #91612545;pointer-events:none;z-index:4;transform:translate(-50%,-50%);background-repeat:no-repeat}
.inspect #loupe{display:block}.inspect canvas{cursor:crosshair;touch-action:none}
nav{width:100%;max-width:none;padding:0;background:none;border:none;box-shadow:none;backdrop-filter:none;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-radius:0;isolation:auto}
#lens{height:2px;top:-1px;left:0;border-radius:0;box-shadow:none;background:var(--sea);width:25%}
nav button{width:100%;border-radius:0;justify-content:center;gap:clamp(10px,1.3vw,26px);padding:clamp(18px,3.8vh,44px) 5px;background:none;position:relative;color:#675f53;opacity:.86}
nav button+button:before{content:"";position:absolute;left:0;width:1px;height:42%;background:var(--line)}
nav button[aria-current],nav button:hover{color:var(--sea);opacity:1}
.thumb{width:clamp(72px,7.6vw,124px);aspect-ratio:1.75;background-size:220% 223%;box-shadow:0 3px 9px #4c321a26,0 0 0 3px #fffdf8;border-radius:1px;transition:transform .4s,filter .4s;filter:saturate(.53)}
nav button:hover .thumb,nav button[aria-current] .thumb{transform:rotate(-4deg) translateY(-3px);filter:none}
.label{display:grid;gap:5px;text-align:left;font:700 clamp(16px,1.4vw,23px) RudraEditionSans;letter-spacing:-.035em}
.label small{font:10px 'Courier New',monospace;color:inherit;letter-spacing:.13em}
.case h2{font:normal 54px Georgia;letter-spacing:-.06em}
.case .tags span{font-size:13px}
.case img{margin:24px 0 30px}
@media(max-width:1080px) and (min-width:851px){
.spread{grid-template-columns:35% 60%}.actions{gap:13px}.primary{padding-left:14px;gap:9px}.pill{font-size:13px}.tags{gap:6px}.tags span{font-size:11px}.tags span+span:before{margin-right:6px}}
@media(max-width:850px){
main{width:89%;display:flex;justify-content:start;gap:0;min-height:auto}
header{width:100%;grid-template-columns:1fr auto;padding:15px 0 20px;row-gap:8px}
h1{grid-column:1/-1;grid-row:2;text-align:center;font-size:clamp(31px,8.7vw,46px)}
#replay{padding:0 12px}.spread{display:flex;flex-direction:column-reverse;gap:21px;width:100%;padding:37px 0 25px}
.stage,.details{width:100%}.book{width:96%}.ribbon{font-size:2vw}
.stage{gap:23px}.tools{gap:13px}.title{align-items:start;flex-direction:column}.title small{position:static;margin:0;pointer-events:auto}
#title{font-size:clamp(44px,11vw,60px);margin:7px 0 10px}#summary{font-size:16px;max-width:55ch}.tags{margin-top:14px}.actions{margin-top:18px;gap:18px}
nav button{flex-direction:column;gap:8px;padding:21px 0 24px}.label{font-size:clamp(12px,3vw,16px);text-align:center}.label small{display:none}.thumb{width:min(15vw,92px)}
.primary{padding-left:16px;gap:10px;min-height:48px}.book:before{inset:0 -3px -5px}.tool{width:44px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
main{grid-template-columns:minmax(0,1fr)}
#mobile{display:block;position:static}
.edition:before{opacity:.028}
@media(min-width:851px){#title{font-size:min(5.95vw,101px)}.spread{padding:clamp(34px,5vh,80px) 0 clamp(20px,3vh,56px)}.book{width:min(100%,104vh)}}
@media(min-width:851px) and (max-height:740px){header{padding:14px 0}nav button{padding:17px 3px}.stage{gap:29px}.book{width:min(100%,100vh)}}
[hidden]{display:none!important}
.edition:after{filter:none;background:repeating-linear-gradient(122deg,transparent 0 85px,#684f310a 134px,transparent 180px);animation:none}
#poster{position:absolute;inset:4.55% 3.44% 5.76%;overflow:hidden;pointer-events:none}
#atlas{display:block;width:200%;height:200%;max-width:none}
#poster:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 44%,#39230938 50%,transparent 54%)}
.book:has(#atlas:not([src])){visibility:hidden}
@media(min-width:851px){#summary{min-height:6.4em}.tags{min-height:1.2em}}
 .cipher{display:inline-block;position:relative;white-space:pre;cursor:default}
.cipher:focus-visible{outline:2px solid var(--sea);outline-offset:5px;border-radius:4px}
.cipher[data-glyphs]{color:transparent}
.cipher[data-glyphs]::after{content:attr(data-glyphs);position:absolute;left:0;top:0;color:var(--ink);transform-origin:left center;transform:scaleX(var(--fit,1));pointer-events:none}
em.cipher[data-glyphs]::after{color:var(--sea)}

/* Read the palette from the Studio host across the shadow boundary. */
:host{display:block;--edition-accent:var(--sea,#08696b)}
.edition{
 --ink:inherit;--line:inherit;--copper:inherit;
 --sea:color-mix(in srgb,var(--edition-accent) 72%,var(--project,#08696b));
 --surface:var(--base,#fff8f0);--on-accent:#fff;--weight:.48;
 background:var(--surface);color:var(--ink);
 transition:background-color .55s,color .45s
}
:host([data-weather="4"]) .edition{--sea:var(--edition-accent);--on-accent:var(--base);--weight:.12}
.wash{
 background:radial-gradient(ellipse 57% 68% at 85% 31%,color-mix(in srgb,var(--rp-glow) 68%,var(--b)),transparent),
 radial-gradient(ellipse 56% 65% at 21% 92%,color-mix(in srgb,var(--rp-wash) 68%,var(--a)),transparent)
}
.wash.on{opacity:calc(var(--intensity, .8) * var(--weight))}
.edition:after{opacity:var(--shade,0);background:repeating-linear-gradient(122deg,transparent 0 85px,var(--slat) 135px,transparent 182px);mask-image:linear-gradient(210deg,#0004,transparent 65%)}
header:after{background:var(--surface)}
#summary,.paging,.case p,.case li,nav button{color:var(--text)}
#replay,.arrow,.tool,#close{background:var(--glass);color:var(--ink);border-color:var(--line);box-shadow:0 4px 12px #0001}
#replay:hover{background:var(--surface)}
.primary,.ribbon,.arrow:hover,.tool:hover,.tool[aria-pressed=true]{color:var(--on-accent)}
dialog,.bar{background:var(--surface);color:var(--ink);border-color:var(--line)}
:host([data-still="true"]) *, :host([data-still="true"]) *::before, :host([data-still="true"]) *::after{transition:none!important;animation:none!important}
.edition{position:relative;isolation:isolate;overflow:clip;text-align:left;letter-spacing:normal}
dialog{overscroll-behavior:contain}

/* RP mobile sketchbook 1.0 */
@media(max-width:850px){
 main{width:min(90%,680px);margin:auto}
 header{padding:12px 0 16px;row-gap:5px}
 #replay{min-height:44px}
 .spread{gap:18px;padding:clamp(25px,3.6svh,34px) 0 20px}
 .stage{gap:clamp(18px,2.5svh,25px)}
 .book{width:97%;max-width:620px}
 .book:not(.inspect) canvas{touch-action:pan-y pinch-zoom}
 .tools{gap:clamp(10px,3.2vw,18px)}
 .tools button{width:46px;height:46px;flex:none;touch-action:manipulation}
 .paging{min-width:64px;font-size:16px;font-variant-numeric:tabular-nums}
 .details{gap:0}
 #title{margin:6px 0 8px;font-size:clamp(40px,10.9vw,57px)}
 #category{font-size:clamp(10px,2.6vw,12px)}
 #summary{line-height:1.5;font-size:clamp(15px,3.94vw,17px);min-height:var(--copy-height,0px)}
 .tags{margin-top:11px;flex-wrap:wrap;gap:7px}
 .tags span{font-size:clamp(11px,2.9vw,13px)}
 .tags span+span:before{margin-right:7px}
 .actions{display:flex;gap:12px;align-items:center;margin-top:17px;max-width:440px}
 .actions .primary{flex:1;min-height:49px;justify-content:space-between;font-size:14px;padding:0 9px 0 17px;gap:6px}
 .actions .repo{min-height:47px;padding:0 10px;font-size:14px}
 nav button{min-width:0;padding:18px 0 20px;gap:9px}
 nav button[aria-current] .thumb{box-shadow:0 0 0 2px #fffaf0,0 0 0 3px var(--sea),0 5px 9px #2617071f}
 nav .label{white-space:nowrap}
 .case{padding:18px 5% max(30px,env(safe-area-inset-bottom))}
 .case h2{font-size:clamp(36px,10vw,52px)}
 .case img{margin:16px 0 20px}
 dialog{max-height:100dvh}
}
@media(max-width:360px){
 .actions .primary{padding-left:12px;font-size:13px}
 .actions .repo{padding:0 5px;font-size:13px}
 .tools{gap:7px}
 nav .label{font-size:11px}
}
</style>
<main>
<header><small>02 / Work</small><h1>Project <em class="cipher" tabindex="0" aria-label="Sketchbook">Sketchbook</em></h1><button class="glass" id="replay"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg><span>Replay</span></button></header>
<div class="spread"><div class="details"><div class="title"><small id="counter"></small><small id="category"></small><h2 id="title"><span class="cipher" tabindex="0"></span></h2></div>
<div><p id="summary"></p><div class="tags"></div></div>
<div class="actions"><button class="pill primary" id="explore">Explore project <svg viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg></button><a class="pill repo" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div>
<div class="stage">

<div class="book"><div id="poster"><img id="atlas" decoding="sync" fetchpriority="high" alt="" src="/sketchbook/edition/art.webp"></div><canvas aria-label="Illustrated project sketchbook"></canvas><span id="loupe"></span><span class="ribbon" aria-hidden="true"></span></div><div class="tools">
<button class="glass arrow" id="prev" aria-label="Previous project"><svg viewBox="0 0 24 24"><path d="M21 12H3m6-6-6 6 6 6"/></svg></button>
<div id="mobile" class="paging"></div><button class="glass arrow" id="next" aria-label="Next project"><svg viewBox="0 0 24 24"><path d="M3 12h18m-6-6 6 6-6 6"/></svg></button>
<button id="zoom" class="tool" aria-label="Magnify illustration" title="Magnify illustration" aria-pressed="false"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6m-3-3v6"/></svg></button></div></div>
</div><nav aria-label="Project index"><span id="lens"></span></nav>
<span id="announce" aria-live="polite" style="position:absolute;clip-path:inset(50%)"></span>
</main>
<dialog data-lenis-prevent aria-labelledby="caseTitle"><div class="bar"><small id="caseNum"></small><button class="glass" id="close" aria-label="Close case study" autofocus><svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg></button></div><div class="case"></div></dialog>`;
  shadow.replaceChildren(scope);

  // sketchbook.ts
  const projects = [
    {
      name: "TRACE",
      category: "Media provenance",
      stack: "Python \xB7 Solidity \xB7 web3.py",
      repo: "hhgoa-provenance",
      summary: "I built TRACE to check where an image appeared online. It compares sources and stores an evidence fingerprint on Polygon Amoy. TRACE has 78 automated tests."
    },
    {
      name: "Safe Marg",
      category: "Road safety",
      stack: "React \xB7 FastAPI \xB7 YOLOv8",
      repo: "AegisRoad-v3",
      summary: "Our team of three built Safe Marg to detect road damage in photos and pin hazards on a live map. We used Avalanche Fuji to make repair records verifiable."
    },
    {
      name: "Shravan",
      category: "Hindi voice search",
      stack: "Python \xB7 FAISS \xB7 BM25",
      repo: "---RAG-Model",
      summary: "I combined keyword and semantic search for Hindi questions. In offline tests, median retrieval time was 43 ms. All 49 queries took less than 200 ms."
    },
    {
      name: "ID Forge",
      category: "Event ID builder",
      stack: "Hacker House Goa \xB7 2026",
      repo: "",
      summary: "I built a badge designer for Hacker House Goa. Participants add a photo, name and team to create a personalised event pass."
    }
  ];
  const W = 1280;
  const H = 660;
  const half = W / 2;
  function paper() {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    const pixels = g.createImageData(W, H);
    let seed = 715;
    for (let i = 0; i < W * H; i++) {
      seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
      const k = i * 4, grain = (seed / 4294967296 - 0.5) * 13;
      pixels.data[k] = 251 + grain;
      pixels.data[k + 1] = 249 + grain;
      pixels.data[k + 2] = 241 + grain;
      pixels.data[k + 3] = 255;
    }
    g.putImageData(pixels, 0, 0);
    return c;
  }
  function plates(atlas2) {
    const texture = paper();
    return projects.map((_, i) => {
      const sheet = document.createElement("canvas");
      sheet.width = W;
      sheet.height = H;
      const g = sheet.getContext("2d");
      const aw = atlas2.naturalWidth / 2, ah = atlas2.naturalHeight / 2;
      g.drawImage(texture, 0, 0);
      g.save();
      g.globalCompositeOperation = "multiply";
      g.globalAlpha = 0.94;
      g.drawImage(atlas2, i % 2 * aw, Math.floor(i / 2) * ah + 2, aw, ah - 4, 44, 30, W - 88, H - 68);
      g.restore();
      g.font = "italic 16px Georgia, serif";
      g.fillStyle = "#706c5e";
      g.fillText("0" + (i * 2 + 1), 31, H - 20);
      g.fillText("0" + (i * 2 + 2), W - 48, H - 20);
      return sheet;
    });
  }
  function gutter(g) {
    const shade = g.createLinearGradient(half - 100, 0, half + 80, 0);
    for (const [n, color] of [
      [0, "#45301c00"],
      [0.39, "#5d483713"],
      [0.54, "#45322748"],
      [0.554, "#211c187d"],
      [0.562, "#fffefc52"],
      [0.64, "#60463318"],
      [1, "#60463300"]
    ]) shade.addColorStop(n, color);
    g.fillStyle = shade;
    g.fillRect(half - 100, 0, 180, H);
  }
  function renderTurn(g, a, b, progress, forward) {
    if (progress <= 0 || progress >= 1) {
      g.drawImage(progress <= 0 ? a : b, 0, 0);
      gutter(g);
      return;
    }
    const from = forward ? a : b, to = forward ? b : a;
    const p = forward ? progress : 1 - progress;
    g.drawImage(from, 0, 0, half, H, 0, 0, half, H);
    g.drawImage(to, half, 0, half, H, half, 0, half, H);
    gutter(g);
    const theta = p * Math.PI, raised = Math.sin(theta);
    const side = Math.cos(theta) > 0 ? 1 : -1;
    const shadow = g.createLinearGradient(half, 0, half + side * half, 0);
    shadow.addColorStop(0, "rgba(32,22,16," + raised * 0.31 + ")");
    shadow.addColorStop(1, "rgba(45,37,30,0)");
    g.fillStyle = shadow;
    g.fillRect(half, 0, side * half, H);
    const step = 5;
    let x = 0, z = 0, prevX = half;
    for (let s = 0; s < half; s += step) {
      const u = (s + step / 2) / half;
      const angle = theta + raised * (0.55 - 1.1 * u);
      x += step * Math.cos(angle);
      z += step * Math.sin(angle);
      const scale = 1 / (1 - z / 3200);
      const edge = Math.round(half + x * scale);
      const front = edge > prevX;
      const left = Math.min(prevX, edge);
      const width = Math.abs(edge - prevX);
      if (!width) continue;
      const height = H * scale;
      const y = (H - height) * 0.46 - 13 * raised * u * u;
      g.drawImage(front ? from : to, front ? half + s : half - s - step, 0, step, H, left, y, width, height);
      const shade = raised * (0.07 + 0.21 * Math.sin(Math.PI * u));
      g.fillStyle = "rgba(43,33,27," + shade + ")";
      g.fillRect(left, y, width, height);
      prevX = edge;
    }
  }
  function connectBook(canvas2, image, onPage, onIntro, paused = false) {
    const ctx = canvas2.getContext("2d");
    const pages = plates(image);
    canvas2.width = W;
    canvas2.height = H + 208;
    ctx.translate(0, 104);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index2 = 0, target = 0, frame = 0, started = false, auto = false;
    let displayed = 0;
    let time = 0, duration = 0, direction = true, remaining = 0;
    const draw = (n) => {
      ctx.clearRect(0, -104, W, H + 208);
      renderTurn(ctx, pages[index2], pages[target], n, direction);
    };
    let pending = null;
    // Draw the existing page mesh at the finger position, at most once per frame.
    let held=false, settling=false, pull=0, dragFrame=0;
    function cancelPull(){
      cancelAnimationFrame(dragFrame);dragFrame=0;settling=false;held=false;pull=0;
    }
    function paintPull(){
      dragFrame=0;
      draw(pull);
      const page=pull>=.5?target:index2;
      if(displayed!==page){displayed=page;onPage(page)}
    }
    function scrub(delta,progress){
      if(!held||settling){
        stop();started=true;clearCipher();held=true;
        direction=delta>0;
        target=(index2+delta+pages.length)%pages.length;
      }
      pull=Math.min(.995,Math.max(0,progress));
      if(!paused&&!media.matches&&!dragFrame)dragFrame=requestAnimationFrame(paintPull);
    }
    function releasePull(commit){
      if(!held)return;
      cancelAnimationFrame(dragFrame);dragFrame=0;
      settling=true;const from=pull, end=commit?1:0;
      const startTime=performance.now();
      const duration=paused||media.matches?0:Math.max(125,Math.abs(end-from)*(commit?455:290));
      function finish(now){
        const p=duration?Math.min(1,Math.max(0,(now-startTime)/duration)):1;
        pull=from+(end-from)*(1-(1-p)**3);
        paintPull();
        if(p<1){dragFrame=requestAnimationFrame(finish);return}
        cancelPull();target=displayed;settle();
      }
      finish(startTime);
    }
    function stopIntro() {
      if(!auto)return;
      auto = false;
      remaining = 0;
      onIntro(false);
      onPage(displayed);
    }
    function settle() {
      cancelAnimationFrame(frame);
      frame = 0;
      index2 = target;
      draw(0);
      if(displayed !== index2){displayed = index2;onPage(index2);}
    }
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - time) / duration));
      if (now < time) {
        frame = requestAnimationFrame(tick);
        return;
      }
      draw(t * t * (3 - 2 * t));
      if (t >= 0.5 && displayed !== target) {
        displayed = target;
        onPage(displayed);
      }
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        settle();
        if (pending) {
          const { dest, forward } = pending;
          pending = null;
          if (dest !== index2) begin(dest, forward, 650);
        } else if (auto && remaining > 0) {
          remaining--;
          begin((index2 + 1) % pages.length, true, remaining === 0 ? 810 : 585);
        } else if (auto) stopIntro();
      }
    }
    function begin(next, forward, ms) {
      clearCipher();
      target = next;
      direction = forward;
      time = performance.now();
      duration = ms;
      if (paused || media.matches) settle();
      else frame = requestAnimationFrame(tick);
    }
    function go(next, forward = next > displayed) {
      started = true;
      const dest = (next + pages.length) % pages.length;
      if (held || auto) stop();
      if (frame) {
        pending = dest === target ? null : { dest, forward };
        return;
      }
      if (dest !== index2) begin(dest, forward, 760);
    }
    function replay() {
      if(held)stop();
      started = true;
      stopIntro();
      pending = null;
      target = 0;
      settle();
      if (paused || media.matches) return;
      auto = true;
      remaining = pages.length - 1;
      onIntro(true);
      begin(1, true, 510);
      time += 380;
    }
    function stop() {
      cancelPull();
      pending = null;
      target = displayed;
      stopIntro();
      settle();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!started && entry.intersectionRatio >= 0.5) replay();
      if (!entry.isIntersecting && auto) {
        stop();
        target = 0;settle();
      }
    }, { threshold: [0, 0.5] });
    draw(0);
    observer.observe(canvas2.parentElement ?? canvas2);
    media.addEventListener("change", stop);
    return {

      scrub, releasePull, busy:()=>held || auto || !!frame || !!pending,
      go,
      replay,
      stop,
      pause(value) {
        paused = value;
        if (value) stop();
      },
      step: (delta) => go((frame && !auto ? pending?.dest ?? target : displayed) + delta, delta > 0),
      destroy() {
        cancelPull();cancelAnimationFrame(frame);
        observer.disconnect();
        media.removeEventListener("change", stop);
      }
    };
  }

  // main.ts
  const $ = (s) => scope.querySelector(s);
  const all = (s) => [...scope.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cases = [
    [
      "#08696b",
      "#ffdcc1",
      "#ccefe5",
      "TRACE compares an image with public posts, checks likely sources and records an evidence fingerprint on Polygon Amoy.",
      "An image can appear in dozens of reposts. A visual match alone can\u2019t tell you which source to trust.",
      "I built the Python pipeline that links image search, face comparison and a verifiable record of the evidence.",
      ["Search for public posts that contain visually similar images.", "Compare candidate images and check whether an independent search supports the source.", "Store a digest on Polygon Amoy so the evidence can be checked later without putting the image on-chain."],
      "A corroborated match and a confirmed blockchain record are separate outcomes. Neither proves who took the original photograph.",
      "Find a match",
      "Check evidence"
    ],
    [
      "#35673c",
      "#e1edb9",
      "#fce1bb",
      "Safe Marg detects road damage in photographs and puts hazards on a live map so teams can track a repair from report to verification.",
      "A photo of a pothole is useful only if the repair team can locate it and tell whether it has already been fixed.",
      "Our three-person team connected image detection, a live map and repair records in one workflow.",
      ["Detect visible road damage with YOLOv8.", "Send hazard details through FastAPI to a React map.", "Record repair evidence on Avalanche Fuji for later verification."],
      "The map connects a report to a location. The repair record gives reviewers a way to check the evidence for that report.",
      "Locate hazard",
      "Track repair"
    ],
    [
      "#4b4d90",
      "#e1ddff",
      "#ffe4c6",
      "Shravan answers spoken or typed Hindi questions using a source collection. When the evidence is weak, it tells you it can\u2019t answer.",
      "An answer can sound convincing even when the source material doesn\u2019t support it.",
      "I combined keyword and semantic retrieval and tested how quickly the system could find supporting passages.",
      ["Accept a Hindi question by voice or text.", "Combine BM25 keyword matches with FAISS vector search.", "Check the retrieved evidence before returning an answer."],
      "In offline tests, median retrieval time was 43 ms. All 49 test queries retrieved results in under 200 ms. Those timings cover retrieval only.",
      "Voice input",
      "Find passages"
    ],
    [
      "#813d45",
      "#f6d7ce",
      "#f9e7b6",
      "ID Forge turns a participant\u2019s photo, name and team details into a personalised pass for Hacker House Goa.",
      "Participants need individual event passes that still look like they belong to the same event.",
      "I built a badge designer that places participant details within the Hacker House Goa artwork.",
      ["Add a portrait.", "Enter a name, team and role.", "Preview the personalised event pass."],
      "Participants can see their details on the finished design without editing the artwork themselves.",
      "Add portrait",
      "Event pass"
    ]
  ];
  const dialog = $("dialog");
  const canvas = $("canvas");
  const two = (n) => String(n).padStart(2, "0");
  let book;
  let index = 0;
  let intro = false;
  // Use a temporary visual layer so the underlying name and layout stay intact.
  const projectName = $("#title .cipher");
  const words = [projectName];
  mountScrollCipher($("h1 em.cipher"), signal, () =>
    dialog.open || document.querySelector(".rp-hero")?.dataset.still === "true"
  );
  let cipherTimer = 0;
  function clearCipher(){
    clearInterval(cipherTimer);
    words.forEach(el=>{el.removeAttribute("data-glyphs");el.style.removeProperty("--fit")});
  }
  function decrypt(el){
    if(isStill() || !book || book.busy() || reduced.matches || dialog.open) return;
    clearCipher();
    const value=el.textContent, chars="0123456789ABCDEF<>+*";
    const startTime=performance.now(), duration=640+value.length*32;
    const meter=document.createElement("canvas").getContext("2d"), style=getComputedStyle(el);
    meter.font=[style.fontStyle,style.fontWeight,style.fontSize,style.fontFamily].join(" ");
    const width=meter.measureText(value).width;
    const tick=()=>{
      const t=(performance.now()-startTime)/duration;
      if(t>=1 || book.busy() || reduced.matches){clearCipher();return;}
      const count=Math.floor(value.length*t);
      const scrambled=Array.from(value,(ch,i)=>i<count||ch===" "?ch:chars[Math.floor(Math.random()*chars.length)]).join("");
      el.style.setProperty("--fit", String(width/Math.max(1,meter.measureText(scrambled).width)));
      el.dataset.glyphs=scrambled;
    };
    cipherTimer=setInterval(tick,68);tick();
  }
  words.forEach(el=>{
    el.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")decrypt(el)});
    el.addEventListener("focus",()=>{if(el.matches(":focus-visible"))decrypt(el)});
    el.addEventListener("pointerdown",e=>{if(e.pointerType==="touch")decrypt(el)});
  });
  reduced.addEventListener("change",clearCipher,{signal});
  const tabs = projects.map((p, i) => {
    const b = document.createElement("button");
    b.innerHTML='<span aria-hidden="true" class="thumb"></span><span class="label"><small>NO. '+two(i+1)+'</small>'+p.name+'</span>';
    b.querySelector('.thumb').style.backgroundPosition=(i%2?'96%':'4%')+' '+(i>1?'96%':'4%');
    b.onclick = () => book?.go(i);
    $("nav").append(b);
    const bg = document.createElement("div");
    bg.className = "wash";
    bg.style.setProperty("--a", cases[i][1]);
    bg.style.setProperty("--b", cases[i][2]);
    scope.prepend(bg);
    return b;
  });
  function show(i) {
    if(index===i && $("#category").textContent===projects[i].category){
      $(".ribbon").textContent=two(i+1);
      $("#mobile").textContent=two(i+1)+" / 04";
      return;
    }
    index = i;
    $(".ribbon").textContent=two(i+1);
    if($(".book").classList.contains("inspect")) zoomOff();
    const p = projects[i], c = cases[i];
    all(".wash").reverse().forEach((el, j) => el.classList.toggle("on", j === i));
    scope.style.setProperty("--project", c[0]);
    tabs.forEach((el, j) => {
      if (i === j) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
    $("#lens").style.transform = "translateX(" + 100 * i + "%)";
    $("#counter").textContent = $("#mobile").textContent = two(i + 1) + " / 04";
    projectName.textContent = p.name;
    projectName.setAttribute("aria-label",p.name);
    canvas.setAttribute("aria-label",p.name+" illustration. Click either half to turn pages.");
    $("#category").textContent = p.category;
    $("#summary").textContent = c[3];
    if(!intro) $("#announce").textContent = p.name + ", project " + (i + 1) + " of 4";
    $(".tags").innerHTML = p.stack.split(" \xB7 ").map((t) => "<span>" + t + "</span>").join("");
    $(".repo").hidden = !p.repo;
    if (p.repo) $(".repo").href = "https://github.com/rudrapatel1908/" + p.repo;
  }
  $("#prev").onclick = () => book?.step(-1);
  $("#next").onclick = () => book?.step(1);
  $("#replay").onclick = () => {zoomOff();if (intro) book?.stop(); else book?.replay()};
  function isStill(){return host.dataset.still==="true";}
  const preferences = new MutationObserver(()=>{
    book?.pause(isStill());
    if(isStill()) clearCipher();
    motion();
  });
  preferences.observe(host,{attributes:true,attributeFilter:["data-still"]});
  function motion() {
    $("#replay").disabled = isStill() || reduced.matches;
    $("#replay").style.opacity = isStill() || reduced.matches ? ".45" : "1";
  }
  motion();
  reduced.addEventListener("change", motion, {signal});
  scope.addEventListener("keydown", (e) => {
    if(e.key==="Escape"&&!dialog.open)zoomOff();
    if (dialog.open || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      book?.step(e.key === "ArrowRight" ? 1 : -1);
    }
  });
  const lens=$('#loupe'), zoom=$('#zoom'), spread=$('.book');
  let u=.45,v=.48;
  function glass(e){
    if(!spread.classList.contains("inspect"))return;
    if(e){
      const b=spread.getBoundingClientRect(),a=.028798;
      const x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;
      u=Math.min(.985,Math.max(.015,.5+(x*Math.cos(a)-y*Math.sin(a))/spread.clientWidth));
      v=Math.min(.985,Math.max(.015,.5+(y*Math.cos(a)+x*Math.sin(a))/spread.clientHeight));
    }
    const d=lens.offsetWidth/2,w=spread.clientWidth,h=spread.clientHeight,z=2.15;
    lens.style.left=Math.min(w-d,Math.max(d,w*u))+'px';
    lens.style.top=Math.min(h-d,Math.max(d,h*v))+'px';
    lens.style.backgroundSize=(w*z)+'px '+(h*z*868/660)+'px';
    lens.style.backgroundPosition=(d-4-u*w*z)+'px '+(d-4-(v+104/660)*h*z)+'px';
  }
  function zoomOff(){
    spread.classList.remove('inspect');zoom.setAttribute('aria-pressed','false');lens.style.backgroundImage='';
  }
  zoom.onclick=()=>{
    if(spread.classList.contains('inspect'))return zoomOff();
    if(!book)return;
    book.stop();
    spread.classList.add('inspect');zoom.setAttribute('aria-pressed','true');
    lens.style.backgroundImage='url('+canvas.toDataURL('image/png')+')';
    u=.48;v=.5;glass();
  };

  window.addEventListener('resize',()=>glass(),{signal});
  zoom.addEventListener('keydown',e=>{
    if(!spread.classList.contains('inspect')||!e.key.startsWith('Arrow'))return;
    e.stopPropagation();e.preventDefault();
    u=Math.max(0,Math.min(1,u+(e.key==='ArrowRight'?.06:e.key==='ArrowLeft'?-.06:0)));
    v=Math.max(0,Math.min(1,v+(e.key==='ArrowDown'?.08:e.key==='ArrowUp'?-.08:0)));glass();
  });

  let gesture=null;
  function abandon(){
    if(gesture?.dir)book?.releasePull(false);
    gesture=null;
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary){abandon();return}
    if(e.button!==0||!book)return;
    canvas.setPointerCapture(e.pointerId);
    if(spread.classList.contains('inspect')){glass(e);return}
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,dir:0,
      mobile:innerWidth<=850,w:spread.clientWidth};
  };
  canvas.onpointermove=e=>{
    if(spread.classList.contains('inspect')){glass(e);return}
    const g=gesture;
    if(!g||g.id!==e.pointerId||!g.mobile)return;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(!g.dir){
      if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
      if(Math.abs(dx)<Math.abs(dy)*1.35){abandon();return}
      g.dir=dx<0?1:-1;
    }
    book.scrub(g.dir,(-dx*g.dir-8)/(g.w*.68));
  };
  canvas.onpointerup=e=>{
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    gesture=null;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(g.dir){
      const travel=-g.dir*dx;
      book.releasePull(travel>=g.w*.23 || (travel>26 && travel/Math.max(1,e.timeStamp-g.t)>.38));
    }else if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy))book.step(dx<0?1:-1);
    else if(Math.abs(dx)<7&&Math.abs(dy)<7)book.step(e.offsetX>canvas.clientWidth/2?1:-1);
  };
  canvas.onpointercancel=canvas.onlostpointercapture=abandon;
  window.addEventListener('blur',abandon,{signal});
  window.addEventListener('resize',abandon,{signal});
  // Reserve only the space needed by the longest description at this width.
  const summary=$('#summary');
  function fitCopy(){
    if(innerWidth>850){summary.style.removeProperty('--copy-height');return}
    const probe=summary.cloneNode(false);
    probe.setAttribute('aria-hidden','true');
    probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none;min-height:0;width:'+summary.offsetWidth+'px';
    summary.after(probe);
    let tallest=0;
    for(const item of cases){probe.textContent=item[3];tallest=Math.max(tallest,probe.offsetHeight)}
    probe.remove();summary.style.setProperty('--copy-height',tallest+'px');
  }
  const sizes=new ResizeObserver(fitCopy);
  sizes.observe($('.stage'));
  signal.addEventListener('abort',()=>sizes.disconnect(),{once:true});
  document.fonts.ready.then(()=>{if(!signal.aborted)fitCopy()});
  const shots = ["/sketchbook/edition/trace.webp", "/sketchbook/edition/safe-marg.webp", "/sketchbook/edition/shravan.webp", "/sketchbook/edition/id-forge.webp"];

  $("#explore").onclick = () => {
    book?.stop();clearCipher();zoomOff();
    const p = projects[index], c = cases[index];
    $("#caseNum").textContent = "Case study / " + two(index + 1);
    $(".case").innerHTML = "<small>" + p.category + '</small><h2 id="caseTitle">' + p.name + '</h2><div class="tags">' + $(".tags").innerHTML + '</div><img alt="' + p.name + ' interface" src="' + shots[index] + '"><h3>The problem</h3><p>' + c[4] + "</p><h3>" + (index === 1 ? "Team contribution" : "My contribution") + "</h3><p>" + c[5] + "</p><h3>How it works</h3><ol>" + c[6].map((t, i) => "<li><small>" + two(i + 1) + "</small>" + t + "</li>").join("") + "</ol><h3>" + (index === 2 ? "Retrieval benchmark" : "What this enables") + "</h3><p>" + c[7] + "</p>";
    if (index === 2) $(".case img").classList.add("crop");
    if (p.repo) {
      const link = $(".repo").cloneNode(true);
      link.textContent = "View on GitHub \u2197";
      $(".case").append(link);
    }
    dialog.showModal();

    dialog.scrollTop = 0;
  };
  dialog.addEventListener("wheel",e=>e.stopPropagation());
  dialog.addEventListener("touchmove",e=>e.stopPropagation());
  $("#close").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) dialog.close();
  };
  $(".primary").onpointermove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - r.left + "px");
    el.style.setProperty("--y", e.clientY - r.top + "px");
  };
  const atlas = $("#atlas");
  function prepare(){
    all('.thumb').forEach(el=>el.style.backgroundImage='url('+atlas.src+')');
    book = connectBook(canvas, atlas, show, (value) => {
      intro = value;
      $("#replay span").textContent = value ? "Skip opening" : "Replay";
    },isStill());
    $("#poster").remove();
  };
  show(0);
  if(atlas.complete && atlas.naturalWidth) prepare(); else atlas.addEventListener("load",prepare,{once:true,signal});

  return () => {
    preferences.disconnect();
    controller.abort();
    clearCipher();
    book?.destroy();
    if (dialog.open) dialog.close();
    scope.remove();
  };
}
