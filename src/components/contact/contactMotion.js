// Static artwork and scoped styles. Visitor input is only ever sent as JSON.
const template = `<style>.shell{--paper:#0b182b;--ink:#f9f3e6;--mut:#bdcedc;--teal:#99e6d9;--gold:#ffbf89;--haze:#256883;--dawn:#433887;--pane:#102239;--sun:#ffc269;--line:color-mix(in srgb,var(--ink) 20%,transparent);--glass:color-mix(in srgb,var(--pane) 75%,transparent)}

:host{display:block}
.shell{font:16px/1.35 RP-DM,Arial,sans-serif;background:var(--paper);color:var(--ink)}
*{box-sizing:border-box}
button{border:none;background:none;color:inherit;cursor:pointer;font:inherit;padding:0}
h2,h3,h4,p{margin:0}
em{font:italic 400 1em/1.06 RP-Play,Georgia,serif;letter-spacing:-.052em}
[hidden]{display:none!important}
#contact .disclaimer{font-size:13px}
#send:disabled{cursor:wait}
#contact{position:relative;isolation:isolate;background:radial-gradient(ellipse 59% 32% at 82% 14%,color-mix(in srgb,var(--haze) 54%, transparent),transparent),radial-gradient(ellipse 55% 33% at 4% 40%,color-mix(in srgb,var(--dawn) 36%,transparent),transparent),var(--paper);color:var(--ink);overflow:clip}
#contact:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:repeating-linear-gradient(123deg,transparent 0 130px,#ffffff08 151px, transparent 194px);mask-image:linear-gradient(45deg,transparent 50%,#000 78%,transparent)}
#contact em{color:var(--teal)}
#contact a{text-decoration:none;color:inherit}
.container{width:min(87%,1480px);margin:auto}
.kicker,.tiny,#contact label,.micro,#contact legend{font:500 11px/1.45 'Courier New',monospace;letter-spacing:.105em;text-transform:uppercase}
.kicker,.flex,.social,.glassBtn,.metaLine,#contact summary,.barEnd{display:flex;align-items:center}
.kicker,.metaLine,.barEnd,#contact summary{justify-content:space-between}
.kicker{height:94px;border-bottom:1px solid var(--line);color:var(--mut)}
.kicker b,.tiny{color:var(--gold)}
.kicker b:before,.tiny:before{content:'✦';margin-right:10px}
#theme{appearance:none;border:0;color:var(--ink);padding:8px 6px;background:transparent;font:600 13px RP-DM;cursor:pointer}
#theme option{background:var(--paper);color:var(--ink)}
.switch{display:flex;align-items:center;gap:3px;padding:1px 13px;border:1px solid var(--line);border-radius:40px;background:var(--glass)}
#pause{font:14px RP-DM;letter-spacing:1px;width:38px;height:38px;border:1px solid var(--line);border-radius:50%;margin-left:8px}
#contact .lead,.duo,.questions{display:grid;align-items:center;grid-template-columns:1.1fr 1fr;gap:5%;border-bottom:1px solid var(--line)}
#contact .lead{grid-template-columns:1.32fr 1fr;min-height:clamp(460px,73svh,760px);padding:56px 0 68px}
#contact h2,#contact h3,#contact h4{letter-spacing:-.066em;margin:0;font-weight:700;line-height:1.02}
#contact h2{font-size:clamp(65px,7.9vw,142px)}
#contact h3{font-size:clamp(46px,5vw,96px);margin:22px 0}
#contact p{color:var(--mut);line-height:1.58;text-wrap:pretty;font-size:clamp(16px,1.26vw,20px)}
#contact .lead p{max-width:46ch;margin:28px 0}
.split{display:block;overflow:hidden;padding:.09em .13em .19em 0;margin:-.09em -.13em -.19em 0}
.split i{display:inline-block;font-style:inherit}
html.motion .unseen .split i{opacity:0;transform:translateY(110%) rotate(7deg)}
.split i{transition:transform .81s cubic-bezier(.16,.82,.22,1) var(--delay),opacity .55s var(--delay)}
#contact .rise{transition:opacity .7s .23s,transform .75s .23s}
html.motion .unseen .rise{opacity:0;transform:translateY(20px)}
.glassBtn{width:max-content;min-height:48px;font-size:14px;font-weight:bold;border-radius:60px;isolation:isolate;position:relative;gap:17px;padding:0 22px;box-shadow:0 10px 20px #020f201a,inset 0 1px 2px #fff5;transition:translate .25s,box-shadow .25s;overflow:hidden;background:var(--pane)}
.glassBtn:before,.glassBtn:after{position:absolute;content:"";z-index:-1}
.glassBtn:before{inset:-250%;background:conic-gradient(#c8946d,#fbf7ee,#569fb1,#e1effa,#684a30,#f2c897,#77dadc,#f7e2b9,#c8946d);animation:metal 8s linear infinite}
.glassBtn:after{inset:1.6px;background:radial-gradient(ellipse 60px 56px at var(--x,-5%) var(--y,0%),#ffffff36,transparent),var(--pane);border-radius:inherit;box-shadow:inset 0 1px 3px #fff3}
.glassBtn:hover{translate:0 -3px;box-shadow:0 10px 25px color-mix(in srgb,var(--teal) 20%,transparent)}
.glassBtn:active{scale:.96}
.glassBtn b{font-size:19px;transition:translate .24s}.glassBtn:hover b{translate:2px -2px}
@keyframes metal{to{transform:rotate(360deg)}}
#postage{position:relative;width:clamp(198px,20vw,345px);aspect-ratio:4/5;place-self:center;perspective:900px;rotate:9deg;filter:drop-shadow(0 25px 22px #00112746);transition:rotate .6s;z-index:2}
#postage:hover,#postage.flip{rotate:1deg}
#stamp3d,#stamp3d>span{position:absolute;inset:0;display:block}
#stamp3d{transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(calc(var(--ry,0deg) + var(--flip,0deg)));transition:transform .65s cubic-bezier(.16,.8,.27,1)}
.flip #stamp3d{--flip:180deg}
#stamp3d>span{background:#fff5dd;backface-visibility:hidden;mask:radial-gradient(circle at 0 50%,transparent 3px,#000 3.7px) left / 51% 5% repeat-y,radial-gradient(circle at 100% 50%,transparent 3px,#000 3.7px) right / 51% 5% repeat-y;clip-path:polygon(1.250% 0.000%,1.417% 0.500%,1.875% 0.866%,2.500% 1.000%,3.125% 0.866%,3.583% 0.500%,3.750% 0.000%,6.250% 0.000%,6.417% 0.500%,6.875% 0.866%,7.500% 1.000%,8.125% 0.866%,8.583% 0.500%,8.750% 0.000%,11.250% 0.000%,11.417% 0.500%,11.875% 0.866%,12.500% 1.000%,13.125% 0.866%,13.583% 0.500%,13.750% 0.000%,16.250% 0.000%,16.417% 0.500%,16.875% 0.866%,17.500% 1.000%,18.125% 0.866%,18.583% 0.500%,18.750% 0.000%,21.250% 0.000%,21.417% 0.500%,21.875% 0.866%,22.500% 1.000%,23.125% 0.866%,23.583% 0.500%,23.750% 0.000%,26.250% 0.000%,26.417% 0.500%,26.875% 0.866%,27.500% 1.000%,28.125% 0.866%,28.583% 0.500%,28.750% 0.000%,31.250% 0.000%,31.417% 0.500%,31.875% 0.866%,32.500% 1.000%,33.125% 0.866%,33.583% 0.500%,33.750% 0.000%,36.250% 0.000%,36.417% 0.500%,36.875% 0.866%,37.500% 1.000%,38.125% 0.866%,38.583% 0.500%,38.750% 0.000%,41.250% 0.000%,41.417% 0.500%,41.875% 0.866%,42.500% 1.000%,43.125% 0.866%,43.583% 0.500%,43.750% 0.000%,46.250% 0.000%,46.417% 0.500%,46.875% 0.866%,47.500% 1.000%,48.125% 0.866%,48.583% 0.500%,48.750% 0.000%,51.250% 0.000%,51.417% 0.500%,51.875% 0.866%,52.500% 1.000%,53.125% 0.866%,53.583% 0.500%,53.750% 0.000%,56.250% 0.000%,56.417% 0.500%,56.875% 0.866%,57.500% 1.000%,58.125% 0.866%,58.583% 0.500%,58.750% 0.000%,61.250% 0.000%,61.417% 0.500%,61.875% 0.866%,62.500% 1.000%,63.125% 0.866%,63.583% 0.500%,63.750% 0.000%,66.250% 0.000%,66.417% 0.500%,66.875% 0.866%,67.500% 1.000%,68.125% 0.866%,68.583% 0.500%,68.750% 0.000%,71.250% 0.000%,71.417% 0.500%,71.875% 0.866%,72.500% 1.000%,73.125% 0.866%,73.583% 0.500%,73.750% 0.000%,76.250% 0.000%,76.417% 0.500%,76.875% 0.866%,77.500% 1.000%,78.125% 0.866%,78.583% 0.500%,78.750% 0.000%,81.250% 0.000%,81.417% 0.500%,81.875% 0.866%,82.500% 1.000%,83.125% 0.866%,83.583% 0.500%,83.750% 0.000%,86.250% 0.000%,86.417% 0.500%,86.875% 0.866%,87.500% 1.000%,88.125% 0.866%,88.583% 0.500%,88.750% 0.000%,91.250% 0.000%,91.417% 0.500%,91.875% 0.866%,92.500% 1.000%,93.125% 0.866%,93.583% 0.500%,93.750% 0.000%,96.250% 0.000%,96.417% 0.500%,96.875% 0.866%,97.500% 1.000%,98.125% 0.866%,98.583% 0.500%,98.750% 0.000%,100.000% 0.000%,100.000% 100.000%,98.750% 100.000%,98.583% 99.500%,98.125% 99.134%,97.500% 99.000%,96.875% 99.134%,96.417% 99.500%,96.250% 100.000%,93.750% 100.000%,93.583% 99.500%,93.125% 99.134%,92.500% 99.000%,91.875% 99.134%,91.417% 99.500%,91.250% 100.000%,88.750% 100.000%,88.583% 99.500%,88.125% 99.134%,87.500% 99.000%,86.875% 99.134%,86.417% 99.500%,86.250% 100.000%,83.750% 100.000%,83.583% 99.500%,83.125% 99.134%,82.500% 99.000%,81.875% 99.134%,81.417% 99.500%,81.250% 100.000%,78.750% 100.000%,78.583% 99.500%,78.125% 99.134%,77.500% 99.000%,76.875% 99.134%,76.417% 99.500%,76.250% 100.000%,73.750% 100.000%,73.583% 99.500%,73.125% 99.134%,72.500% 99.000%,71.875% 99.134%,71.417% 99.500%,71.250% 100.000%,68.750% 100.000%,68.583% 99.500%,68.125% 99.134%,67.500% 99.000%,66.875% 99.134%,66.417% 99.500%,66.250% 100.000%,63.750% 100.000%,63.583% 99.500%,63.125% 99.134%,62.500% 99.000%,61.875% 99.134%,61.417% 99.500%,61.250% 100.000%,58.750% 100.000%,58.583% 99.500%,58.125% 99.134%,57.500% 99.000%,56.875% 99.134%,56.417% 99.500%,56.250% 100.000%,53.750% 100.000%,53.583% 99.500%,53.125% 99.134%,52.500% 99.000%,51.875% 99.134%,51.417% 99.500%,51.250% 100.000%,48.750% 100.000%,48.583% 99.500%,48.125% 99.134%,47.500% 99.000%,46.875% 99.134%,46.417% 99.500%,46.250% 100.000%,43.750% 100.000%,43.583% 99.500%,43.125% 99.134%,42.500% 99.000%,41.875% 99.134%,41.417% 99.500%,41.250% 100.000%,38.750% 100.000%,38.583% 99.500%,38.125% 99.134%,37.500% 99.000%,36.875% 99.134%,36.417% 99.500%,36.250% 100.000%,33.750% 100.000%,33.583% 99.500%,33.125% 99.134%,32.500% 99.000%,31.875% 99.134%,31.417% 99.500%,31.250% 100.000%,28.750% 100.000%,28.583% 99.500%,28.125% 99.134%,27.500% 99.000%,26.875% 99.134%,26.417% 99.500%,26.250% 100.000%,23.750% 100.000%,23.583% 99.500%,23.125% 99.134%,22.500% 99.000%,21.875% 99.134%,21.417% 99.500%,21.250% 100.000%,18.750% 100.000%,18.583% 99.500%,18.125% 99.134%,17.500% 99.000%,16.875% 99.134%,16.417% 99.500%,16.250% 100.000%,13.750% 100.000%,13.583% 99.500%,13.125% 99.134%,12.500% 99.000%,11.875% 99.134%,11.417% 99.500%,11.250% 100.000%,8.750% 100.000%,8.583% 99.500%,8.125% 99.134%,7.500% 99.000%,6.875% 99.134%,6.417% 99.500%,6.250% 100.000%,3.750% 100.000%,3.583% 99.500%,3.125% 99.134%,2.500% 99.000%,1.875% 99.134%,1.417% 99.500%,1.250% 100.000%,0.000% 100.000%,0.000% 0.000%)}
.front svg{width:100%;height:100%}
.front:after{content:"";position:absolute;inset:0;background:linear-gradient(117deg,transparent 30%,#ffd0884d 40%,#eafaff80 48%,#9decff50 51%,transparent 65%);background-size:300% 100%;animation:foil 6s ease-in-out infinite;mix-blend-mode:screen}
@keyframes foil{0%,18%{background-position:100%}58%,100%{background-position:0}}
#stamp3d .back{display:flex;transform:rotateY(180deg);flex-direction:column;align-items:center;justify-content:center;padding:12%;color:#523426;background:repeating-linear-gradient(#fff4dd 0 29px,#d8c7ad 30px)}
#stamp3d .back em{font-size:clamp(22px,2.2vw,40px);color:#633618}
.sign{width:185px;max-width:100%;height:auto;display:block}
.back .sign{filter:grayscale(1) invert(1);mix-blend-mode:multiply}
#seal{position:absolute;width:49%;top:6%;left:-24%;color:var(--ink);filter:drop-shadow(0 1px 2px #10243955);rotate:-25deg;pointer-events:none;opacity:0}
#postage.landed:not(.flip) #seal{opacity:1;animation:stampIn .42s both}
@keyframes stampIn{0%{opacity:0;scale:1.8}65%{scale:.87}100%{scale:1}}
#postage .micro{position:absolute;bottom:-35px;left:0;width:100%;color:var(--mut);font-size:10px}
#courier{position:fixed;z-index:9;pointer-events:none;filter:drop-shadow(0 7px 8px #49281144);width:72px;left:0;top:0;transform-origin:center}
#trail{position:fixed;inset:0;height:100%;width:100%;z-index:4;pointer-events:none}
#trail path{stroke:var(--gold);stroke-width:1.7;fill:none;stroke-dasharray:4 8;stroke-linecap:round}
.duo,.questions{padding:clamp(64px,8vw,138px) 0;align-items:start;grid-template-columns:.9fr 1.1fr}
.reach{padding-top:25px}
#contact .reach p{max-width:35ch}
.emailRow{gap:10px;margin:26px 0;flex-wrap:wrap}
#contact .emailRow a{font-weight:bold;font-size:clamp(18px,1.8vw,32px);letter-spacing:-.04em}
#copy{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);color:var(--teal);background:var(--glass)}
#copy svg{width:17px}
#copied{color:var(--teal);font-size:12px}
.social{gap:12px;flex-wrap:wrap}.social .glassBtn{font-size:13px;min-height:42px;padding:0 15px;gap:9px}
.profile{position:relative}.profile .mini{position:absolute;bottom:calc(100% + 10px);opacity:0;color:var(--ink);background:var(--pane);border-radius:14px;border:1px solid var(--line);width:max-content;padding:12px 16px;pointer-events:none;transition:.25s;font-size:13px;z-index:2;box-shadow:0 8px 22px #0002}
.mini span{display:block;color:var(--mut);font-size:12px}
.profile:is(:hover,:focus-within) .mini{opacity:1;translate:0 -5px}
.local{max-width:410px;padding:18px 21px;border-radius:18px;background:linear-gradient(112deg,color-mix(in srgb,var(--teal) 8%,transparent),transparent);border:1px solid var(--line);margin-top:36px}
.local .flex{gap:10px;font-size:14px;font-weight:bold;margin-bottom:14px}
.local i{height:8px;width:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 5px color-mix(in srgb,var(--teal) 15%,transparent)}
.local .metaLine{color:var(--mut);font-size:13px}.local time{font:13px monospace}
#postcard{position:relative;isolation:isolate}
#letter{border-radius:22px;padding:clamp(22px,3.1vw,54px);border:1px solid var(--line);box-shadow:0 24px 58px #02162724,inset 0 1px #ffffff29;background:linear-gradient(130deg,#ffffff09,transparent),var(--glass);position:relative;overflow:hidden}
#letter:before{position:absolute;content:"";top:0;left:0;right:0;height:5px;background:repeating-linear-gradient(120deg,var(--gold) 0 19px,transparent 19px 32px,var(--teal) 32px 51px,transparent 51px 64px)}
#letter .metaLine{margin-bottom:28px}#letter h4{font-size:clamp(26px,2.2vw,43px);letter-spacing:-.045em}
#letter .micro,#contact legend,#contact label{color:var(--mut);font-size:11px}#letter .micro{color:var(--gold)}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:18px}
#contact input,#contact textarea{display:block;width:100%;border:0;outline:none;border-bottom:1px solid var(--line);font:15px/1.5 RP-DM;color:var(--ink);background:transparent;padding:9px 0;border-radius:0}
#contact textarea{resize:vertical;min-height:88px;max-height:230px}
#contact :is(input,textarea)::placeholder{color:var(--mut);opacity:.75}
#contact :is(input,textarea):focus{border-color:var(--teal);box-shadow:0 1px var(--teal)}
fieldset{border:0;padding:0;margin:25px 0;min-width:0}
legend{padding:0 0 10px}
#chips{display:flex;gap:7px;flex-wrap:wrap}
#chips button{padding:8px 13px;border:1px solid var(--line);border-radius:30px;font-size:13px;transition:background .25s,color .25s}
#chips button[aria-pressed=true],#chips button:hover{background:var(--teal);color:var(--paper)}
#chips button[aria-pressed=true]:before{content:'✓ ';font-weight:bold}
#words{display:flex;justify-content:space-between}
#meter{height:2px;background:var(--teal);position:relative;width:0;transition:width .25s}
#meter svg{width:23px;position:absolute;right:-10px;top:-12px;rotate:-12deg}
#send{margin:26px 0 12px;width:100%;justify-content:center;color:var(--paper);font-size:15px}#send:after{background:radial-gradient(ellipse 100px 78px at var(--x) var(--y),#ffffff55,transparent),var(--teal)}
#contact .disclaimer{font-size:12px;line-height:1.5;text-align:center;color:var(--mut)}
#delivery{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:18px;text-align:center;perspective:900px}
[hidden]{display:none!important}
#envelope{position:relative;width:min(250px,66%);aspect-ratio:1.6;background:#ae825a;border-radius:9px;box-shadow:0 18px 28px #00192345}
#envelope:before,#envelope:after,#flap{content:"";position:absolute;inset:0;border-radius:8px}
#envelope:before{background:#e5c293;clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%)}
#envelope:after{background:#fff1d4;clip-path:polygon(0 100%,50% 35%,100% 100%)}
#flap{z-index:2;background:linear-gradient(#fffaf0,#e8c591);clip-path:polygon(0 0,100% 0,50% 61%);transform-origin:top}
#wax{position:absolute;inset:40% auto auto 41%;width:18%;aspect-ratio:1;display:grid;place-items:center;background:#af391c;color:#fff1c8;border:3px double #f68b4a;font:italic 21px play;border-radius:50%;z-index:3;box-shadow:0 4px 8px #4115}
#result{padding:22px}#result h4{font-size:38px}#result p{margin:20px auto;max-width:36ch}#again{margin:auto}
#contact summary{font-size:clamp(16px,1.4vw,23px);font-weight:700;letter-spacing:-.025em;padding:21px 0;cursor:pointer;gap:15px}
summary::-webkit-details-marker{display:none}
details{border-bottom:1px solid var(--line)}
details[open] summary{color:var(--teal)}
summary:after{content:"+";font:24px RP-DM;transition:rotate .3s}
details[open] summary:after{rotate:45deg}
summary:before{content:attr(data-num);font:12px monospace;letter-spacing:.07em;color:var(--gold)}
summary span{flex:1}
#contact details p{padding:0 26px 24px 32px;font-size:16px}
footer{position:relative;text-align:center;padding:96px 0 26px}
footer canvas{position:absolute;z-index:-1;inset:0;width:100%;height:100%;mask-image:linear-gradient(transparent,#000 34%,#000)}
#contact footer h3{font-size:clamp(70px,12.3vw,240px);margin:10px 0}
footer .sign{margin:14px auto;filter:sepia(.9) saturate(1.5);mix-blend-mode:screen}
 .shell:not([data-night]) footer .sign{filter:grayscale(1) invert(1);mix-blend-mode:multiply}
#egg{font-size:14px;color:var(--mut);padding:10px}
.barEnd{padding-top:22px;margin-top:54px;border-top:1px solid var(--line);font-size:13px;color:var(--mut)}
.barEnd button{font-weight:bold;padding:8px}
button:focus-visible,#contact a:focus-visible,summary:focus-visible{outline:2px solid var(--gold);outline-offset:4px}
@media(max-width:820px){
#contact .lead,.duo,.questions{grid-template-columns:1fr;gap:35px;padding:50px 0}
.kicker{height:75px}#contact h2{font-size:clamp(58px,13vw,88px)}
#postage{width:min(53vw,210px);margin:18px 0 40px}
.container{width:89%}.reach{padding:0}.switch{padding:0 8px}.fields{grid-template-columns:1fr;gap:20px}
#contact h3{margin:14px 0}.barEnd{text-align:left;gap:15px;font-size:11px}.barEnd button{white-space:nowrap}
#contact .lead p{margin:22px 0}.social{gap:8px}.social .glassBtn{font-size:12px;gap:6px;padding:0 11px}
#letter .metaLine{gap:10px}#letter .micro{font-size:9px}.local .metaLine{font-size:12px}
#letter{padding:24px 18px}.emailRow{gap:7px}.kicker{font-size:10px}
#contact input,#contact textarea{font-size:16px}#contact footer h3{font-size:16vw}
#contact .questions{gap:8px}footer{padding-top:64px}
}
.shell.paused *,.shell.paused *:before,.shell.paused *:after{animation-play-state:paused!important;transition:none!important}
.shell.paused .split i,.shell.paused .rise{transform:none!important;opacity:1!important}

#contact .split{overflow:visible}
#contact .piece{display:inline-block;transform-origin:center;white-space:nowrap}
#contact .glassBtn:before{inset:50% auto auto 50%;width:115%;height:auto;aspect-ratio:1;translate:-50% -50%}
#contact details p{padding-bottom:0}
#contact details p:after{content:'';display:block;height:24px}
#contact details[data-closing=true] summary:after{rotate:0deg}
#contact .questions{padding-block:clamp(46px,6vw,90px)}
#contact .duo{padding-block:clamp(48px,5vw,85px)}
#contact footer{padding-top:clamp(50px,6vw,88px)}
#contact .lead{padding-bottom:76px}
#contact #postage:not(.landed) .micro{opacity:0}
#postage .micro{transition:opacity .35s}
#courier{will-change:transform;z-index:50;overflow:visible}
#trail{z-index:49}
#runway{overflow-anchor:none}
#contact{overflow-anchor:none}
.shell.paused #contact #seal{animation:none;opacity:1}
@media(prefers-reduced-motion:reduce){#contact *,#contact *:before,#contact *:after{animation:none!important;transition:none!important}}
#contact #postcard{transition:none}
#contact .lead h2 .split+em{margin-top:-.18em}
#contact .lead a,#contact .glassBtn{transition:box-shadow .24s,translate .22s,scale .18s}
#contact #postage:not(.landed){rotate:9deg}
#contact #postage:not(.landed) #stamp3d{transform:none}
#contact #postage.flip #seal{opacity:0}
#contact .lead{min-height:min(76svh,790px)}
#contact .lead p{margin-top:30px}
#contact .piece{vertical-align:baseline}
#contact .front:after{pointer-events:none}
#contact .lead a:focus-visible,#contact :focus-visible{outline:2px solid var(--teal);outline-offset:4px}
#copy[data-ok]::after{content:'✓'}#send:after{background:radial-gradient(ellipse 100px 78px at var(--x,0%) var(--y,0%),#ffffff55,transparent),var(--teal)}#stamp3d .front svg{overflow:hidden}#contact details p{overflow:hidden}#postage:not(.landed) #seal{display:none}#contact button:disabled{opacity:.45}#contact .social .glassBtn span{display:inline-block}#contact .barEnd button{min-height:44px}#postage .back .sign{max-width:120%}#contact .kicker{gap:5px}#contact .lead h2{padding-bottom:.12em}#contact input,#contact textarea{font-family:RP-DM,sans-serif}#contact .split{line-height:1.13}#contact .split i{font-style:inherit}
@media(max-width:390px){#contact .lead h2{font-size:14vw}#contact h3{font-size:12vw}.kicker b{letter-spacing:.04em}.kicker b:before{display:none}.social .glassBtn{padding:0 8px}.local{padding:15px 12px}}

/* RP mobile contact v1 */
@media(max-width:920px){
 #contact :is(#pause,#copy){width:44px;height:44px;flex:none}
 #theme,#egg,#backTop,#chips button,#contact .social .glassBtn{min-height:44px}
 #contact .emailRow a{display:flex;align-items:center;min-height:44px;font-size:clamp(15px,4.85vw,20px)}
 #contact .emailRow{justify-content:space-between;max-width:340px}
 #contact .social{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));max-width:410px;gap:7px}
 #contact .social .glassBtn{width:100%;justify-content:center;padding:0 3px;gap:4px;font-size:clamp(12px,3vw,14px)}
 #contact .profile .mini{display:none}
 #letter input,#letter textarea{font-size:16px;scroll-margin-block:22px;min-height:46px}
 #contact #message{min-height:110px}
 #letter .metaLine{flex-wrap:wrap;row-gap:5px;margin-bottom:22px}
 #letter h4{font-size:clamp(23px,6.5vw,30px)}
 #chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #chips button{padding:6px 3px;font-size:clamp(12px,3vw,14px)}
 #chips button:last-child:nth-child(odd){grid-column:1/-1}
 #chips button[aria-pressed=true]:before{content:"✓ ";font-size:11px}
 #contact #send{min-height:50px}
 #contact summary{min-height:54px;gap:10px}
 #contact .barEnd{padding-bottom:max(20px,env(safe-area-inset-bottom))}
 #contact :is(button,a,summary,select):focus-visible{outline:2px solid var(--teal);outline-offset:3px}
}
@media(max-width:820px){
 #contact .lead{padding:clamp(28px,5svh,48px) 0 35px;gap:22px}
 #contact .duo{position:relative;gap:30px;padding:40px 0}
 #contact .questions{padding:38px 0}
 #contact #letter .micro{font-size:10px;letter-spacing:.06em}
 #postage{margin:8px 0 36px}
}
@media(max-width:380px){
 #letter .metaLine{flex-direction:column;align-items:flex-start}
 #contact .kicker b{font-size:10px}
 #contact .local time{font-size:11px}
 #contact #chips button{font-size:12px}
}
/* RP postal edition v2. The front and back never share a 3D stacking context. */
#contact #postage{appearance:none;-webkit-appearance:none;display:block;overflow:visible;perspective:none;filter:none;isolation:isolate;touch-action:manipulation;box-shadow:0 23px 34px -12px #0011274a}
#contact #stamp3d{transform:none;transform-style:flat;transition:none}
#contact #stamp3d>span{backface-visibility:visible;-webkit-backface-visibility:visible;transform:none;visibility:visible;opacity:1;mask:none;-webkit-mask:none;clip-path:polygon(0% 0%,1.2% 0%,1.6% 0.68%,2.5% 1%,3.4% 0.68%,3.8% 0%,5% 0%,6.2% 0%,6.6% 0.68%,7.5% 1%,8.4% 0.68%,8.8% 0%,10% 0%,11.2% 0%,11.6% 0.68%,12.5% 1%,13.4% 0.68%,13.8% 0%,15% 0%,16.2% 0%,16.6% 0.68%,17.5% 1%,18.4% 0.68%,18.8% 0%,20% 0%,21.2% 0%,21.6% 0.68%,22.5% 1%,23.4% 0.68%,23.8% 0%,25% 0%,26.2% 0%,26.6% 0.68%,27.5% 1%,28.4% 0.68%,28.8% 0%,30% 0%,31.2% 0%,31.6% 0.68%,32.5% 1%,33.4% 0.68%,33.8% 0%,35% 0%,36.2% 0%,36.6% 0.68%,37.5% 1%,38.4% 0.68%,38.8% 0%,40% 0%,41.2% 0%,41.6% 0.68%,42.5% 1%,43.4% 0.68%,43.8% 0%,45% 0%,46.2% 0%,46.6% 0.68%,47.5% 1%,48.4% 0.68%,48.8% 0%,50% 0%,51.2% 0%,51.6% 0.68%,52.5% 1%,53.4% 0.68%,53.8% 0%,55% 0%,56.2% 0%,56.6% 0.68%,57.5% 1%,58.4% 0.68%,58.8% 0%,60% 0%,61.2% 0%,61.6% 0.68%,62.5% 1%,63.4% 0.68%,63.8% 0%,65% 0%,66.2% 0%,66.6% 0.68%,67.5% 1%,68.4% 0.68%,68.8% 0%,70% 0%,71.2% 0%,71.6% 0.68%,72.5% 1%,73.4% 0.68%,73.8% 0%,75% 0%,76.2% 0%,76.6% 0.68%,77.5% 1%,78.4% 0.68%,78.8% 0%,80% 0%,81.2% 0%,81.6% 0.68%,82.5% 1%,83.4% 0.68%,83.8% 0%,85% 0%,86.2% 0%,86.6% 0.68%,87.5% 1%,88.4% 0.68%,88.8% 0%,90% 0%,91.2% 0%,91.6% 0.68%,92.5% 1%,93.4% 0.68%,93.8% 0%,95% 0%,96.2% 0%,96.6% 0.68%,97.5% 1%,98.4% 0.68%,98.8% 0%,100% 0%,100% 0.96%,99.15% 1.28%,98.75% 2%,99.15% 2.72%,100% 3.04%,100% 4%,100% 4.96%,99.15% 5.28%,98.75% 6%,99.15% 6.72%,100% 7.04%,100% 8%,100% 8.96%,99.15% 9.28%,98.75% 10%,99.15% 10.72%,100% 11.04%,100% 12%,100% 12.96%,99.15% 13.28%,98.75% 14%,99.15% 14.72%,100% 15.04%,100% 16%,100% 16.96%,99.15% 17.28%,98.75% 18%,99.15% 18.72%,100% 19.04%,100% 20%,100% 20.96%,99.15% 21.28%,98.75% 22%,99.15% 22.72%,100% 23.04%,100% 24%,100% 24.96%,99.15% 25.28%,98.75% 26%,99.15% 26.72%,100% 27.04%,100% 28%,100% 28.96%,99.15% 29.28%,98.75% 30%,99.15% 30.72%,100% 31.04%,100% 32%,100% 32.96%,99.15% 33.28%,98.75% 34%,99.15% 34.72%,100% 35.04%,100% 36%,100% 36.96%,99.15% 37.28%,98.75% 38%,99.15% 38.72%,100% 39.04%,100% 40%,100% 40.96%,99.15% 41.28%,98.75% 42%,99.15% 42.72%,100% 43.04%,100% 44%,100% 44.96%,99.15% 45.28%,98.75% 46%,99.15% 46.72%,100% 47.04%,100% 48%,100% 48.96%,99.15% 49.28%,98.75% 50%,99.15% 50.72%,100% 51.04%,100% 52%,100% 52.96%,99.15% 53.28%,98.75% 54%,99.15% 54.72%,100% 55.04%,100% 56%,100% 56.96%,99.15% 57.28%,98.75% 58%,99.15% 58.72%,100% 59.04%,100% 60%,100% 60.96%,99.15% 61.28%,98.75% 62%,99.15% 62.72%,100% 63.04%,100% 64%,100% 64.96%,99.15% 65.28%,98.75% 66%,99.15% 66.72%,100% 67.04%,100% 68%,100% 68.96%,99.15% 69.28%,98.75% 70%,99.15% 70.72%,100% 71.04%,100% 72%,100% 72.96%,99.15% 73.28%,98.75% 74%,99.15% 74.72%,100% 75.04%,100% 76%,100% 76.96%,99.15% 77.28%,98.75% 78%,99.15% 78.72%,100% 79.04%,100% 80%,100% 80.96%,99.15% 81.28%,98.75% 82%,99.15% 82.72%,100% 83.04%,100% 84%,100% 84.96%,99.15% 85.28%,98.75% 86%,99.15% 86.72%,100% 87.04%,100% 88%,100% 88.96%,99.15% 89.28%,98.75% 90%,99.15% 90.72%,100% 91.04%,100% 92%,100% 92.96%,99.15% 93.28%,98.75% 94%,99.15% 94.72%,100% 95.04%,100% 96%,100% 96.96%,99.15% 97.28%,98.75% 98%,99.15% 98.72%,100% 99.04%,100% 100%,98.8% 100%,98.4% 99.32%,97.5% 99%,96.6% 99.32%,96.2% 100%,95% 100%,93.8% 100%,93.4% 99.32%,92.5% 99%,91.6% 99.32%,91.2% 100%,90% 100%,88.8% 100%,88.4% 99.32%,87.5% 99%,86.6% 99.32%,86.2% 100%,85% 100%,83.8% 100%,83.4% 99.32%,82.5% 99%,81.6% 99.32%,81.2% 100%,80% 100%,78.8% 100%,78.4% 99.32%,77.5% 99%,76.6% 99.32%,76.2% 100%,75% 100%,73.8% 100%,73.4% 99.32%,72.5% 99%,71.6% 99.32%,71.2% 100%,70% 100%,68.8% 100%,68.4% 99.32%,67.5% 99%,66.6% 99.32%,66.2% 100%,65% 100%,63.8% 100%,63.4% 99.32%,62.5% 99%,61.6% 99.32%,61.2% 100%,60% 100%,58.8% 100%,58.4% 99.32%,57.5% 99%,56.6% 99.32%,56.2% 100%,55% 100%,53.8% 100%,53.4% 99.32%,52.5% 99%,51.6% 99.32%,51.2% 100%,50% 100%,48.8% 100%,48.4% 99.32%,47.5% 99%,46.6% 99.32%,46.2% 100%,45% 100%,43.8% 100%,43.4% 99.32%,42.5% 99%,41.6% 99.32%,41.2% 100%,40% 100%,38.8% 100%,38.4% 99.32%,37.5% 99%,36.6% 99.32%,36.2% 100%,35% 100%,33.8% 100%,33.4% 99.32%,32.5% 99%,31.6% 99.32%,31.2% 100%,30% 100%,28.8% 100%,28.4% 99.32%,27.5% 99%,26.6% 99.32%,26.2% 100%,25% 100%,23.8% 100%,23.4% 99.32%,22.5% 99%,21.6% 99.32%,21.2% 100%,20% 100%,18.8% 100%,18.4% 99.32%,17.5% 99%,16.6% 99.32%,16.2% 100%,15% 100%,13.8% 100%,13.4% 99.32%,12.5% 99%,11.6% 99.32%,11.2% 100%,10% 100%,8.8% 100%,8.4% 99.32%,7.5% 99%,6.6% 99.32%,6.2% 100%,5% 100%,3.8% 100%,3.4% 99.32%,2.5% 99%,1.6% 99.32%,1.2% 100%,0% 100%,0% 99.04%,0.85% 98.72%,1.25% 98%,0.85% 97.28%,0% 96.96%,0% 96%,0% 95.04%,0.85% 94.72%,1.25% 94%,0.85% 93.28%,0% 92.96%,0% 92%,0% 91.04%,0.85% 90.72%,1.25% 90%,0.85% 89.28%,0% 88.96%,0% 88%,0% 87.04%,0.85% 86.72%,1.25% 86%,0.85% 85.28%,0% 84.96%,0% 84%,0% 83.04%,0.85% 82.72%,1.25% 82%,0.85% 81.28%,0% 80.96%,0% 80%,0% 79.04%,0.85% 78.72%,1.25% 78%,0.85% 77.28%,0% 76.96%,0% 76%,0% 75.04%,0.85% 74.72%,1.25% 74%,0.85% 73.28%,0% 72.96%,0% 72%,0% 71.04%,0.85% 70.72%,1.25% 70%,0.85% 69.28%,0% 68.96%,0% 68%,0% 67.04%,0.85% 66.72%,1.25% 66%,0.85% 65.28%,0% 64.96%,0% 64%,0% 63.04%,0.85% 62.72%,1.25% 62%,0.85% 61.28%,0% 60.96%,0% 60%,0% 59.04%,0.85% 58.72%,1.25% 58%,0.85% 57.28%,0% 56.96%,0% 56%,0% 55.04%,0.85% 54.72%,1.25% 54%,0.85% 53.28%,0% 52.96%,0% 52%,0% 51.04%,0.85% 50.72%,1.25% 50%,0.85% 49.28%,0% 48.96%,0% 48%,0% 47.04%,0.85% 46.72%,1.25% 46%,0.85% 45.28%,0% 44.96%,0% 44%,0% 43.04%,0.85% 42.72%,1.25% 42%,0.85% 41.28%,0% 40.96%,0% 40%,0% 39.04%,0.85% 38.72%,1.25% 38%,0.85% 37.28%,0% 36.96%,0% 36%,0% 35.04%,0.85% 34.72%,1.25% 34%,0.85% 33.28%,0% 32.96%,0% 32%,0% 31.04%,0.85% 30.72%,1.25% 30%,0.85% 29.28%,0% 28.96%,0% 28%,0% 27.04%,0.85% 26.72%,1.25% 26%,0.85% 25.28%,0% 24.96%,0% 24%,0% 23.04%,0.85% 22.72%,1.25% 22%,0.85% 21.28%,0% 20.96%,0% 20%,0% 19.04%,0.85% 18.72%,1.25% 18%,0.85% 17.28%,0% 16.96%,0% 16%,0% 15.04%,0.85% 14.72%,1.25% 14%,0.85% 13.28%,0% 12.96%,0% 12%,0% 11.04%,0.85% 10.72%,1.25% 10%,0.85% 9.28%,0% 8.96%,0% 8%,0% 7.04%,0.85% 6.72%,1.25% 6%,0.85% 5.28%,0% 4.96%,0% 4%,0% 3.04%,0.85% 2.72%,1.25% 2%,0.85% 1.28%,0% 0.96%)}
#contact #stamp3d>.front{display:block}
#contact #stamp3d>.back{display:none}
#contact #postage.flip #stamp3d>.front{display:none}
#contact #postage.flip #stamp3d>.back{display:flex}
#contact #stamp3d .front svg{display:block;width:100%;height:100%}
#contact #stamp3d .front:after{mix-blend-mode:normal;opacity:.55}
#contact #postage #seal{z-index:2}
#contact #postage .micro{font-size:11px;letter-spacing:.12em}
#contact #postage:focus-visible{outline:2px solid var(--teal);outline-offset:6px}
@media (hover:hover) and (pointer:fine){
 #contact #postage.landed #stamp3d{transform:skewY(calc(var(--ry,0deg)*.22)) skewX(calc(var(--rx,0deg)*.16));transition:transform .22s}
}
#contact #stamp3d .back .sign{height:auto;max-height:42%;object-fit:contain}
#rpVisitWrap{display:grid;place-items:center}
#rpVisitHint{margin:10px 0 0;font:400 13px/1.5 RP-DM,Arial,sans-serif;color:var(--mut);text-align:center;text-wrap:balance}
#rpVisit[hidden]+#rpVisitHint,#rpVisit:has(#rpNumber[hidden])+#rpVisitHint{display:none}
#rpVisit{display:flex;align-items:center;position:relative;gap:14px;width:fit-content;max-width:100%;border-radius:16px;margin:24px 0 0;padding:0 18px 0 14px;border:1px solid var(--line);background:linear-gradient(118deg,color-mix(in srgb,var(--teal) 8%,transparent),transparent 57%,color-mix(in srgb,var(--gold) 8%,transparent)),var(--pane);box-shadow:0 14px 34px -15px #07162736,inset 0 1px #ffffff2e;color:var(--ink);text-align:left}
#rpVisit[hidden],#rpVisit [hidden]{display:none}
#rpVisit .rpMark{width:49px;color:var(--teal);flex:none;rotate:-7deg}
#rpVisit .rpSeat,#rpVisit .rpStub{display:grid;align-content:center;gap:4px;padding:14px 0}
#rpVisit .rpStub{position:relative;padding-left:19px;margin-left:5px;border-left:1px dashed var(--line);text-align:center}
#rpVisit .rpStub:before,#rpVisit .rpStub:after{content:"";position:absolute;width:11px;height:11px;left:-6px;border-radius:50%;background:var(--paper)}
#rpVisit .rpStub:before{top:-6px;border-bottom:1px solid var(--line)}
#rpVisit .rpStub:after{bottom:-6px;border-top:1px solid var(--line)}
#rpVisit #rpHello,#rpVisit .rpCaption{font:600 10px/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em;color:var(--mut)}
#rpVisit .rpCaption{display:flex;align-items:center;justify-content:center;gap:6px}
#rpVisit .rpCaption i{width:6px;height:6px;border-radius:50%;background:var(--teal)}
#rpVisit strong{font:700 25px/1.12 RP-DM,Arial,sans-serif;letter-spacing:-.04em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#rpVisit #rpNumber{color:var(--teal)}
#rpVisit #rpTotal{font-size:21px;line-height:28px}
#rpVisit .rpDigit{display:inline-block}
#rpVisit.is-stale .rpCaption i{background:var(--mut);animation:none}
@media(max-width:390px){#rpVisit{gap:9px;padding:0 13px 0 10px}#rpVisit .rpMark{width:38px}#rpVisit .rpStub{padding-left:12px;margin-left:2px}#rpVisit #rpHello,#rpVisit .rpCaption{font-size:9px;letter-spacing:.06em}#rpVisit strong{font-size:21px}#rpVisit #rpTotal{font-size:18px;line-height:24px}}
@media(prefers-reduced-motion:no-preference){.shell:not(.paused) #rpVisit:not(.is-stale) .rpCaption i{animation:rpSignal 2.4s ease-in-out infinite}}
@keyframes rpSignal{50%{box-shadow:0 0 0 5px color-mix(in srgb,var(--teal) 12%,transparent)}}
</style><div class="shell"><section id="contact" aria-label="Contact"><div class="container">
<div class="kicker"><b>04 / Contact</b><div class="flex"><label class="switch">◐ <select id="theme" aria-label="Studio lighting"><option>Daylight</option><option>Golden</option><option>Dusk</option><option>Rain</option><option selected>Moonlit</option></select></label><button id="pause" aria-label="Pause motion">Ⅱ</button></div></div>
<div class="lead unseen"><div><h2><span class="split">Let’s build</span><em class="split">what’s next.</em></h2>
<div class="rise"><p>I’m open to internships, research and hackathon teams. Tell me about the problem you’re working on.</p>
<a class="glassBtn" href="#write">Write a note <b>↓︎</b></a></div></div>
<button id="postage" aria-label="Flip the postage stamp" aria-pressed="false"><span id="stamp3d">
<span class="front"><svg viewBox="0 0 240 300" aria-hidden="true">
<defs>
<linearGradient id="evening" x2="0" y2="1"><stop stop-color="#063458"/><stop offset=".35" stop-color="#218891"/><stop offset=".67" stop-color="#ffba71"/><stop offset="1" stop-color="#ed6d37"/></linearGradient>
<clipPath id="printArea"><rect x="15" y="15" width="210" height="234"/></clipPath>
<pattern id="etch" patternUnits="userSpaceOnUse" width="3" height="3"><path d="M0 1H3" stroke="#eee6cc" stroke-opacity=".22" stroke-width=".65"/></pattern>
</defs>
<g clip-path="url(#printArea)">
<rect width="240" height="249" fill="url(#evening)"/>
<circle cx="136" cy="132" r="60" fill="#ffd782" opacity=".25"/>
<circle cx="136" cy="132" r="48" fill="#ffdf97"/>
<path d="M0 148L33 121 46 128 77 117 113 143 138 138 163 145 222 111 240 133V220H0Z" fill="#ba7253"/>
<path d="M0 142L32 135 61 150 84 148 120 163 146 151 161 151 194 135 218 128 240 131V220H0Z" fill="#754555"/>
<path d="M0 155Q39 145 79 170L123 180 240 143V260H0Z" fill="#193d4b"/>
<path d="M0 184Q61 168 118 176L240 169V255H0Z" fill="#328a8f"/>
<path d="M120 175H148Q126 185 154 188T158 200L73 230H0L118 199Q160 192 131 190T120 175" fill="#ffd78e"/>
<path d="M0 172Q47 166 91 186L7 201M240 147Q191 157 164 180L240 184M0 215L83 199 32 229 11 227M240 197L0 249V260H240" fill="#062f3c"/>
<path d="M178 190h35M85 189h25M90 199h18M30 206h19M150 208h36M31 218h26" stroke="#ffcb87" opacity=".7"/>
<g fill="#082639" id="pines"></g>
<rect width="240" height="250" fill="url(#etch)"/>
<path d="M33 79h17m-8 -8v16M178 55h13m-6 -6v12M66 87h8m-4 -4v8" stroke="#fff3c9"/>
<path d="M16 109Q67 57 94 104Q105 131 72 125T102 79" fill="none" stroke="#fff4cf" stroke-width="1.4" stroke-dasharray="3 4"/>
</g>
<rect x="19" y="19" width="202" height="226" stroke="#fff1c9" fill="none" opacity=".64"/>
<g fill="#ffeed4"><text x="28" y="41" font-family="dm" font-weight="700" font-size="14" letter-spacing="3">INDIA</text><text x="211" y="43" text-anchor="end" font-size="21" font-family="play" font-style="italic">₹19</text><text x="28" y="236" font-family="monospace" font-size="8.5" letter-spacing="1.7">GUJARAT · IN</text></g>
<text x="16" y="273" font-size="14" font-weight="700" font-family="dm" fill="#173d44">RUDRA PATEL</text><text x="224" y="273" text-anchor="end" font-size="10" font-family="monospace" fill="#854b28">RP–1908</text>
<g id="landedJet" transform="translate(100 48) rotate(-25 30 30)"><g transform="scale(.6)"><path d="M10 14L96 50 10 86 27 55 21 49 29 44Z" fill="#8a260e" stroke="#fff6e7" stroke-width="7" stroke-linejoin="round"/><path d="M10 14L96 50 28 45Z" fill="#ff8329"/><path d="M28 45L96 50 21 49Z" fill="#ffdc90"/><path d="M10 86L29 55 96 50Z" fill="#e24616"/><path d="M12 84L29 55 92 50 31 58Z" fill="#ffbc5c"/></g></g></svg></span>
<span class="back"><em>Thanks for making it this far.</em><img class="sign" src="/rudra-signature.webp" alt="Rudra Patel’s signature"></span></span>
<svg id="seal" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" stroke="currentColor" stroke-width="2" fill="#0a2b3d88"/><circle cx="50" cy="50" r="42" stroke="currentColor" fill="none" stroke-dasharray="2 2"/><path d="M18 35H82M18 64H82M89 43q14 -8 28 0t28 0M90 50q14 -8 28 0t28 0M89 57q14 -8 28 0t28 0" fill="none" stroke="currentColor" stroke-width="1.5"/><g fill="currentColor" text-anchor="middle"><text x="50" y="29" font-size="10" font-family="monospace">INDIA</text><text x="50" y="57" font-family="play" font-style="italic" font-size="23">RP</text><text id="postdate" x="50" y="77" font-size="8" font-family="monospace"></text></g></svg>
<span class="micro">↻ Flip stamp</span></button></div>
<div class="duo unseen" id="write"><div class="reach"><div class="tiny">01 / Write to me</div><h3><span class="split">Get in <em>touch.</em></span></h3>
<div class="rise"><p>A few lines are enough. Send a note here or email me directly.</p>
<div class="emailRow flex"><a href="mailto:patelrudra254@gmail.com">patelrudra254@gmail.com</a><button id="copy" aria-label="Copy email"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v7a2 2 0 0 0 2 2"/></svg></button><span id="copied" role="status"></span></div>
<div class="social">
<div class="profile"><a class="glassBtn" href="https://github.com/rudrapatel1908" target="_blank" rel="noopener noreferrer"><span>GitHub</span><b>↗︎</b></a><div class="mini">rudrapatel1908<span>Code &amp; repositories</span></div></div>
<div class="profile"><a class="glassBtn" href="https://www.linkedin.com/in/rudra-patel-7000a7324/" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><b>↗︎</b></a><div class="mini">Rudra Patel<span>SRM University AP</span></div></div>
<a class="glassBtn" download="Rudra-Patel-Resume.pdf" href="/Rudra-Patel-Resume.pdf"><span>Résumé</span><b>↓︎</b></a>
</div><div class="local"><div class="flex"><i></i>Open to internships &amp; research</div><div class="metaLine"><span>Gujarat, India</span><time id="localTime"></time></div></div></div></div>
<div id="postcard" class="rise"><form method="post" action="/api/contact" id="letter" aria-label="Send Rudra a message" autocomplete="off">
<div class="metaLine"><h4>Write a note</h4><span class="micro">To / Rudra Patel</span></div>
<input type="text" id="website" name="website" hidden tabindex="-1" autocomplete="off"><div class="fields"><label>Your name<input required maxlength="60" placeholder="Full name" id="sender" enterkeyhint="next" autocomplete="name"></label><label>Your email<input required type="email" autocomplete="email" maxlength="120" placeholder="you@example.com"></label></div>
<fieldset><legend>What’s it about?</legend><div id="chips"></div></fieldset>
<label for="message" id="words">Message <span id="length">0 / 500</span></label>
<textarea id="message" rows="3" required maxlength="500"></textarea><div id="meter"><svg viewBox="0 0 60 60"><g transform="scale(.6)"><path d="M10 14L96 50 10 86 27 55 21 49 29 44Z" fill="#8a260e" stroke="#fff6e7" stroke-width="7" stroke-linejoin="round"/><path d="M10 14L96 50 28 45Z" fill="#ff8329"/><path d="M28 45L96 50 21 49Z" fill="#ffdc90"/><path d="M10 86L29 55 96 50Z" fill="#e24616"/><path d="M12 84L29 55 92 50 31 58Z" fill="#ffbc5c"/></g></svg></div>
<button class="glassBtn" id="send" type="submit">Send message <b>↗︎</b></button>
<p class="disclaimer" id="feedback" role="status"></p>
</form>
<div id="delivery" hidden><div id="envelope"><div id="flap"></div><span id="wax">RP</span></div><svg id="sentJet" style="width:85px;position:absolute" viewBox="0 0 60 60"><g transform="scale(.6)"><path d="M10 14L96 50 10 86 27 55 21 49 29 44Z" fill="#8a260e" stroke="#fff6e7" stroke-width="7" stroke-linejoin="round"/><path d="M10 14L96 50 28 45Z" fill="#ff8329"/><path d="M28 45L96 50 21 49Z" fill="#ffdc90"/><path d="M10 86L29 55 96 50Z" fill="#e24616"/><path d="M12 84L29 55 92 50 31 58Z" fill="#ffbc5c"/></g></svg><div id="result" tabindex="-1" hidden><h4>Thanks for <em>reaching out.</em></h4><p>Your message was sent.</p><button class="glassBtn" id="again">Write another note ↺</button></div></div></div></div>
<div class="questions unseen"><div><div class="tiny">02 / FAQ</div><h3><span class="split">Quick <em>answers.</em></span></h3></div>
<div class="rise" id="answers"></div></div>
<footer class="unseen"><canvas id="net" aria-hidden="true"></canvas><div class="tiny">Always curious. Still building.</div>
<h3><span class="split">Rudra <em>Patel.</em></span></h3><img class="sign" alt="Rudra Patel’s signature"><button id="egg">One last thing ✦</button>
<div id="rpVisitWrap"><div id="rpVisit" hidden role="group" aria-label="Portfolio visitor count" title="One number per browser profile. The total updates every minute while visible.">
<svg class="rpMark" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="none" stroke="currentColor"/><circle cx="30" cy="30" r="23" fill="none" stroke="currentColor" stroke-dasharray="1 3"/><g transform="rotate(-30 30 30)"><path d="M13 17L49 30L13 43L18 30Z" fill="var(--gold)"/><path d="M18 30H49L13 43Z" fill="currentColor"/><path d="M18 30L13 17L49 30L13 43Z M18 30H48" fill="none" stroke="var(--paper)" stroke-width="1.4"/></g></svg>
<div class="rpSeat"><span id="rpHello">Portfolio</span><strong id="rpNumber" hidden></strong></div>
<div class="rpStub" hidden><span class="rpCaption"><i></i>Total issued</span><strong id="rpTotal"></strong></div>
</div><small id="rpVisitHint">Your number stays with this browser.</small></div>
<div class="barEnd"><span>© <span id="year"></span> Rudra Patel · Designed &amp; built by me</span><button id="backTop">Back to top ↑</button></div></footer>
</div></section>
<svg id="trail" aria-hidden="true"><path/></svg><svg id="courier" aria-hidden="true" viewBox="0 0 60 60"><g transform="scale(.6)"><path d="M10 14L96 50 10 86 27 55 21 49 29 44Z" fill="#8a260e" stroke="#fff6e7" stroke-width="7" stroke-linejoin="round"/><path d="M10 14L96 50 28 45Z" fill="#ff8329"/><path d="M28 45L96 50 21 49Z" fill="#ffdc90"/><path d="M10 86L29 55 96 50Z" fill="#e24616"/><path d="M12 84L29 55 92 50 31 58Z" fill="#ffbc5c"/></g></svg>
</div>`;
export function mountContact(host, change) {
  const root = host.shadowRoot || host.attachShadow({ mode: "open" });
  root.innerHTML = template;
  const $ = (sel) => root.querySelector(sel),
    clamp = (x, l, r) => Math.min(r, Math.max(l, x)),
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController(),
    signal = controller.signal;
  let plane, tip, cta, oldClick, oldLabel;
  function connect() {
    const stage = document.querySelector(
      "#experience [data-weather]",
    )?.shadowRoot;
    if (!stage) return;
    plane = stage.querySelector("#plane");
    tip = stage.querySelector("#tip");
    const next = stage.querySelector(".onward .primary");
    if (next && next !== cta) {
      cta = next;
      oldClick = cta.onclick;
      oldLabel = cta.innerHTML;
      cta.innerHTML = "Next · Contact <span>↓</span>";
      cta.onclick = () =>
        host.scrollIntoView({ behavior: skip() ? "instant" : "smooth" });
    }
  }
  const id = (x) => root.getElementById(x),
    all = (x) => [...root.querySelectorAll(x)],
    html = $(" .shell"),
    stamp = id("postage"),
    contact = id("contact"),
    jet = id("courier"),
    wing = id("landedJet"),
    trail = $("#trail path");
  const colorsets = [
    [
      "#fff8ef",
      "#362622",
      "#594741",
      "#096965",
      "#94451f",
      "#9aded3",
      "#ffcc9c",
      "#fffaf3",
    ],
    [
      "#fff0d7",
      "#452713",
      "#65432b",
      "#8b401b",
      "#923807",
      "#ffb554",
      "#fa8d5c",
      "#fff4df",
    ],
    [
      "#f7ebf3",
      "#392647",
      "#564265",
      "#674394",
      "#964420",
      "#b7a1fb",
      "#ffab73",
      "#fff6fb",
    ],
    [
      "#edf3f3",
      "#172f3b",
      "#344e59",
      "#195374",
      "#774218",
      "#8db7cc",
      "#84c5c8",
      "#f3f9fa",
    ],
    [
      "#0b182b",
      "#f9f3e6",
      "#bdcedc",
      "#99e6d9",
      "#ffbf89",
      "#256883",
      "#433887",
      "#102239",
    ],
  ];
  function theme() {
    let n = id("theme").selectedIndex;
    colorsets[n].forEach((v, j) =>
      html.style.setProperty(
        "--" +
          ["paper", "ink", "mut", "teal", "gold", "haze", "dawn", "pane"][j],
        v,
      ),
    );
    html.toggleAttribute("data-night", n === 4);
  }
  const skip = () => reduced.matches || host.dataset.paused === "true";
  function syncStudio() {
    id("theme").selectedIndex = Number(host.dataset.preset) || 0;
    theme();
    const paused = host.dataset.paused === "true";
    html.classList.toggle("paused", paused);
    id("pause").textContent = paused ? "▷" : "Ⅱ";
    id("pause").setAttribute(
      "aria-label",
      paused ? "Resume motion" : "Pause motion",
    );
    if (paused)
      for (const a of root.getAnimations?.() || [])
        if (!a.animationName && a.effect?.getTiming().iterations === 1)
          a.finish();
    queue();
    network();
  }
  id("theme").onchange = () => change({ preset: id("theme").selectedIndex });
  id("pause").onclick = () =>
    change({ paused: host.dataset.paused !== "true" });
  const prefs = new MutationObserver(syncStudio);
  prefs.observe(host, {
    attributes: true,
    attributeFilter: ["data-paused", "data-preset"],
  });
  const slideTo = (y) =>
    window.scrollTo({ top: y, behavior: skip() ? "instant" : "smooth" });

  id("backTop").onclick = () => slideTo(0);
  $(".lead a").onclick = (e) => {
    e.preventDefault();
    const phone = matchMedia("(max-width:820px)").matches;
    const start = id("write").getBoundingClientRect().top + scrollY;
    slideTo(start + (phone ? id("postcard").offsetTop - 16 : 0));
  };
  const pine = id("pines");
  for (let j = 0; j < 42; j++) {
    let x = j * 6,
      h = 10 + Math.sin(j * 43) ** 2 * 18 + Math.max(0, j - 21) * 2.1,
      y = 243 - (x - 110) * 0.18;
    pine.insertAdjacentHTML(
      "beforeend",
      `<path d="M${x - 6} ${y + 8}l6 -${h} 6 ${h}Z"/>`,
    );
  }
  // Use the real fold and printed SVG coordinates at the two ends of the flight.
  const smooth = (x) => x * x * (3 - 2 * x),
    sat = (x) => clamp(x, 0, 1);
  let progress = 0,
    pending = 0,
    lastTick = 0,
    paintWords = () => false;
  function draw(now) {
    pending = 0;
    const dt = clamp(now - lastTick, 8, 42);
    lastTick = now;
    const H = innerHeight,
      W = innerWidth,
      // RP Journey touch v1 — allow fractional sticky-section rounding.
      offset = Math.min(H, plane?.closest("main")?.offsetHeight || H) - host.getBoundingClientRect().top - 1,
      still = skip();
    if (!plane?.isConnected || !cta?.isConnected) connect();
    const active = plane && offset > 0 && offset < 2.5 * H;
    const matrix = active ? wing.getScreenCTM() : null;
    const dest = matrix ? new DOMPoint(30, 30).matrixTransform(matrix) : null;
    const goal = stamp.classList.contains("flip") || offset >= H * .95 ? 1 : dest
      ? sat(
          offset /
            Math.max(H * 0.82, Math.min(H * 0.95, offset + dest.y - H * 0.46)),
        )
      : offset > 0
        ? 1
        : 0;
    progress =
      still || !active || stamp.classList.contains("flip") || offset >= H * .95
        ? goal
        : progress + (goal - progress) * (1 - Math.exp(-dt / 58));
    if (Math.abs(progress - goal) < 0.001) progress = goal;
    const t = progress,
      fly = t > 0 && t < 1 && !still && dest;
    const more = paintWords(dt, still);
    if (more || goal !== t) queue();
    if (plane) plane.style.visibility = offset > 0 ? "hidden" : "";
    if (offset > 0) tip?.classList.remove("on");
    jet.style.display = fly ? "block" : "none";
    wing.style.opacity = fly ? "0" : "1";
    stamp.classList.toggle("landed", t === 1 || still);
    if (!fly) {
      trail.setAttribute("d", "");
      return;
    }
    const X = parseFloat(plane.style.left),
      Y = parseFloat(plane.style.top);
    const angle = parseFloat(plane.style.getPropertyValue("--heading")) || 0;
    const end = Math.atan2(matrix.b, matrix.a),
      size = plane.offsetWidth;
    const tx = dest.x,
      ty = dest.y;
    const narrow = W <= 820;
    const rate = offset / Math.max(0.001, t);
    const line = (u) => {
      const v = 1 - u;
      return [
        v ** 3 * X +
          3 * v * v * u * W * (narrow ? 0.87 : 0.78) +
          3 * v * u * u * (tx - W * 0.19) +
          u ** 3 * tx,
        v ** 3 * Y +
          3 * v * v * u * H * 0.12 +
          3 * v * u * u * (ty + H * 0.12) +
          u ** 3 * ty,
      ];
    };
    const [x, y] = line(t),
      [xx, yy] = line(t + 0.001);
    const mix = (a, b, p) =>
      a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * p;
    const heading = mix(
      mix(
        angle,
        Math.atan2(yy - y - rate * 0.001 * t * t * (3 - 2 * t), xx - x),
        smooth(sat(t * 5)),
      ),
      end,
      smooth(sat((t - 0.72) / 0.28)),
    );
    const scale =
      (size * (1 - t) + t * 60 * Math.hypot(matrix.a, matrix.b)) / 72;
    jet.style.transform =
      "translate3d(" +
      x +
      "px," +
      y +
      "px,0) translate(-50%,-50%) rotate(" +
      heading +
      "rad) scale(" +
      scale +
      ")";
    const tail = Math.min(0.26, t, 1 - t);
    let route = "";
    for (let n = 0; n <= 22; n++)
      route += (n ? "L" : "M") + line(t - (tail * n) / 22).join(" ");
    trail.setAttribute("d", route);
    trail.style.opacity = Math.min(0.78, tail * 7);
  }
  function queue() {
    if (!signal.aborted && !pending) pending = requestAnimationFrame(draw);
  }

  // RP scroll performance v1. Prepare the handoff before Contact reaches the screen.
  let nearContact = false;
  const contactRange = new IntersectionObserver(entries => {
    nearContact = entries[entries.length - 1].isIntersecting;
    queue(); // Also reset the courier after a fast jump back to the top.
  }, {rootMargin:"640px 0px"});
  contactRange.observe(host);
  signal.addEventListener("abort", () => contactRange.disconnect(), {once:true});
  addEventListener("scroll", () => {
    if (nearContact) queue();
  }, { signal, passive:true });
  addEventListener("resize", queue, { signal });
  reduced.addEventListener("change", queue, { signal });
  queue();
  stamp.onpointermove = (e) => {
    if (skip() || e.pointerType === "touch") return;
    const r = stamp.getBoundingClientRect();
    stamp.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - r.top) / r.height) * 24 + "deg",
    );
    stamp.style.setProperty(
      "--ry",
      ((e.clientX - r.left) / r.width - 0.5) * 25 + "deg",
    );
  };
  stamp.onpointerleave = () => {
    stamp.style.removeProperty("--rx");
    stamp.style.removeProperty("--ry");
  };
  stamp.onclick = () => {
    if (!stamp.classList.contains("landed")) { progress = 1; stamp.classList.add("landed"); }
    const card = id("stamp3d");
    if (card.dataset.turning) return;
    const switchSide = () => {
      const b = stamp.classList.toggle("flip");
      stamp.setAttribute("aria-pressed", String(b));
      queue();
      stamp.querySelector(".micro").textContent = b ? "↻ Front of stamp" : "↻ Flip stamp";
    };
    if (skip() || !card.animate) { switchSide(); return; }
    card.dataset.turning = "true";
    const edge = "scaleX(.035) skewY(-6deg)";
    const close = card.animate([{ transform:"scaleX(1)" }, { transform:edge }],
      { duration:195, easing:"ease-in" });
    close.finished.then(() => {
      if (signal.aborted) return;
      switchSide();
      if (!skip()) return card.animate([{ transform:"scaleX(.035) skewY(6deg)" },
        { transform:"scaleX(1)" }], { duration:285, easing:"cubic-bezier(.18,.84,.29,1)" }).finished;
    }).catch(() => {}).finally(() => { delete card.dataset.turning; });
  };
  const sig = $("footer .sign");
  sig.src = $(".back .sign").src;
  // Scatter whole words while retaining their normal layout and reading order.
  const groups = [];
  for (const row of all(
    ".lead h2,.lead p,.reach h3,.reach p,.metaLine h4,.questions h3,footer h3",
  )) {
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT),
      nodes = [],
      words = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const frag = document.createDocumentFragment();
      for (const part of node.data.split(/(\s+)/)) {
        if (!part.trim()) {
          frag.append(part);
          continue;
        }
        const w = document.createElement("span");
        w.className = "piece";
        w.textContent = part;
        frag.append(w);
        words.push(w);
      }
      node.replaceWith(frag);
    }
    groups.push({
      row,
      words,
      hero: row.matches(".lead h2"),
      body: row.tagName === "P",
      v: -1,
    });
  }
  const sigGroup = groups.at(-1);
  const rows = all(".lead a,.emailRow,.social,.local,#postcard").map((el) => ({
    el,
    v: -1,
  }));
  const watchRows = new MutationObserver(() => {
    watchRows.disconnect();
    for (const el of all("#answers details")) rows.push({ el, v: -1 });
    queue();
  });
  watchRows.observe(id("answers"), { childList: true });
  contact.addEventListener("focusin", queue);
  paintWords = (dt, still) => {
    const h = innerHeight,
      width = Math.min(1220, innerWidth),
      small = width < 820;
    let busy = false;
    const tops = groups.map((g) => g.row.getBoundingClientRect().top);
    const vertical = rows.map(
      ({ el }) =>
        el.getBoundingClientRect().top - (Number(el.dataset.lift) || 0),
    );
    rows.forEach((item, i) => {
      const el = item.el,
        goal =
          still || el.contains(root.activeElement)
            ? 1
            : sat((h - vertical[i]) / (h * 0.19));
      if (item.v === goal) return;
      const v =
        still || item.v < 0 || vertical[i] < 0
          ? goal
          : item.v + (goal - item.v) * (1 - Math.exp(-dt / 75));
      item.v = Math.abs(v - goal) < 0.002 ? goal : v;
      if (item.v !== goal) busy = true;
      const k = 1 - smooth(item.v),
        lift = k * (el.id === "postcard" ? 34 : 17);
      el.dataset.lift = lift;
      el.style.transform = k ? "translate3d(0," + lift + "px,0)" : "none";
      el.style.opacity = 1 - k * 0.94;
    });
    groups.forEach((g, j) => {
      const top = tops[j],
        span = g.hero ? 0.58 : g.body ? 0.28 : 0.32;
      const goal = still ? 1 : sat((0.99 - top / h) / span);
      if (g.v === goal) return;
      const next =
        still || g.v < 0 || top > h + 20 || top < 0
          ? goal
          : g.v + (goal - g.v) * (1 - Math.exp(-dt / 88));
      g.v = Math.abs(next - goal) < 0.002 ? goal : next;
      if (g.v !== goal) busy = true;
      g.words.forEach((w, i) => {
        const delay = (((i * 7) % 13) / 13) * (g.body ? 0.38 : 0.28);
        const t = sat((g.v - delay) / (1 - delay)),
          d = (1 - t) ** 2;
        const dx = g.hero
          ? [-0.34, 0.05, -0.22, 0.36][i % 4]
          : Math.sin(i * 2.4 + 1);
        const dy = g.hero
          ? [-0.5, -0.82, 0.38, 0.64][i % 4]
          : Math.cos(i * 3.7 + 0.4);
        const depth = g.hero ? 0.32 : Math.sin(i * 1.75 + 0.4) * 0.58;
        w.style.opacity = smooth(sat(t * 1.65));
        w.style.transform =
          t === 1
            ? "none"
            : "translate3d(" +
              dx * width * (g.hero ? 0.31 : 0.105) * d +
              "px," +
              dy * Math.min(h * 0.21, small ? 85 : g.hero ? 170 : 96) * d +
              "px,0) rotate(" +
              dx * 13 * d +
              "deg) scale(" +
              (1 + d * depth) +
              ")";
      });
      if (g === sigGroup)
        sig.style.clipPath =
          "inset(0 " + 100 * (1 - smooth(sat((g.v - 0.45) / 0.55))) + "% 0 0)";
    });
    return busy;
  };
  all(".unseen").forEach((el) => el.classList.remove("unseen"));
  document.fonts.ready.then(queue);
  const resize = new ResizeObserver(queue);
  resize.observe(contact);
  resize.observe(document.body);
  const updateTime = () => {
    const now = new Date(),
      z = { timeZone: "Asia/Kolkata" };
    id("localTime").textContent =
      now.toLocaleTimeString("en-US", {
        ...z,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }) + " IST";
    id("year").textContent = now.toLocaleDateString("en-IN", {
      ...z,
      year: "numeric",
    });
    id("postdate").textContent = now
      .toLocaleDateString("en-GB", { ...z, day: "2-digit", month: "short" })
      .toUpperCase();
  };
  updateTime();
  let clock;
  let clockVisible = false;
  function scheduleLocalTime() {
    clearInterval(clock);
    if (clockVisible && !document.hidden && !signal.aborted) {
      updateTime();
      clock = setInterval(updateTime, 1000);
    }
  }
  const timeRange = new IntersectionObserver(entries => {
    clockVisible = entries[entries.length - 1].isIntersecting;
    scheduleLocalTime();
  }, {rootMargin:"250px 0px"});
  timeRange.observe(id("localTime"));
  document.addEventListener("visibilitychange", scheduleLocalTime, {signal});
  signal.addEventListener("abort", () => timeRange.disconnect(), {once:true});
  let copyTimer;
  id("copy").onclick = async () => {
    let email = $(".emailRow a"),
      button = id("copy"),
      status = id("copied");
    clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText(email.textContent);
      button.firstElementChild.style.display = "none";
      button.dataset.ok = "1";
      status.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(email);
      status.textContent = "Selected · press Ctrl/Cmd + C";
    }
    copyTimer = setTimeout(() => {
      status.textContent = "";
      button.firstElementChild.style.display = "";
      delete button.dataset.ok;
    }, 2500);
  };
  for (const btn of all(".glassBtn")) {
    btn.onpointermove = (e) => {
      if (skip()) return;
      let rect = btn.getBoundingClientRect(),
        x = e.clientX - rect.left,
        y = e.clientY - rect.top;
      btn.style.setProperty("--x", x + "px");
      btn.style.setProperty("--y", y + "px");
      if (btn.closest(".social"))
        btn.style.translate =
          (x - rect.width / 2) * 0.09 +
          "px " +
          (y - rect.height / 2) * 0.15 +
          "px";
    };
    const label = btn.querySelector("span"),
      original = label?.textContent;
    let timer;
    btn.onpointerenter = () => {
      if (!original || skip()) return;
      label.style.width = label.offsetWidth + "px";
      let j = 0;
      timer = setInterval(() => {
        label.textContent =
          original.slice(0, j) +
          original
            .slice(j)
            .replace(/./g, () => "x%07A9"[(Math.random() * 6) | 0]);
        if (j++ >= original.length) clearInterval(timer);
      }, 70);
    };
    btn.onpointerleave = () => {
      btn.style.translate = "";
      clearInterval(timer);
      if (label) label.textContent = original;
    };
  }
  const prompts = [
    ["Collaboration", "What are you building, and where could I help?"],
    ["Internship", "Share the role, team and timeline. A job link helps too."],
    [
      "Research",
      "What question are you exploring, and how could I contribute?",
    ],
    ["Hackathon", "Send the event link, dates and what your team needs."],
    ["Just saying hi", "What brought you here? I’d love to hear from you."],
  ];
  const msg = id("message"),
    form = id("letter"),
    envelope = id("envelope"),
    out = id("sentJet"),
    delivery = id("delivery"),
    result = id("result");
  prompts.forEach(([name, hint], n) => {
    let b = document.createElement("button");
    b.type = "button";
    b.textContent = name;
    b.onclick = () => {
      for (const x of id("chips").children)
        x.setAttribute("aria-pressed", x === b);
      msg.placeholder = hint;
    };
    id("chips").append(b);
    if (!n) b.click();
  });
  // Nudge a covered field into view only on focus or a visual viewport resize.
  const viewport = window.visualViewport;
  let fieldFrame = 0;
  function revealField() {
    cancelAnimationFrame(fieldFrame);
    fieldFrame = requestAnimationFrame(() => {
      if (signal.aborted || !matchMedia("(max-width:920px)").matches) return;
      const field = root.activeElement;
      if (!field || !form.contains(field) || !field.matches("input,textarea") || (viewport && viewport.scale > 1.05)) return;
      const box = field.getBoundingClientRect();
      const top = (viewport?.offsetTop || 0) + 16;
      const bottom = top + (viewport?.height || innerHeight) - 32;
      if (box.height > bottom - top) return;
      const dy = box.bottom > bottom ? box.bottom - bottom : Math.min(0, box.top - top);
      if (Math.abs(dy) > 1) window.scrollBy({top:dy,behavior:"instant"});
    });
  }
  form.addEventListener("focusin", revealField, { signal });
  viewport?.addEventListener("resize", revealField, { signal });
  signal.addEventListener("abort", () => cancelAnimationFrame(fieldFrame), { once:true });
  msg.oninput = () => {
    msg.setCustomValidity("");
    id("length").textContent = msg.value.length + " / 500";
    id("meter").style.width = msg.value.length / 5 + "%";
  };
  id("sender").oninput = (e) => e.target.setCustomValidity("");

  let lastPayload = "",
    retryId = "",
    busy = false;
  const send = id("send"),
    feedback = id("feedback");
  const topics = [
    "Project collaboration",
    "Internship or role",
    "Research",
    "Hackathon",
    "Just saying hello",
  ];
  const animate = async (el, frames, ms) => {
    if (skip()) {
      Object.assign(el.style, frames.at(-1));
      return;
    }
    let effect = el.animate(frames, {
      duration: ms,
      easing: "cubic-bezier(.3,.75,.22,1)",
      fill: "forwards",
    });
    await effect.finished.catch(() => {});
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (form.inert || busy) return;
    for (const el of [id("sender"), msg])
      if (!el.value.trim()) {
        el.setCustomValidity("Please enter more than spaces.");
        el.reportValidity();
        return;
      }

    const payload = JSON.stringify({
      sender: id("sender").value.trim(),
      reply: form.querySelector("[type=email]").value.trim(),
      topic:
        topics[
          [...id("chips").children].findIndex(
            (x) => x.getAttribute("aria-pressed") === "true",
          )
        ],
      message: msg.value.trim(),
      website: id("website").value,
    });
    busy = true;
    send.disabled = true;
    feedback.textContent = "Sending…";
    const controls = [...form.querySelectorAll("input,textarea,#chips button")];
    controls.forEach((x) => (x.disabled = true));
    const abort = new AbortController(),
      stop = () => abort.abort(),
      timeout = setTimeout(stop, 18000);
    signal.addEventListener("abort", stop, { once: true });
    try {
      if (lastPayload !== payload || !retryId) {
        retryId = crypto.randomUUID();
        lastPayload = payload;
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...JSON.parse(payload), id: retryId }),
        signal: abort.signal,
      });
      if (!response.ok || !(await response.json()).ok) {
        feedback.textContent =
          response.status === 429
            ? "Please wait a minute before retrying."
            : response.status === 400
              ? "Check your name, email and message."
              : "Could not confirm delivery. Retry or email me directly.";
        return;
      }
      lastPayload = retryId = "";
      feedback.textContent = "";
    } catch {
      feedback.textContent =
        "Could not confirm delivery. Your draft is still here. Please retry.";
      return;
    } finally {
      clearTimeout(timeout);
      signal.removeEventListener("abort", stop);
      busy = false;
      send.disabled = false;
      controls.forEach((x) => (x.disabled = false));
    }
    if (signal.aborted) return;
    form.inert = true;
    delivery.hidden = false;
    delivery.scrollIntoView({
      behavior: skip() ? "instant" : "smooth",
      block: "center",
    });
    result.hidden = true;
    envelope.hidden = false;
    out.style.opacity = 0;
    id("wax").style.opacity = 0;
    id("flap").style.transform = "rotateX(174deg)";
    await Promise.all([
      animate(
        form,
        [
          { opacity: 1, transform: "none" },
          {
            opacity: 0,
            transform: "perspective(900px) rotateX(58deg) scale(.4)",
          },
        ],
        530,
      ),
      animate(
        envelope,
        [
          { opacity: 0, transform: "scale(.5)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        550,
      ),
    ]);
    await animate(
      id("flap"),
      [{ transform: "rotateX(174deg)" }, { transform: "rotateX(0)" }],
      410,
    );
    await animate(
      id("wax"),
      [
        { opacity: 0, transform: "scale(2.2)" },
        { opacity: 1, transform: "scale(.9)" },
        { transform: "scale(1)", opacity: 1 },
      ],
      370,
    );
    await Promise.all([
      animate(
        envelope,
        [
          { opacity: 1 },
          { opacity: 0, transform: "scale(.15) rotate(-20deg)" },
        ],
        340,
      ),
      animate(
        out,
        [
          { opacity: 0, transform: "scale(.3)" },
          { opacity: 1, transform: "scale(1.1) rotate(-24deg)" },
        ],
        390,
      ),
    ]);
    await animate(
      out,
      [
        { opacity: 1, transform: "rotate(-24deg)" },
        { opacity: 1, transform: "translate(75px,-90px) rotate(-52deg)" },
        { opacity: 0, transform: "translate(240px,-430px) rotate(-28deg)" },
      ],
      770,
    );
    envelope.hidden = true;
    result.hidden = false;
    result.focus({ preventScroll: true });
    await animate(result, [{ opacity: 0 }, { opacity: 1 }], 260);
  };
  id("again").onclick = () => {
    for (const el of [form, envelope, out, id("wax"), id("flap"), result]) {
      el.getAnimations().forEach((x) => x.cancel());
      el.removeAttribute("style");
    }
    out.style.cssText = "width:85px;position:absolute";
    delivery.hidden = true;
    form.inert = false;
    form.reset();
    msg.oninput();
    id("chips").firstElementChild.click();
    id("sender").focus();
  };
  const questions = [
    [
      "What roles are you interested in?",
      "Software engineering internships and research in applied AI or cybersecurity. I’m especially interested in search, Python backends and network security.",
    ],
    [
      "Can we team up for a hackathon?",
      "Yes. Send me the event, dates and challenge. I can build the backend, connect an AI model and test how the prototype handles unexpected inputs.",
    ],
    [
      "Can we discuss one of your projects?",
      "Absolutely. Ask how Shravan decides when to say “I don’t know,” or how TRACE checks where an image appeared online.",
    ],
    [
      "Where can I see your code?",
      "My public repositories are on GitHub. The Project Sketchbook also links to individual repositories where available.",
    ],
  ];
  questions.forEach(([q, a], i) => {
    let d = document.createElement("details");
    d.innerHTML =
      '<summary data-num="0' +
      (i + 1) +
      '"><span>' +
      q +
      "</span></summary><p>" +
      a +
      "</p>";
    d.querySelector("summary").onclick = (e) => {
      e.preventDefault();
      const change = (el, open) => {
        const p = el.lastChild,
          from = el.open ? p.getBoundingClientRect().height : 0;
        p.getAnimations().forEach((x) => x.cancel());
        el.open = true;
        el.dataset.closing = String(!open);
        if (skip()) {
          el.open = open;
          return;
        }
        const to = open ? p.scrollHeight : 0;
        const a = p.animate(
          [
            { height: from + "px", opacity: open ? 0 : 1 },
            { height: to + "px", opacity: open ? 1 : 0 },
          ],
          { duration: 320, easing: "cubic-bezier(.22,.7,.28,1)" },
        );
        a.onfinish = () => {
          el.open = open;
          queue();
        };
      };
      for (const other of all("#answers details[open]"))
        if (other !== d && other.dataset.closing !== "true")
          change(other, false);
      change(d, !d.open || d.dataset.closing === "true");
    };
    id("answers").append(d);
  });
  id("egg").onclick = (e) => {
    e.currentTarget.textContent = e.currentTarget.textContent.startsWith("One")
      ? "You made it to the end. Even my debugger doesn’t always get this far."
      : "One last thing ✦";
  };
  // RP visitor ticket v2. Keep the assigned number locally. A retry key expires on the server.
  function mountVisitor() {
    const slot = id("rpVisit"), label = id("rpNumber"), total = id("rpTotal");
    const key = "rp:visitor:v1";
    let shown = false, visible = false, busy = false, timer, last = 0;
    const valid = n => Number.isSafeInteger(n) && n > 0;
    const read = () => {
      try { return localStorage.getItem(key) || ""; } catch { return ""; }
    };
    const save = value => {
      try { localStorage.setItem(key, value); return read() === value; } catch { return false; }
    };
    const request = async action => {
      const response = await fetch("/api/visitor", {
        method: "POST", headers: { "Content-Type": "application/json", "X-Portfolio-Visit": action },
        body: "{}", cache: "no-store", signal,
      });
      if (!response.ok) return null;
      const { value } = await response.json();
      return valid(value) ? value : null;
    };
    function display(number) {
      if (signal.aborted || !valid(number)) return;
      const numberText = "#" + String(number).padStart(4, "0");
      label.textContent = numberText;
      label.setAttribute("aria-label", numberText);
      label.hidden = false;
      id("rpHello").textContent = "You’re visitor";
      slot.hidden = false;
    }
    async function issue() {
      if (signal.aborted) return;
      let entry = read();
      if (valid(Number(entry))) { display(Number(entry)); return; }
      if (!/^pending:[0-9a-f]{32}$/.test(entry)) {
        entry = "pending:" + Array.from(crypto.getRandomValues(new Uint8Array(16)),
          byte => byte.toString(16).padStart(2, "0")).join("");
        if (!save(entry)) return;
      }
      const n = await request(entry.slice(8));
      if (n && !signal.aborted) {
        save(String(n));
        display(n);
        showTotal(n);
      }
    }
    function showTotal(n) {
      if (!valid(n) || signal.aborted || n < last) return;
      last = n;
      const text = n.toLocaleString("en-US");
      const updated = total.textContent !== text;
      total.textContent = text;
      if (updated && visible && !skip()) total.animate?.([{opacity:.35,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:340});
      total.parentElement.hidden = false;
      slot.classList.remove("is-stale");
      total.hidden = false;
      slot.hidden = false;
    }
    async function refresh() {
      clearTimeout(timer);
      if (!visible || document.hidden || signal.aborted || busy) return;
      busy = true;
      slot.classList.add("is-stale");
      try { showTotal(await request("total")); }
      catch { /* Preserve the last confirmed count when offline. */ }
      finally {
        busy = false;
        if (visible && !document.hidden && !signal.aborted) timer = setTimeout(refresh, 60000);
      }
    }
    function start() {
      if (shown || document.hidden || signal.aborted) return;
      shown = true;
      const work = navigator.locks?.request
        ? navigator.locks.request(key, issue) : issue();
      work.catch(() => {}).finally(() => {
        if (!signal.aborted) watch.observe(slot.closest("footer"));
      });
    }
    const entrance = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting) || slot.hidden) return;
      entrance.disconnect();
      if (skip() || !label.animate || label.hidden) return;
      const pieces = Array.from(label.textContent, digit => {
        const part = document.createElement("span");
        part.className = "rpDigit";
        part.setAttribute("aria-hidden","true");
        part.textContent = digit;
        return part;
      });
      label.replaceChildren(...pieces);
      pieces.forEach((el,i)=>el.animate([{opacity:.12,transform:"translateY(.4em)"},{opacity:1,transform:"none"}],
        {duration:420,delay:i*48,easing:"cubic-bezier(.16,.8,.2,1)",fill:"backwards"}));
    });
    entrance.observe(slot);
    const watch = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      refresh();
    });
    document.addEventListener("visibilitychange", () => { start(); refresh(); }, {signal});
    signal.addEventListener("abort", () => { watch.disconnect(); entrance.disconnect(); clearTimeout(timer); }, { once: true });
    start();
  }
  mountVisitor();
  const net = id("net"),
    c = net.getContext("2d");
  let netFrame = 0,
    inView = false,
    previous = 0;
  // Reuse the same 29 coordinate pairs and reject distant links before sqrt.
  const points = Array.from({length:29}, () => [0,0]);
  function network(now = 0) {
    cancelAnimationFrame(netFrame);
    if (signal.aborted || !inView || document.hidden) return;
    if (!skip()) netFrame = requestAnimationFrame(network);
    if (now && now - previous < 45) return;
    previous = now;
    const w = net.clientWidth,
      h = net.clientHeight;
    if (net.width !== w || net.height !== h) {
      net.width = w;
      net.height = h;
    }
    c.clearRect(0, 0, w, h);
    if (!w || !h) return;
    const radius = w * 0.19, radius2 = radius * radius;
    for (let i=0; i<points.length; i++) {
      points[i][0] = (((i * 137.61) % 100) / 100) * w + Math.sin(i + now * 0.0004) * 21;
      points[i][1] = h * (0.17 + (0.68 * ((i * 67) % 100)) / 100) + Math.cos(i + now * 0.0004) * 19;
    }
    c.fillStyle = c.strokeStyle = colorsets[id("theme").selectedIndex][3];
    for (let j=0; j<points.length; j++) {
      const [x,y] = points[j];
      for (let k = j + 1; k < points.length; k++) {
        const [u, v] = points[k];
        const dx=u-x, dy=v-y, d2=dx*dx+dy*dy;
        if (d2 > radius2) continue;
        c.globalAlpha = 0.19 * (1 - Math.sqrt(d2) / radius);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(u, v);
        c.stroke();
      }
      c.globalAlpha = 0.38;
      c.beginPath();
      c.arc(x, y, 2.5, 0, Math.PI * 2);
      c.fill();
    }
  }
  const observer = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    network();
  });
  observer.observe(net);
  document.addEventListener("visibilitychange", () => network(), { signal });
  connect();
  syncStudio();
  return () => {
    controller.abort();
    prefs.disconnect();
    resize.disconnect();
    observer.disconnect();
    watchRows.disconnect();
    clearInterval(clock);
    clearTimeout(copyTimer);
    cancelAnimationFrame(pending);
    cancelAnimationFrame(netFrame);
    if (plane) plane.style.visibility = "";
    if (cta) {
      cta.onclick = oldClick;
      cta.innerHTML = oldLabel;
    }
    root.replaceChildren();
  };
}
