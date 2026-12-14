function glazing(a,b,c,d,columns,rows) {
  function line(from,to,n) {
    return from.map((v,i)=>+(v+(to[i]-v)*n).toFixed(1)).join(' ');
  }
  function grid(start,end,opposite,last,count) {
    return Array.from({length:count-1},(_,i)=>{
      const t=(i+1)/count;
      return 'M'+line(start,end,t)+'L'+line(opposite,last,t);
    }).join('');
  }
  return '<path opacity=".68" d="'+grid(a,b,d,c,columns)+'"/><path opacity=".92" d="'+grid(a,d,b,c,rows)+'"/>';
}

// Floor edges in the street view, from the near corner to the foreshortened end.
// The upper curtain wall leans back. Narrow metal vents alternate between floors.
function riverWall() {
  const edges = [
    [218,16,1558,641],[216,96,1576,680],[213,172,1591,720],
    [209,253,1607,761],[205,340,1621,801],[196,444,1634,842],
    [180,559,1644,890],[173,601,1647,907],[148,810,1662,997],
    [104,1057,1678,1128]
  ];
  function point([x,y,u,v],s) {
    const t = 2*s/(1+s);
    return Math.round(x+(u-x)*t)+' '+Math.round(y+(v-y)*t);
  }
  // Use the same edges as the glazing so the evening lights follow the perspective.
  const litPanes = [[],[3,8,9,20,27],[2,13,16,24,25,30],[5,11,21,29],
    [1,7,8,14,23,32],[4,10,19,25],[2,6,12,16,27,28]];
  let seams='', vents='', lights='';
  for (let i=1;i<edges.length;i++) {
    const top=edges[i-1], base=edges[i];
    seams += 'M'+base.join(' ');
    const count=i===7 ? 27 : 36;
    for (let j=1;j<count;j++) {
      const t=(j+(i%2 && i<7 ? .48 : 0))/count;
      const seam='M'+point(top,t)+'L'+point(base,t);
      seams+=seam;
      if (litPanes[i]?.includes(j)) {
        const right=t+1/count;
        lights+=seam+'L'+point(base,right)+'L'+point(top,right)+'Z';
      }
      if (j%3===1 && i!==7 && i!==9) {
        vents+=seam+'L'+point(base,t+.006)+'L'+point(top,t+.006)+'Z';
      }
    }
  }
  return '<g class="evening" stroke="none"><path fill="#031e5f" opacity=".58" d="M95 0H1690V1135H95Z"/>'+
    '<path fill="url(#room-light)" d="'+lights+'"/></g>'+
    '<path fill="#303030" opacity=".62" stroke="none" d="'+vents+'"/>'+
    '<path stroke="#121212" stroke-width="4.6" opacity=".94" d="'+seams+'"/>';
}

export const spektr = `<svg class="spektr" viewBox="-90 -50 1990 1204" fill="none" stroke="#f9f8ef" stroke-width="3.3" stroke-linejoin="round" role="img" aria-label="Общежитие № 14 «Спектр» со стороны Госпитальной набережной, 4А, стр. 1">
<defs>
 <pattern id="screen-dots" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
  <circle r="4.85" cx="7" cy="7" fill="#121212" stroke="none"/>
 </pattern>
 <pattern id="reverse-dots" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
  <circle r="2.8" cx="6" cy="6" fill="#fffdf3" stroke="none"/>
 </pattern>
 <path id="paper-edge" d="M-8 1075L39 583 119 143 218 -9 883 303 875 58 1056 109 1201 263 1254 476 1558 619 1720 841 1763 1131 1678 1128 104 1057Z"/>
 <linearGradient id="room-light" x1="0" x2=".01" y1="0" y2="1" spreadMethod="reflect" gradientUnits="userSpaceOnUse" gradientTransform="scale(74)">
  <stop stop-color="#ffe4a0"/><stop offset="1" stop-color="#ffac68" stop-opacity=".68"/>
 </linearGradient>
 <linearGradient id="glass-front" x1=".2" y1="0" x2=".04" y2="1">
  <stop stop-color="#434445"/><stop offset=".27" stop-color="#a6a6a2"/><stop offset=".5" stop-color="#fffdf6"/><stop offset=".68" stop-color="#bebbb6"/><stop offset=".84" stop-color="#666665"/><stop offset="1" stop-color="#0a0a0a"/>
 </linearGradient>
 <linearGradient id="tower-face" x1="0" y1=".9" x2=".85" y2="0">
  <stop stop-color="#111"/><stop offset=".58" stop-color="#636363"/><stop offset="1" stop-color="#c3c4c6"/>
 </linearGradient>
 <linearGradient id="silver" x2="1" y2=".38">
  <stop stop-color="#777"/><stop offset=".48" stop-color="#fffefa"/><stop offset="1" stop-color="#464545"/>
 </linearGradient>
 <clipPath id="river-front"><path d="M218 16L1558 641 1634 842 1678 1128 104 1057 196 444 205 340Z"/></clipPath>
</defs>
<use href="#paper-edge" stroke="#fffef9" stroke-width="50" fill="#fffef9"/>
<!-- The separate tower is occluded by the river building. -->
<g id="rear-tower">
 <path fill="url(#tower-face)" d="M875 58L1056 109 1080 432 884 344Z"/>
 <path fill="url(#silver)" d="M1056 109L1201 263 1260 514 1080 432Z"/>
 <path fill="#fff" stroke="none" opacity=".52" d="M888 132L948 95 942 192 895 229ZM965 229L1011 185 1046 199 1059 271 1008 248 976 282Z"/>
 <path fill="#000" d="M879 215L922 345 884 344Z"/>
 <g class="evening" stroke="none">
  <path fill="#04255a" opacity=".5" d="M875 58L1056 109 1201 263 1260 514 884 344Z"/>
  <path fill="#ffe1a6" d="M911 98L928 103 930 133 912 128ZM979 180L995 185 998 215 981 210ZM948 238L965 244 966 275 950 269ZM1018 266L1034 271 1037 303 1020 298Z"/>
 </g>
 <g stroke="#151515" stroke-width="2.6">
 ${glazing([875,58],[1056,109],[1080,432],[884,344],11,10)}
 ${glazing([1056,109],[1201,263],[1260,514],[1080,432],8,10)}
 </g>
 <path stroke="#fff" stroke-width="5" d="M875 58L1056 109 1201 263M1056 109L1080 432"/>
</g>
<path fill="url(#tower-face)" d="M119 143L218 -9 205 340 196 444 104 1057 -8 1075 39 583Z"/>
<g stroke="#000">
 ${glazing([119,143],[218,-9],[196,444],[39,583],4,5)}
 ${glazing([39,583],[196,444],[104,1057],[-8,1075],4,4)}
</g>
<path fill="url(#silver)" d="M1558 641L1720 841 1763 1131 1678 1128 1634 842Z"/>
<g stroke="#000">
 ${glazing([1558,641],[1720,841],[1763,1131],[1678,1128],5,8)}
</g>
<g clip-path="url(#river-front)">
 <path fill="url(#glass-front)" stroke="none" d="M95 0H1690V1135H95Z"/>
 <g fill="#fff" stroke="none">
  <path opacity=".36" d="M292 28L427 89 741 831 622 802ZM480 149L521 178 692 602ZM881 264L1003 317 1157 814 1096 810ZM1192 431L1365 514 1537 941 1399 941Z"/>
  <path opacity=".67" d="M213 498Q245 448 305 481Q342 416 397 449Q465 358 546 431Q628 414 686 462Q749 420 809 527L926 557Q1081 600 1120 653L1025 646Q963 582 874 601Q765 509 695 554Q610 475 553 516Q513 469 466 490Q418 439 374 505Q321 470 298 514Z"/>
  <path opacity=".48" d="M407 119Q484 75 539 182Q589 172 630 248Q690 235 786 338Q730 303 641 289Q573 215 524 234Q476 145 407 119ZM1148 586Q1213 541 1261 604Q1374 552 1474 676L1556 689 1614 768Q1510 735 1449 696Q1397 638 1303 655Z"/>
 </g>
 <path fill="#191919" opacity=".79" stroke="none" d="M78 799H207L247 768 276 805 352 817 392 780 489 840 539 842 564 765 608 850 711 865 711 852 772 871 772 901 817 888 817 814 942 836 942 904 1051 910 1051 818 1092 822 1092 798 1186 810 1186 833 1455 893 1455 913 1688 960V1140H78Z"/>
 <path fill="#111" opacity=".79" d="M148 810L1662 997 1678 1128 104 1057Z"/>
 ${riverWall()}
 <path d="M204 385L1560 632" stroke="#222" stroke-width="5"/>
 <path d="M204 380L1560 627" stroke="#fff" stroke-width="4"/>
 <g stroke="#999" stroke-width="2.8" opacity=".54">
  <path d="M167 883L1620 1031M369 902L350 1069M566 924L553 1077M717 943L708 1084M875 954L873 1092M1013 970L1019 1100M1205 989L1216 1109M1414 1013L1429 1118M1564 1027L1579 1122"/>
 </g>
 <path fill="#e4e3df" stroke="none" d="M927 946L961 950 969 1099 936 1097ZM1114 964L1145 968 1157 1109 1126 1108ZM1330 986L1354 990 1367 1121 1343 1118Z"/>
 <path fill="#111" d="M215 926L290 932 287 953 212 946Z"/><path d="M221 936L249 939M263 945L264 935 256 942 267 943M270 946L276 936 280 947M272 943L278 944"/>
</g>
<path d="M119 143L218 -9 1558 619 1720 841 1558 641 218 16 114 163Z" fill="#111"/>
${glazing([218,-9],[1558,619],[1558,641],[218,16],44,1)}
<path d="M-8 1075L104 1057 1678 1128 1763 1131M104 1057L196 444 205 340 218 16M1558 641L1634 842 1678 1128" stroke-width="5"/>
<path class="outline" stroke="#fff" stroke-width="6" pathLength="1" d="M-8 1075L39 583 119 143 218 -9 1558 619 1720 841 1763 1131"/>
<use href="#paper-edge" fill="url(#screen-dots)" opacity=".72" stroke="#131313" stroke-width="7"/>
<path fill="url(#reverse-dots)" opacity=".6" stroke="none" d="M-8 1075L146 799 1662 997 1763 1131 104 1057Z"/>
</svg>`;
