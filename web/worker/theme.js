// The same landscape is drawn at normal scale and enlarged inside the sliding lens.
const landscape = `<span class="scenery" aria-hidden="true">
<svg viewBox="0 0 124 48" preserveAspectRatio="none">
 <path fill="#fff" opacity=".8" d="M-5 23Q0 19 6 22Q11 18 15 24Q22 25 22 28H-5ZM34 14Q37 10 41 12Q46 6 51 12Q56 11 58 15H34Z"/>
 <path fill="#fff" d="M76 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1ZM112 22l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>
 <g fill="#eaf9ff"><circle cx="87" cy="7" r=".9"/><circle cx="68" cy="18" r="1"/><circle cx="111" cy="11" r="1"/><circle cx="82" cy="22" r=".8"/></g>
 <path fill="#b5ecff" opacity=".8" d="M0 39L28 30 33 32 48 22 61 29 69 26 78 33 96 24 124 40V48H0Z"/>
 <path fill="#708be7" d="M-2 37L24 30 34 35 51 24 55 27 61 21 81 33 87 30 103 41V49H0Z"/>
 <path fill="#e0f9ff" d="M46 28L51 24 55 27 61 21 71 27 63 25 61 24 57 29 51 26Z"/>
 <path fill="#325bd3" d="M-2 29Q19 37 31 35T56 37L73 33 79 30 89 34 105 27 124 31V50H0Z"/>
 <path fill="#122d86" opacity=".92" d="M0 42L17 39 36 42 57 40 77 35 89 37 102 32 115 30 124 27V49H0Z"/>
 <path fill="#beeaff" d="M46 40L73 37 61 40 67 41 42 46 54 41Z"/>
</svg>
<svg class="sun" viewBox="0 0 24 24" fill="#ffbf27" stroke="#fff9d1" stroke-width="1.8" stroke-linecap="round">
 <circle cx="12" cy="12" r="5.6"/><path d="M12 1V3M12 21V23M1 12H3M21 12H23M4 4L5.5 5.5M18.5 18.5L20 20M4 20L5.5 18.5M18.5 5.5L20 4"/>
</svg>
<svg class="moon" viewBox="0 0 24 24" fill="#fffbe7"><path d="M20.9 14.7A9.6 9.6 0 0 1 9.3 3.1a9.3 9.3 0 1 0 11.6 11.6"/></svg>
</span>`;

export const themeButton = `<button id="theme" type="button" role="switch" aria-label="Тёмная тема" aria-checked="false"
 title="Тёмная тема · Перетащите линзу или нажмите">
 <span class="horizon">${landscape}</span>
 <span class="lens" aria-hidden="true">${landscape}</span>
</button>`;

// Apply the saved palette before first paint. The switch also works without storage.
export const paletteInit = `<script data-palette>
try {
  if (localStorage.getItem('spektr.theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch {}
</script>`;

export const themeBehavior = `
(() => {
  const root = document.documentElement;
  const control = document.getElementById('theme');
  let dark = root.dataset.theme === 'dark';
  let drag = null, suppressClick = false;
  function show(night) {
    root.dataset.theme = night ? 'dark' : 'light';
    control.setAttribute('aria-checked', String(night));
  }
  function commit(night) {
    dark = night;
    show(dark);
    try { localStorage.setItem('spektr.theme',root.dataset.theme); } catch {}
  }
  function finish() {
    drag = null;
    control.removeAttribute('data-held');
    control.style.removeProperty('--phase');
    control.style.removeProperty('--stretch');
    show(dark);
  }
  show(dark);
  control.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !e.isPrimary || drag) return;
    suppressClick = false;
    const rect = control.getBoundingClientRect();
    const travel = rect.width - rect.height;
    const x = e.clientX - rect.left - rect.height / 2;
    const offset = x - Number(dark) * travel;
    drag = {id:e.pointerId, start:e.clientX, left:rect.left+rect.height/2,
      grab:Math.abs(offset) <= rect.height/2 ? offset : 0, travel, moved:false, last:e.clientX};
    control.setPointerCapture(e.pointerId);
    control.setAttribute('data-held','');
  });
  function move(e) {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.abs(e.clientX - drag.start) < 4) return;
    drag.moved = true;
    const p = Math.min(1, Math.max(0, (e.clientX - drag.left - drag.grab)/drag.travel));
    control.style.setProperty('--phase',String(p));
    control.style.setProperty('--stretch', String(1.09 + Math.min(.25, Math.abs(e.clientX - drag.last)*.012)));
    drag.last = e.clientX;
    drag.night = p >= .5;
    show(drag.night);
  }
  control.addEventListener('pointermove',move);
  control.addEventListener('pointerup', e => {
    if (drag?.id !== e.pointerId) return;
    move(e);
    if (drag.moved) {
      suppressClick = true;
      commit(drag.night);
    }
    finish();
  });
  for (const type of ['pointercancel','lostpointercapture']) {
    control.addEventListener(type, e => {
      if (drag?.id === e.pointerId) { suppressClick = true; finish(); }
    });
  }
  control.addEventListener('click', e => {
    if (!drag && (!suppressClick || !e.detail)) commit(!dark);
    suppressClick = false;
  });
  control.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drag) { suppressClick = true; finish(); return; }
    if (!drag && ['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) {
      e.preventDefault();
      commit(e.key === 'ArrowRight' || e.key === 'End');
    }
  });
  window.addEventListener('storage',e => {
    if (e.key === 'spektr.theme' && !drag) { dark = e.newValue === 'dark'; show(dark); }
  });
  window.addEventListener('pageshow',() => {
    try { dark = localStorage.getItem('spektr.theme') === 'dark'; show(dark); } catch {}
  });
})();`;

export const appearanceCSS = `
@property --phase{syntax:"<number>";inherits:true;initial-value:0}
.appearance{display:flex;align-items:center;gap:14px}
#theme{
 --track:124px;--cap:48px;--phase:0;--x:calc((var(--track) - var(--cap))*var(--phase));
 display:block;position:relative;flex:none;width:var(--track);height:var(--cap);padding:0;
 background:transparent;border:0;border-radius:99px;box-shadow:0 6px 15px #132f8024;
 cursor:grab;user-select:none;touch-action:pan-y pinch-zoom;-webkit-tap-highlight-color:transparent;
 transition:--phase .48s cubic-bezier(.27,1.42,.51,1);transform:none;
}
#theme:focus-visible{outline:3px solid #1977f5;outline-offset:4px}
#theme:before{display:none}
#theme *{pointer-events:none}
#theme[aria-checked=true]{--phase:1}
#theme .horizon,#theme .lens{position:absolute;inset:0;overflow:hidden;border-radius:inherit}
#theme .horizon{inset:2px 0}
#theme .scenery{
 position:absolute;display:block;width:var(--track);height:var(--cap);top:50%;left:0;margin-top:calc(var(--cap)*-.5);
 background:radial-gradient(circle at 20% 45%,#fff5b4,transparent 23%),linear-gradient(112deg,#22b7ff,#79d5fc 28%,#d1bffa 46%,#4562c6 68%,#0b185e);
}
.scenery::before{content:'';position:absolute;inset:0;background:linear-gradient(120deg,#ec9272,#7e5cd5 36%,#23318e 63%,#080f3c);opacity:calc(var(--phase)*.72)}
.scenery svg:first-child{position:absolute;inset:0;width:100%;height:100%}
.scenery .sun,.scenery .moon{position:absolute;width:calc(var(--cap)*.43);top:23%;filter:drop-shadow(0 1px 3px #264d9b40)}
.scenery .sun{left:calc(var(--cap)*.285);filter:drop-shadow(0 1px 3px #ee9414)}
.scenery .moon{right:calc(var(--cap)*.285)}
.horizon::after,.lens::after{content:'';position:absolute;inset:0;border-radius:inherit}
.horizon::after{box-shadow:inset 0 2px 5px #0f226b73,inset 0 -2px 3px #9bbdff8a;border:1px solid #ffffff96}
#theme .lens{
 width:var(--cap);transform:translateX(var(--x));box-shadow:0 3px 8px #081e6480,0 1px 1px #0c286340;
 transition:scale .32s cubic-bezier(.2,1.7,.3,1);scale:1;transform-origin:calc(50% + var(--x)) 50%;
}
/* Centre the magnified copy on the moving cap so features stay aligned as it slides. */
#theme .lens .scenery{
 left:calc(-1*var(--x));transform-origin:calc(var(--x) + var(--cap)/2) 50%;transform:scale(1.27);transition:transform .28s;
}
.lens::after{
 border:1.6px solid #ffffffed;
 background:radial-gradient(ellipse at 30% 10%,#fffe,transparent 23%),linear-gradient(144deg,#ffffff61,transparent 50%,#c9ffff30 68%,#fff9);
 box-shadow:inset 2px 2px 3px #fff,inset -2px -3px 4px #d5eeffbf,inset 0 0 0 3px #fff3,inset 0 -5px 8px #0864cc63;
}
#theme[data-held]{cursor:grabbing;transition:none}
#theme[data-held] .lens{scale:var(--stretch,1.1) 1.12;transition:scale .08s}
#theme[data-held] .lens .scenery{transform:scale(1.52)}
@media(hover:hover){#theme:not([data-held]):hover .lens{scale:1.06}}
@media(prefers-reduced-motion:reduce){
 #theme,#theme .lens,#theme .lens .scenery{transition:none!important}
 #theme .lens{scale:1!important}
 #theme[data-held] .lens .scenery{transform:scale(1.27)}
}
`;
