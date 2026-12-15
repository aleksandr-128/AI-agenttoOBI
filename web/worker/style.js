export const style = `
@font-face{font-family:Golos;src:url("/golos-v1.woff2") format("woff2");font-style:normal;font-weight:400 900;font-display:swap}
:root{
 color-scheme:light;
 --paper:#f6f4ea;--sheet:#fffef9;--surface:#fff;--ink:#131313;--text:#444444;--edge:#121211;
 --print:#274afa;--blue:#2345f6;--link:#173ae8;--yellow:#ffdf36;--torn:#141414;
 --dot:#14142120;--border:3px solid var(--edge);--lift:4px 4px 0 var(--edge);
 --mast:86px;--gutter:clamp(16px,2.1vw,30px)
}
:root[data-theme=dark]{
 color-scheme:dark;--paper:#171821;--sheet:#242634;--surface:#313444;--ink:#fffdf0;
 --text:#d9d9e3;--edge:#070709;--blue:#304cdd;--link:#adbeff;--print:#2142ce;
 --dot:#eeedff24;--torn:#eee9d9
}
*{box-sizing:border-box}
body{margin:0;color:var(--ink);background:var(--paper);font:1rem/1.48 Golos,Arial,sans-serif;transition:background-color .28s,color .2s}
button,a,input,select{font:inherit;color:inherit}
button,a,select{touch-action:manipulation}
button,a{cursor:pointer;-webkit-tap-highlight-color:transparent;font-weight:670;text-decoration:none}
button{border:0;background:transparent;padding:0}
button:disabled{opacity:.6;cursor:wait}
:focus-visible{outline:3px solid var(--link);outline-offset:4px}
[hidden]{display:none!important}
svg{display:block}
h1,h2,p{margin:0}
h2{font-size:clamp(1.35rem,2.15vw,1.9rem);line-height:1.12;letter-spacing:-.043em;font-weight:810}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.grain{pointer-events:none;position:fixed;inset:0;z-index:5;mix-blend-mode:multiply;opacity:.087}
[data-theme=dark] .grain{mix-blend-mode:screen;opacity:.06}
.wrap{width:min(90%,1310px,max(1060px,156dvh));margin-inline:auto}
.mast{border-bottom:var(--border)}
.mast .wrap,.mast nav,.brand,.action,.example,.bar,#chat,.tools{display:flex;align-items:center}
.mast .wrap{min-height:var(--mast);gap:clamp(22px,3vw,52px)}
.brand{gap:12px;font-weight:800;letter-spacing:-.035em;font-size:1.125rem;line-height:1.18;margin-right:auto}
.brand svg{color:var(--blue);width:48px;flex-shrink:0}
[data-theme=dark] .brand svg{color:var(--yellow)}
.brand small{display:block;text-transform:uppercase;letter-spacing:.11em;font:600 .78rem/1.2 'Courier New',monospace;margin-top:4px}
.mast nav{gap:28px}
.mast .action{gap:8px;min-height:44px}
.icon{width:21px;height:21px;flex-shrink:0;stroke-width:2.2}
.mast nav .action:hover{color:var(--link);text-decoration:underline;text-underline-offset:5px}
.appearance{gap:clamp(16px,2vw,32px)}
#theme{--track:98px;--cap:42px;box-shadow:0 0 0 2px var(--edge),2px 3px 0 1px var(--edge);background:#2637c6}
#theme .horizon{inset:0}
.staff,.poster button,.choices button,dialog button,.admin .pane button,.admin .pane a{
 justify-content:center;padding:11px 18px;gap:10px;background:var(--sheet);color:var(--ink);
 border:2.5px solid var(--edge);border-radius:7px;box-shadow:3px 3px 0 var(--edge);
 transition:transform .15s,box-shadow .15s,background .15s
}
.staff{padding:9px 18px;line-height:1.2}
.layout{display:grid;grid-template-columns:43% 51%;justify-content:space-between;align-items:center;
 min-height:calc(100svh - var(--mast) - 3px);padding:clamp(35px,5svh,78px) 0}
.poster{position:relative;min-width:0;display:flex;flex-direction:column;align-items:flex-start}
.label{background:var(--yellow);color:#101010;display:inline-block;font:800 clamp(.94rem,1.28vw,1.16rem)/1.2 'Courier New',monospace;
 text-transform:uppercase;letter-spacing:.035em;padding:8px 18px 7px;transform:rotate(-2.2deg);margin:0 0 4% 1%;
 clip-path:polygon(0 1%,98% 0,97% 11%,99% 19%,97.8% 30%,100% 38%,98% 58%,99% 72%,97.7% 81%,99% 100%,0 98%,1% 85%,0 65%,1% 52%,0 41%,1% 22%)}
.wordmark{width:100%;position:relative}
.wordmark svg{width:100%}
.collage{position:relative;width:105%;margin:1% 0 4% -2.5%;aspect-ratio:600/332;isolation:isolate}
.collage svg{position:absolute}
.scrap{width:100%;left:0;top:0}
.spektr{width:86%;bottom:7.8%;left:5%;transform:rotate(-3.9deg);filter:drop-shadow(3px 4px 0 #111)}
.spektr .evening{opacity:0;transition:opacity .4s}
[data-theme=dark] .spektr .evening{opacity:1}
[data-theme=dark] .spektr #glass-front stop{stop-color:#374271}
[data-theme=dark] .spektr #glass-front stop:nth-child(3){stop-color:#8697ca}
.wifi{top:1%;right:2%;width:26%;transition:transform .4s cubic-bezier(.27,1.69,.55,1)}
.tag{width:29%;left:1.4%;bottom:0;transform:rotate(-8deg)}
.poster nav{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,1.35vw,22px)}
.poster button{font-size:clamp(1rem,1.28vw,1.16rem);letter-spacing:-.02em;min-height:60px;padding:12px 4px;box-shadow:var(--lift);border:var(--border);font-weight:725}
.poster button .icon{width:23px;height:23px}
#new-ticket,.admin .pane .login,.admin #verify,.row button{background:var(--yellow);color:#111}
.pane,dialog{
 background:var(--sheet);color:var(--ink);border:var(--border);border-radius:12px;
 box-shadow:8px 8px 0 var(--edge)
}
.chat{display:flex;flex-direction:column;min-width:0;height:clamp(570px,74svh,740px);overflow:hidden;container-type:inline-size}
.bar{background:var(--blue);color:white;min-height:clamp(60px,8svh,72px);border-bottom:var(--border);gap:12px;padding:10px var(--gutter);font-size:1.25rem;font-weight:735;letter-spacing:-.025em}
.bar svg{width:26px}
.bar span{margin-left:auto;width:37px;height:20px;transform:skew(-22deg);
 background:repeating-linear-gradient(90deg,currentColor 0 6px,transparent 6px 12px)}
#messages{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:flex-start;
 padding:20px var(--gutter);gap:16px;scrollbar-color:var(--blue) transparent;
 background:radial-gradient(var(--dot) 1px,transparent 1.1px) center top / 18px 18px}
#welcome{width:100%;margin:auto;text-align:center;padding:4px 0 12px}
.mascot{width:clamp(146px,25svh,213px);max-width:48%;margin:0 auto 15px}
.hand,.eyes{transform-box:fill-box}
.hand{transform-origin:47% 92%;animation:hello 5.4s ease-in-out infinite}
.eyes{transform-origin:center;animation:blink 4.7s ease infinite}
@keyframes hello{0%,24%,100%{transform:rotate(0)}5%,15%{transform:rotate(12deg)}10%,20%{transform:rotate(-9deg)}}
@keyframes blink{0%,68%,74%,100%{transform:scaleY(1)}71%{transform:scaleY(.08)}}
#welcome h2{font-size:clamp(2rem,7.95cqi,3.3rem);font-weight:855;letter-spacing:-.055em}
#welcome h2 span{display:inline-block;position:relative}
#welcome h2 svg{position:absolute;width:103%;left:-1%;top:94%;height:.28em;color:var(--link)}
[data-theme=dark] #welcome h2 svg{color:var(--yellow)}
#welcome p{margin:21px auto 0;max-width:24em;font-size:clamp(1rem,2.95cqi,1.14rem);line-height:1.42;color:var(--text);text-wrap:balance}
.msg{max-width:90%;padding:12px 16px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.48;flex-shrink:0;
 background:var(--surface);border:2px solid var(--edge);border-radius:3px 12px 12px 12px;box-shadow:3px 3px var(--edge);animation:pop .18s ease-out}
.user{align-self:flex-end;background:var(--blue);color:#fff;border-radius:12px 3px 12px 12px}
.choices{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.choices button{padding:7px 10px;font-size:.9rem}
#pending{margin:6px var(--gutter);font-size:.92rem;font-weight:620}
#pending span{display:inline-block;width:7px;height:7px;background:var(--link);margin-right:4px;animation:wait 1s ease-in-out infinite}
#pending span:nth-child(2){animation-delay:.15s}
#pending span:nth-child(3){animation-delay:.3s}
@keyframes wait{50%{transform:translateY(-4px)}}
@keyframes pop{from{opacity:0;transform:translateY(6px)}}
.unit{white-space:nowrap}
.examples{display:flex;gap:10px;margin:12px var(--gutter) 18px}
.example{justify-content:center;flex:1 1 auto;padding:9px 6px;gap:7px;
 font-size:clamp(.875rem,2.48cqi,1rem);letter-spacing:-.02em;font-weight:610;background:var(--sheet);white-space:nowrap;
 border:2px solid var(--edge);border-radius:6px;box-shadow:2px 2px var(--edge);transition:transform .14s,box-shadow .14s,background .14s}
.example .icon{width:18px;height:18px;color:var(--link)}
#chat{border:var(--border);border-radius:8px;box-shadow:var(--lift);overflow:hidden;margin:0 var(--gutter);background:var(--surface);flex:none}
input,select{min-width:0;background:var(--surface)}
#question{flex:1;height:58px;font-size:1.06rem;border:none;outline:0;padding:0 16px}
input::placeholder{color:var(--text);opacity:.85}
#chat:focus-within{box-shadow:4px 4px 0 var(--link);border-color:var(--link)}
#submit{align-self:stretch;width:66px;background:var(--blue);color:white;display:grid;place-items:center;border-left:var(--border)}
#submit .icon{width:28px;height:28px;stroke-width:1.9;transition:transform .22s}
.privacy{font-size:.8125rem;line-height:1.38;color:var(--text);text-wrap:pretty}
.chat>.privacy{margin:16px var(--gutter) 20px}
dialog{width:min(460px,92vw);padding:clamp(16px,3vw,30px);max-height:86dvh;overflow:auto}
dialog[open]{animation:pop .16s ease-out}
dialog::backdrop{background:#121424a8}
dialog h2{margin-bottom:20px}
dialog form{display:grid;gap:16px}
dialog label{font-weight:620}
dialog input,dialog select{margin-top:7px;padding:12px;border:2px solid var(--edge);border-radius:6px;width:100%;font-weight:480}
dialog select{appearance:none;padding-right:35px;background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-size:7px 7px;background-repeat:no-repeat;background-position:right 21px center,right 14px center}
dialog form div,dialog header{display:flex;justify-content:flex-end;align-items:center;gap:12px;flex-wrap:wrap}
dialog form button:last-child,#refresh{color:#fff;background:var(--blue)}
#faq{width:min(650px,92vw)}
#faq header{justify-content:space-between;margin-bottom:12px}
#faq h2{margin:0}
#faq-list{max-height:50dvh;overflow-y:auto;margin-top:18px}
#faq-list button{display:block;width:100%;text-align:left;border:none;border-top:1px dashed var(--text);font-size:1rem;font-weight:500;box-shadow:none;border-radius:0;padding:14px 10px}
#faq-list button:focus-visible{outline-offset:-3px}
#faq-list button:hover,#faq-list button:focus-visible{background:var(--yellow);color:#111}
.admin .pane{padding:clamp(24px,3vw,44px);overflow-wrap:anywhere}
.admin .pane p{margin:14px 0 22px;max-width:42ch}
.admin .pane a{display:inline-flex}
.admin .desk{padding:32px 0 60px}
.desk .poster{display:grid;grid-template-columns:1fr 1fr;align-items:center;margin-bottom:28px}
.desk .wordmark{grid-row:1;max-width:285px}
.desk .label{grid-row:1;grid-column:1;align-self:end;margin:0 0 2% 310px;width:max-content}
.desk .collage{max-width:240px;grid-column:2;grid-row:1;margin:0 0 0 auto}
.desk nav,.row,#summary>div{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.desk nav{margin-bottom:20px}
.row{border-top:2px dashed var(--text);padding:16px 0}
.row small,.row code{display:block;margin-top:5px}
.row small{font-size:.91rem}
#notice:empty,#verified:empty{display:none}
#verified{margin-top:18px}
.desk #report{display:grid;gap:26px;grid-template-columns:1fr 1fr;margin-top:26px}
#summary{margin-top:22px}
#summary>div{border-top:1px dashed var(--text);padding:9px 0}
#summary>div:first-child{font-weight:720}
.tools{flex-wrap:wrap;gap:15px}
@media(hover:hover){
 .collage:hover .wifi{transform:rotate(9deg) scale(1.06)}
 :is(.staff,.poster button,.choices button,.example,dialog button:not(#faq-list button),.admin .pane button,.admin .pane a):not(:disabled):hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 var(--edge)}
 .example:hover,.staff:hover,#check-status:hover,#submit:hover{background:var(--yellow);color:#111}
 .example:hover .icon{color:#111}
 #submit:hover .icon{transform:translate(2px,-2px) rotate(5deg)}
}
:is(.staff,.poster button,.choices button,.example,dialog button,.admin .pane button,.admin .pane a):not(:disabled):active{transform:translate(2px,2px);box-shadow:none}
@container(max-width:515px){
 .example{gap:5px;padding:9px 4px}
 .examples{gap:7px}
}
@container(max-width:479px){
 .example .icon{display:none}
}
@media(max-height:760px) and (min-width:901px){
 :root{--mast:72px}
 .layout{padding-block:26px 34px}
 .chat{height:clamp(518px,calc(100svh - 143px),620px)}
 .mascot{width:clamp(108px,20svh,154px);margin-bottom:10px}
 #welcome h2{font-size:2.35rem}
 #welcome p{margin-top:17px}
 .examples{margin-block:8px 14px}
 .chat>.privacy{margin-block:13px 15px}
 #question{height:52px}
 .poster button{min-height:54px}
}
@media(max-width:1100px){
 .wrap{width:92%}.layout{grid-template-columns:42.5% 53%}
 .mast nav{gap:15px}.poster button{gap:6px}
 .poster button .icon{width:20px}
 .label{font-size:.88rem}.mast .wrap{gap:20px}
}
@media(max-width:900px){
 :root{--mast:72px;--gutter:20px}
 .wrap{width:min(92%,700px)}
 .brand{font-size:1rem;gap:8px}.brand svg{width:38px}.brand small{font-size:.75rem}
 .mast .wrap{gap:16px}.mast nav{gap:13px}.mast nav .action{font-size:.9rem}
 .mast nav .icon{display:none}.appearance{gap:13px}
 .staff{padding:7px 12px}
 .layout{display:flex;flex-direction:column;justify-content:flex-start;padding:24px 0 32px;gap:26px}
 .poster{width:100%;display:grid;grid-template-columns:54% 43%;justify-content:space-between;align-items:center}
 .wordmark{grid-column:1;grid-row:2;align-self:start}
 .label{font-size:clamp(.75rem,2.4vw,.927rem);padding:6px 10px;letter-spacing:0;align-self:end;justify-self:start;margin-bottom:5%}
 .collage{grid-column:2;grid-row:1/3;align-self:center;width:103%;margin:-2% 0 0 -2%}
 .poster nav{grid-column:1/-1;gap:14px;margin-top:20px}
 .poster button{min-height:48px;padding-block:9px}
 .chat,.admin .layout .pane{width:100%}.chat{height:clamp(500px,calc(100svh - 365px),680px)}
 .mascot{width:145px;margin-bottom:9px}
 #welcome h2{font-size:2.15rem}#welcome p{margin-top:16px}
 .bar{min-height:54px;font-size:1.12rem}
 .desk .wordmark{grid-row:2;grid-column:1}
 .desk .label{grid-row:1;align-self:center;margin:0 0 10px}
 .desk .collage{grid-row:1/3;grid-column:2}
 .desk #report{grid-template-columns:1fr}
}
@media(max-width:720px){
 :root{--mast:66px;--gutter:16px;--lift:3px 3px 0 var(--edge)}
 .brand{font-size:.927rem}.brand small{letter-spacing:.04em}
 .mast .wrap{gap:12px}.mast nav .action{font-size:.875rem}
 .appearance .staff{font-size:0;width:40px;height:40px;min-height:40px;gap:0;padding:0}
 .appearance .staff .icon{display:block;width:22px;height:22px}
 .admin .appearance .staff{width:auto;padding-inline:12px;font-size:.875rem}
 .layout{padding-top:21px;gap:22px}
 .chat{height:clamp(482px,calc(100svh - 320px),620px)}
 #messages{padding-block:12px}
 .examples{margin-block:9px 14px}.chat>.privacy{margin-block:13px 15px}
 #question{height:50px;font-size:1rem;padding:0 12px}
 #submit{width:55px}
 .pane,dialog{box-shadow:5px 5px 0 var(--edge);border-radius:9px}
 .bar{min-height:49px;gap:10px}.bar svg{width:22px}
 .bar span{width:29px;height:16px;background-size:10px 100%;background-image:linear-gradient(90deg,white 50%,transparent 50%)}
}
@media(max-width:570px){
 :root{--gutter:13px}
 .wrap{width:91%}
 .poster .label,.poster button,.example,.privacy,.admin .pane h2,dialog h2{text-wrap:balance}
 .poster .label,.desk .label,.choices button{max-width:100%}
 .msg,.choices button,.admin .pane h2,dialog h2{overflow-wrap:anywhere}
 .msg{padding:10px 12px;max-width:96%}
 .examples{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
 .mast .wrap{flex-wrap:wrap;justify-content:space-between;column-gap:4px;row-gap:0;padding-top:10px}
 .admin .mast .wrap{padding-top:0}
 .mast nav{width:100%;order:3;gap:23px;justify-content:flex-end}
 .mast nav .action{min-height:36px;font-size:.875rem;gap:5px}
 .mast nav .icon{display:block;width:16px;height:16px}
 .brand{font-size:clamp(.79rem,3.58vw,.98rem);gap:5px}
 .brand svg{width:32px}.brand small{font-size:.75rem}
 .appearance{gap:10px}
 #theme{--track:78px;--cap:34px}
 .admin .brand svg{display:none}
 .admin .appearance .staff{padding-inline:7px}
 .poster{grid-template-columns:56% 41%}
 .poster .label{font-family:Golos,Arial,sans-serif;padding:4px 7px;
  font-size:clamp(.75rem,2.8vw,.94rem);letter-spacing:-.012em;line-height:1.15;text-transform:none}
 .layout{padding-top:17px;gap:20px}
 .poster nav{gap:10px;margin-top:16px}
 .poster button{font-size:.9rem;gap:5px;line-height:1.15;min-height:45px;padding:6px 3px;border-width:2px}
 .poster button .icon{width:17px;height:17px}
 .chat{height:clamp(475px,calc(100svh - 310px),570px)}
 .mascot{width:clamp(94px,15svh,140px)}
 #welcome{padding:0}
 #welcome h2{font-size:1.86rem}
 #welcome p{font-size:1rem;line-height:1.34;max-width:21em}
 .examples{gap:7px}
 .example{white-space:normal;line-height:1.2;min-height:44px;padding:6px 2px;overflow-wrap:anywhere}
 .example .icon{display:none}
 .privacy{font-size:.78rem}
 .admin .pane{padding:18px}
 .desk .poster{grid-template-columns:53% 44%}
 dialog form button{padding:10px}
}
@media(max-width:370px){
 .brand svg,.poster button .icon{display:none}
 .admin #theme{--track:68px}
 .poster button{font-size:.875rem}
 .chat{height:475px}
 .examples{gap:5px}
 .example{font-size:.8125rem}
 .mascot{width:85px}
 #welcome p{font-size:.9375rem;margin-top:12px}
 .chat>.privacy{margin-bottom:11px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;
