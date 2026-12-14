import {spektr} from './building.js';

// A sheet of uncoated stock, tiled so grain costs the same at every window size.
export const grain = `<svg class="grain" aria-hidden="true" focusable="false" width="100%" height="100%">
<defs>
 <filter id="fibre" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence baseFrequency=".77" type="fractalNoise" numOctaves="3" stitchTiles="stitch"/>
  <feColorMatrix type="saturate" values="0"/>
  <feComponentTransfer><feFuncR type="linear" slope="2.8" intercept="-.95"/><feFuncG type="linear" slope="2.8" intercept="-.95"/><feFuncB type="linear" slope="2.8" intercept="-.95"/><feFuncA type="linear" slope="2"/></feComponentTransfer>
 </filter>
 <pattern id="paper-grain" width="176" height="176" patternUnits="userSpaceOnUse">
  <rect width="176" height="176" filter="url(#fibre)"/>
 </pattern>
</defs>
<rect width="100%" height="100%" fill="url(#paper-grain)"/></svg>`;

// The six letters share a cap height but have different cuts, widths and counters.
export const title = `<h1 class="wordmark"><span class="sr">Спектр</span>
<svg viewBox="0 0 600 163" fill="currentColor" aria-hidden="true">
 <path d="M105 64H64V40Q64 29 54 29T44 40V123Q44 134 54 134T64 123V94H105V119Q105 163 53 163Q1 163 1 119V44Q1 0 53 0T105 44Z"/>
 <path d="M111 3H213V160H172V36H152V160H111Z"/>
 <path d="M220 3H302V35H260V62H298V93H260V128H303V160H220Z"/>
 <path d="M309 3H350V68L374 3H415L382 75L416 160H372L350 91V160H309Z"/>
 <path d="M419 3H504V37H482V160H441V37H419Z"/>
 <path fill-rule="evenodd" d="M510 3H560Q599 3 599 42V67Q599 106 561 106H550V160H510ZM550 33V77H555Q563 77 563 67V43Q563 33 555 33Z"/>
</svg></h1>`;

// Ragged scissor cuts mark the paper edges. The seed keeps the silhouette stable.
function torn(points, tooth) {
  let seed = 41;
  const jitter = () => (seed = seed * 16807 % 2147483647)/2147483647 - .5;
  let d = '';
  for (let i=0; i<points.length; i++) {
    const [x,y] = points[i], [u,v] = points[(i+1)%points.length];
    const count=Math.ceil(Math.hypot(u-x,v-y)/tooth);
    for(let n=0;n<count;n++) {
      const px=x+(u-x)*n/count+tooth*jitter(), py=y+(v-y)*n/count+tooth*jitter();
      d+=(d?'L':'M')+px.toFixed(1)+' '+py.toFixed(1);
    }
  }
  return d+'Z';
}
const edge=torn([[12,99],[22,92],[18,82],[64,75],[110,56],[198,47],[219,53],[279,40],[312,26],[381,34],[410,27],[520,16],[557,28],[584,20],[579,63],[586,81],[575,114],[581,138],[572,154],[579,185],[562,201],[567,250],[547,256],[509,254],[488,263],[368,275],[349,267],[238,287],[212,296],[117,291],[84,298],[23,308],[29,270],[14,223],[22,199],[9,171],[20,132]],4);
const strip=torn([[9,7],[146,5],[140,52],[6,55]],3);
export const collage = `<div class="collage">
<svg class="scrap" viewBox="0 0 600 332" aria-hidden="true">
 <defs>
  <pattern id="ink" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(32)">
   <circle cx="3" cy="3" r="1.25" fill="#141777"/>
  </pattern>
  <path id="tear" d="${edge}"/>
 </defs>
 <use href="#tear" transform="translate(-4 8)" fill="var(--torn)"/>
 <use href="#tear" fill="var(--print)"/>
 <use href="#tear" fill="url(#ink)" opacity=".48"/>
 <g fill="none" stroke="#fffef1" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M18 194Q31 114 158 89C264 69 440 142 424 184S172 176 174 125S428 42 498 76Q533 94 473 147"/>
  <path d="M28 202Q31 142 87 126M345 68Q379 59 424 61" stroke-width="1.6"/>
  <path d="M42 110l-2 23m-11-8 22-7M376 103l19-14m-18-1 16 19m137 77 21 3m-8-13-5 25"/>
 </g>
</svg>
${spektr}
<svg class="wifi" viewBox="0 0 158 143" aria-hidden="true">
 <g fill="none" stroke="var(--ink)" stroke-width="5.5" stroke-linecap="round">
  <path d="M113 20l5-14m10 23 19-16m-11 30 16-2"/>
 </g>
 <g transform="rotate(13 72 76)">
 <circle cx="75" cy="80" r="60" fill="#101010"/>
 <circle cx="71" cy="76" r="59" stroke="#101010" stroke-width="4" fill="#ffdf32"/>
 <path d="M19 97A56 56 0 0 0 116 109L115 111Q90 135 69 125Z" fill="#f3b800"/>
 <g stroke="#101010" stroke-width="12" stroke-linecap="round" fill="none">
  <path d="M33 65Q71 32 109 65M47 81Q71 61 95 81"/>
 </g><circle cx="71" cy="98" r="9" fill="#101010"/>
 </g>
</svg>
<svg class="tag" aria-hidden="true" viewBox="0 0 152 61">
 <path d="${strip}" fill="#ffdf32"/>
 <g fill="none" stroke="#101010" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 25l-4 14m2-7 11-2m2-6q-5 16-2 14l5-5m10-6c-3-7-13 9-9 10q3 1 11-12c-2 8-7 19 5 7"/>
  <path d="M63 40l15-14c-19 4-6-12 5-11l-5 26M88 25c-8 18 2 12 7-1-2 10-6 28-11 24-4-3 10-8 15-16m1-5q13-8 2 2c13-2 1 11-5 7m13-4c12-2 12-13 3-5-7 8-2 16 13 3"/>
  <path d="M31 44Q51 40 77 44M99 43l25-3" stroke-width="1.55"/>
 </g>
</svg></div>`;

// Silkscreen mascot. A separate wrist and eyelids keep the motion local.
export const mascot = `<svg class="mascot" viewBox="0 0 236 155" fill="none" stroke="#111113" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<defs><pattern id="shade" width="4.3" height="4.3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="2" cy="2" r="1.05" fill="#151518" stroke="none"/></pattern></defs>
<ellipse cx="113" cy="141" rx="83" ry="7" stroke="none" fill="#121212"/>
<path d="M149 99Q182 129 193 82" stroke-width="10"/>
<g class="hand">
 <path fill="#fffdf3" d="M185 87Q170 82 169 68C166 56 169 52 174 53Q179 54 181 62L176 39C175 30 184 29 187 38L192 53L194 33C196 24 205 27 205 35L203 55L210 41C215 34 222 40 219 47L213 63Q221 54 225 59C230 66 217 75 213 81Q206 91 194 92Z"/>
 <path d="M181 62Q193 62 192 76M204 55L202 61"/>
 <path fill="#fffdf3" d="M181 84Q194 90 205 86Q211 88 206 95Q193 101 179 92Z"/>
 <path stroke="var(--ink)" stroke-width="3" d="M171 19q-10 5-11 16m19-8-8 8m41-20q11 1 16 11"/>
</g>
<g transform="rotate(-6 110 86)">
 <path fill="#1938d1" d="M55 30L80 18Q86 15 98 15H149Q161 15 164 28L172 94Q174 107 153 115L128 123Z"/>
 <path fill="url(#shade)" d="M55 30L80 18Q86 15 98 15H149Q161 15 164 28L172 94Q174 107 153 115L128 123Z"/>
 <path fill="#7388ff" d="M50 32L78 17Q85 14 92 14H152Q159 15 160 19L136 32Z"/>
 <path fill="#3051fc" d="M47 37Q48 28 58 28H134Q144 28 145 38L148 109Q149 119 137 120H53Q43 120 44 107Z"/>
 <path fill="#fffef3" d="M56 48Q57 40 65 40Q95 37 125 40Q134 41 134 50L135 83Q134 92 126 92Q92 96 65 92Q55 92 55 82Z"/>
 <path fill="#ccdeff" stroke="none" d="M58 78V49Q58 42 67 42Q95 39 124 42Q130 43 131 48Q103 45 74 47Q62 47 58 78"/>
 <g class="eyes" fill="#131313" stroke="none"><ellipse cx="82" cy="63" rx="4.9" ry="10"/><ellipse cx="111" cy="63" rx="4.9" ry="10"/></g>
 <path d="M81 77Q94 92 112 76M78 80l5-5M110 74l4 4" stroke-width="3"/>
 <path d="M58 105h7" stroke="#ffe048" stroke-width="6"/><path d="M100 104h30" stroke-width="5"/>
 <path fill="#ffde36" d="M47 120L137 119L152 112L152 123L138 131H47Z"/>
 <path d="M138 121v9M154 45l7-4M155 51l7-4M156 57l6-4" stroke-width="2.7"/>
</g>
<path fill="#fffdf2" d="M51 128C45 120 29 115 24 126C14 129 12 141 21 142H51Q62 140 51 128Z"/>
<path d="M26 141q0-9 6-10m4 10q-1-8 6-10" stroke-width="2.8"/>
<path fill="#ffdf32" stroke-width="2.7" d="M21 39L25 53L38 58L24 62L19 77L15 63L3 58L16 53Z"/>
<path stroke="var(--ink)" stroke-width="3.3" d="M44 21l-8-10m17 5L51 5M35 30l-11-3"/>
</svg>`;
