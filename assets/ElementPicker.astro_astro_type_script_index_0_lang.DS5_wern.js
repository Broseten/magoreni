const g={primary:"#382419",secondary:"#5C402E"},d={highlight:"#FCF7EB",base:"#F8EED8",edge:"#E6CEA0",brass:"#B88A48",brassLight:"#E2B55E",brassDark:"#7A5623"},$={fire:{id:"fire",labelCs:"Oheň",labelEn:"Fire",elementTitleCs:"Živel ohně",playerColorKey:"red",wash:"#D15134",washLight:"#F09B4B",washDeep:"#872B1A",ink:"#7E2616",tint:"#FBF0E9",border:"#DF967D",ring:"#F3C7B9",badgeRim:"#C95236",wallBase:"#A84836",wallHighlight:"#CC6B4E",wallMortar:"#5C261D"},water:{id:"water",labelCs:"Voda",labelEn:"Water",elementTitleCs:"Živel vody",playerColorKey:"blue",wash:"#3A7CA5",washLight:"#7BB6D9",washDeep:"#1F4B6E",ink:"#1A4563",tint:"#ECF4F8",border:"#8CBBD6",ring:"#C4DFEE",badgeRim:"#3B7BA3",wallBase:"#426F8C",wallHighlight:"#6797B5",wallMortar:"#244154"},earth:{id:"earth",labelCs:"Země",labelEn:"Earth",elementTitleCs:"Živel přírody",playerColorKey:"green",wash:"#42824E",washLight:"#7DB46C",washDeep:"#25522F",ink:"#1F4B2A",tint:"#EEF5EC",border:"#8EC28E",ring:"#C5E2C3",badgeRim:"#43824F",wallBase:"#4A754D",wallHighlight:"#6F9C6E",wallMortar:"#2B472E"},air:{id:"air",labelCs:"Vzduch",labelEn:"Air",elementTitleCs:"Živel větru",playerColorKey:"yellow",wash:"#D1942E",washLight:"#F2CE74",washDeep:"#7D5312",ink:"#6F480D",tint:"#FCF6E3",border:"#E4BF70",ring:"#F5E0A8",badgeRim:"#C98C28",wallBase:"#B88B42",wallHighlight:"#D9AE62",wallMortar:"#66491E"},neutral:{id:"neutral",labelCs:"Neutrální",labelEn:"Neutral",elementTitleCs:"Sdílený prvek",playerColorKey:"shared",wash:"#6E5D50",washLight:"#A69483",washDeep:"#3E3129",ink:"#3D3027",tint:"#F3EDE2",border:"#C5B69E",ring:"#DFD5C5",badgeRim:"#A68452",wallBase:"#695E54",wallHighlight:"#8D8074",wallMortar:"#3D342D"}},Z={fire:"fire",red:"fire",ohen:"fire",oheň:"fire",water:"water",blue:"water",voda:"water",earth:"earth",sprout:"earth",green:"earth",zeme:"earth",země:"earth",priroda:"earth",příroda:"earth",air:"air",wind:"air",yellow:"air",vzduch:"air",vitr:"air",vítr:"air",neutral:"neutral",shared:"neutral",base:"neutral",neutralni:"neutral",neutrální:"neutral"};function M(t){const e=t.trim().toLowerCase();return Z[e]??"neutral"}function E(t){return $[M(t)]}let x=0;function G(t="mag"){return x+=1,`${t}-${x}-`}function u(t,e){const s=e.replace(/[^a-zA-Z0-9_-]/g,"");if(!s)return t;const r=new Set,o=/\bid=["']([^"']+)["']/g;let n;for(;(n=o.exec(t))!==null;)r.add(n[1]);if(r.size===0)return t;let i=t;for(const l of r){const a=l.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),c=`${s}${l}`;i=i.replace(new RegExp(`(\\bid=["'])${a}(["'])`,"g"),`$1${c}$2`).replace(new RegExp(`url\\(#${a}\\)`,"g"),`url(#${c})`).replace(new RegExp(`((?:xlink:)?href=["']#)${a}(["'])`,"g"),`$1${c}$2`)}return i}function S(t){const e=t.match(/\bviewBox=["']([^"']+)["']/i),s=e?e[1]:"0 0 100 100",r=t.indexOf(">"),o=t.lastIndexOf("</svg>"),n=r>=0&&o>r?t.slice(r+1,o):t,i=[],l=n.replace(/<defs\b[^>]*>([\s\S]*?)<\/defs>/gi,(a,c)=>(i.push(c.trim()),"")).trim();return{viewBox:s,defsContent:i.filter(Boolean).join(`
`),bodyContent:l}}function D(t){const e=t.trim().replace(/\s+/g," ");return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}function j(t,e){return t.replace(/<svg\b([^>]*)>/i,(s,r)=>{let o=r;const n=(i,l)=>{if(l===void 0)return;const a=new RegExp(`\\s+${i}=["'][^"']*["']`,"i");o=a.test(o)?o.replace(a,` ${i}="${l}"`):`${o} ${i}="${l}"`};return e.width!==void 0&&n("width",String(e.width)),e.height!==void 0&&n("height",String(e.height)),e.className&&n("class",e.className),e.ariaLabel&&(n("role","img"),n("aria-label",e.ariaLabel.replace(/"/g,"&quot;"))),e.ariaHidden&&n("aria-hidden","true"),`<svg${o}>`})}function m(t,e,s,r,o){const n=[],i=Math.PI*2/o;for(let l=0;l<o;l++){const a=l*i-Math.PI/2,c=a+i/2,p=a+i,h=t+Math.cos(a)*r,y=e+Math.sin(a)*r,w=t+Math.cos(c)*s,v=e+Math.sin(c)*s,B=t+Math.cos(p)*r,b=e+Math.sin(p)*r;l===0&&n.push(`M ${h.toFixed(2)},${y.toFixed(2)}`),n.push(`Q ${w.toFixed(2)},${v.toFixed(2)} ${B.toFixed(2)},${b.toFixed(2)}`)}return n.push("Z"),n.join(" ")}function A(t,e,s){const r=E(e),o=g.primary,n=g.secondary,i=d.brass,l=d.brassLight,a=`${s}badge-paper`,c=`${s}badge-face`,p=`${s}badge-rim`,h=`
    <filter id="${a}" x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="11" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.35" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  `;if(t==="parchment")return{defaultScale:.76,defs:`
        ${h}
        <radialGradient id="${c}" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${d.highlight}" />
          <stop offset="68%" stop-color="${d.base}" />
          <stop offset="100%" stop-color="${d.edge}" />
        </radialGradient>
      `,backdrop:`
        <circle cx="50" cy="51.2" r="45.5" fill="${o}" opacity="0.16" />
        <circle cx="50" cy="50" r="45.5" fill="url(#${c})" filter="url(#${a})" />
        <circle cx="50" cy="50" r="45.5" fill="none" stroke="${o}" stroke-width="2.3" />
        <circle cx="50" cy="50" r="41.2" fill="none" stroke="${i}" stroke-width="1.2" opacity="0.75" />
      `};if(t==="parchment-ring")return{defaultScale:.71,defs:`
        ${h}
        <radialGradient id="${c}" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${d.highlight}" />
          <stop offset="72%" stop-color="${d.base}" />
          <stop offset="100%" stop-color="${d.edge}" />
        </radialGradient>
        <linearGradient id="${p}" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="${r.washLight}" />
          <stop offset="55%" stop-color="${r.wash}" />
          <stop offset="100%" stop-color="${r.washDeep}" />
        </linearGradient>
      `,backdrop:`
        <circle cx="50" cy="51.2" r="46" fill="${o}" opacity="0.18" />
        <circle cx="50" cy="50" r="46" fill="url(#${p})" filter="url(#${a})" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="${o}" stroke-width="2.2" />
        <circle cx="50" cy="50" r="39.2" fill="url(#${c})" filter="url(#${a})" />
        <circle cx="50" cy="50" r="39.2" fill="none" stroke="${o}" stroke-width="1.6" />
        <circle cx="50" cy="50" r="36.4" fill="none" stroke="${i}" stroke-width="0.9" opacity="0.55" />
      `};if(t==="tinted-wash")return{defaultScale:.76,defs:`
        ${h}
        <radialGradient id="${c}" cx="40%" cy="32%" r="68%">
          <stop offset="0%" stop-color="${d.highlight}" />
          <stop offset="58%" stop-color="${r.tint}" />
          <stop offset="100%" stop-color="${r.ring}" />
        </radialGradient>
      `,backdrop:`
        <circle cx="50" cy="51.2" r="45.5" fill="${o}" opacity="0.16" />
        <circle cx="50" cy="50" r="45.5" fill="url(#${c})" filter="url(#${a})" />
        <circle cx="50" cy="50" r="44.2" fill="none" stroke="${r.wash}" stroke-width="2.2" opacity="0.55" />
        <circle cx="50" cy="50" r="45.5" fill="none" stroke="${o}" stroke-width="2.2" />
      `};const y=m(50,50,48.2,43.2,16),w=m(50,51.3,48.2,43.2,16);return{defaultScale:.68,defs:`
      ${h}
      <radialGradient id="${c}" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="${d.highlight}" />
        <stop offset="72%" stop-color="${d.base}" />
        <stop offset="100%" stop-color="${d.edge}" />
      </radialGradient>
      <linearGradient id="${p}" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="${e==="neutral"?l:r.washLight}" />
        <stop offset="55%" stop-color="${e==="neutral"?i:r.wash}" />
        <stop offset="100%" stop-color="${e==="neutral"?d.brassDark:r.washDeep}" />
      </linearGradient>
    `,backdrop:`
      <path d="${w}" fill="${o}" opacity="0.18" />
      <path d="${y}" fill="url(#${p})" filter="url(#${a})" stroke="${o}" stroke-width="2" stroke-linejoin="round" />
      <circle cx="50" cy="50" r="37.2" fill="url(#${c})" stroke="${n}" stroke-width="1.6" />
      <circle cx="50" cy="50" r="34.5" fill="none" stroke="${i}" stroke-width="0.9" opacity="0.6" />
    `}}function L(t,e={}){const s=e.badge??"bare",r=e.idPrefix??"";if(s==="bare")return r?u(t,r):t;const o=E(e.element??"neutral").id,n=u(t,`${r}ic-`),i=S(n),l=A(s,o,`${r}bg-`),a=e.innerScale??l.defaultScale;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    ${l.defs.trim()}
    ${i.defsContent}
  </defs>
  ${l.backdrop.trim()}
  <g transform="translate(50 50) scale(${a}) translate(-50 -50)">
    ${i.bodyContent}
  </g>
</svg>`}const N={"cauldron-air":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-ca-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="81" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-ca-v1-pot" cx="38%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8A786A" />
      <stop offset="55%" stop-color="#594A40" />
      <stop offset="100%" stop-color="#382B24" />
    </radialGradient>
    <linearGradient id="grad-ca-v1-wind" x1="25%" y1="10%" x2="75%" y2="50%">
      <stop offset="0%" stop-color="#FCF6E3" />
      <stop offset="48%" stop-color="#F2CE74" />
      <stop offset="100%" stop-color="#D1942E" />
    </linearGradient>
  </defs>
  <!-- Swirling tornado rising from cauldron -->
  <path d="M29 17 C29 11 40 9 52 9 C65 9 72 14 70 20 C68 25 57 26 44 26 M34 29 C38 33 48 34 59 33 C65 32 67 27 62 24 M40 37 C44 40 54 40 59 38 M25 49 C20 69 31 85 50 85 C69 85 80 69 75 49 Z M21 44 H79 M34 79 L29 89 M66 79 L71 89" stroke="#FCF6E8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-ca-v1)">
    <path d="M28 17 C31 10 43 9 54 9 C66 10 72 15 69 21 C66 26 60 30 57 36 L52 44 H45 C44 37 39 32 34 27 C30 23 26 21 28 17 Z" fill="url(#grad-ca-v1-wind)" opacity="0.92" />
    <path d="M26 50 C20 69 31 85 50 85 C69 85 80 69 74 50 Z" fill="url(#grad-ca-v1-pot)" />
    <path d="M33 58 C31 66 35 74 42 78" stroke="#A69483" stroke-width="3" stroke-linecap="round" opacity="0.55" />
    <!-- Mini tornado crest on belly -->
    <path d="M42 62 C44 59 56 59 58 62 C56 65 44 65 42 62 Z M44 67 H55 M46 72 H52" fill="#F2CE74" />
    <rect x="22" y="44" width="56" height="8" rx="4" fill="#B88A48" />
  </g>
  <path d="M34 79 L29 89 M66 79 L71 89" stroke="#382419" stroke-width="4.2" stroke-linecap="round" />
  <path d="M26 51 C21 69 31 85 50 85 C69 85 79 69 74 51" stroke="#382419" stroke-width="2.6" stroke-linejoin="round" />
  <rect x="22" y="44" width="56" height="8" rx="4" stroke="#382419" stroke-width="2.5" />
  <!-- Swirling ink tornado ribbons -->
  <path d="M29 17 C29 11 40 9 52 9 C65 9 72 14 70 20 C68 25 57 26 44 26 C36 26 32 22 34 18 C36 15 46 14 55 15" stroke="#382419" stroke-width="2.2" stroke-linecap="round" />
  <path d="M34 29 C38 33 48 34 59 33 C65 32 67 27 62 24" stroke="#382419" stroke-width="2.2" stroke-linecap="round" />
  <path d="M40 37 C45 40 53 40 59 38 C56 41 53 43 50 44" stroke="#382419" stroke-width="2.1" stroke-linecap="round" />
  <!-- Belly crest ink -->
  <path d="M42 61 C45 59 55 59 58 61 C56 64 44 64 42 61 M44 67 C48 68 53 68 56 66 M46 72 C49 73 52 73 53 71" stroke="#F2CE74" stroke-width="2.1" stroke-linecap="round" />
</svg>`,"cauldron-earth":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-ce-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="71" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-ce-v1-pot" cx="38%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8A786A" />
      <stop offset="55%" stop-color="#594A40" />
      <stop offset="100%" stop-color="#382B24" />
    </radialGradient>
    <linearGradient id="grad-ce-v1-leaf" x1="20%" y1="20%" x2="80%" y2="85%">
      <stop offset="0%" stop-color="#CBE0B4" />
      <stop offset="50%" stop-color="#7DB46C" />
      <stop offset="100%" stop-color="#42824E" />
    </linearGradient>
  </defs>
  <path d="M50 44 L50 20 M50 36 C36 36 28 27 28 16 C40 16 48 24 50 36 Z M50 30 C64 30 72 21 72 10 C60 10 52 18 50 30 Z M25 49 C20 69 31 85 50 85 C69 85 80 69 75 49 Z M21 44 H79 M34 79 L29 89 M66 79 L71 89" stroke="#FCF6E8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-ce-v1)">
    <path d="M50 36 C36 36 28 27 28 16 C40 16 48 24 50 36 Z" fill="url(#grad-ce-v1-leaf)" />
    <path d="M50 30 C64 30 72 21 72 10 C60 10 52 18 50 30 Z" fill="#42824E" />
    <path d="M26 50 C20 69 31 85 50 85 C69 85 80 69 74 50 Z" fill="url(#grad-ce-v1-pot)" />
    <path d="M33 58 C31 66 35 74 42 78" stroke="#A69483" stroke-width="3" stroke-linecap="round" opacity="0.55" />
    <!-- Sprout/leaf emblem on pot front -->
    <path d="M50 75 V64 M50 70 C44 70 40 66 40 61 C45 61 49 65 50 70 Z M50 67 C56 67 60 63 60 58 C55 58 51 62 50 67 Z" fill="#7DB46C" />
    <rect x="22" y="44" width="56" height="8" rx="4" fill="#B88A48" />
  </g>
  <path d="M34 79 L29 89 M66 79 L71 89" stroke="#382419" stroke-width="4.2" stroke-linecap="round" />
  <path d="M26 51 C21 69 31 85 50 85 C69 85 79 69 74 51" stroke="#382419" stroke-width="2.6" stroke-linejoin="round" />
  <rect x="22" y="44" width="56" height="8" rx="4" stroke="#382419" stroke-width="2.5" />
  <path d="M50 44 V19" stroke="#382419" stroke-width="2.8" stroke-linecap="round" />
  <path d="M50 36 C36 36 28 27 28 16 C40 16 48 24 50 36 Z" stroke="#382419" stroke-width="2.3" stroke-linejoin="round" />
  <path d="M50 30 C64 30 72 21 72 10 C60 10 52 18 50 30 Z" stroke="#382419" stroke-width="2.3" stroke-linejoin="round" />
  <path d="M50 75 V64 M50 70 C44 70 40 66 40 61 C45 61 49 65 50 70 Z M50 67 C56 67 60 63 60 58 C55 58 51 62 50 67 Z" stroke="#382419" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" />
</svg>`,"cauldron-fire":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-cf-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="51" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-cf-v1-pot" cx="38%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8A786A" />
      <stop offset="55%" stop-color="#594A40" />
      <stop offset="100%" stop-color="#382B24" />
    </radialGradient>
    <radialGradient id="grad-cf-v1-flame" cx="50%" cy="68%" r="55%">
      <stop offset="0%" stop-color="#FCF6E8" />
      <stop offset="45%" stop-color="#F09B4B" />
      <stop offset="100%" stop-color="#D15134" />
    </radialGradient>
  </defs>
  <path d="M51 11 C59 21 65 29 63 40 C62 45 58 48 50 48 C41 48 36 43 37 36 C37 30 41 26 44 22 C44 26 46 29 48 29 C47 22 48 16 51 11 Z M25 49 C20 69 31 85 50 85 C69 85 80 69 75 49 Z M21 44 H79 M34 79 L29 89 M66 79 L71 89" stroke="#FCF6E8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-cf-v1)">
    <!-- Flame rising from cauldron -->
    <path d="M51 11 C59 21 65 29 63 40 C62 46 57 49 50 49 C41 49 36 44 37 36 C37 30 41 26 44 22 C44 26 46 29 48 29 C47 22 48 16 51 11 Z" fill="url(#grad-cf-v1-flame)" />
    <path d="M50 26 C54 31 56 36 55 41 C54 44 52 46 49 46 C46 46 44 43 44 39 C44 36 46 33 48 31 L49 35 Z" fill="#FCF6E8" opacity="0.82" />
    <circle cx="69" cy="22" r="2.2" fill="#F09B4B" />
    <!-- Pot -->
    <path d="M26 50 C20 69 31 85 50 85 C69 85 80 69 74 50 Z" fill="url(#grad-cf-v1-pot)" />
    <path d="M33 58 C31 66 35 74 42 78" stroke="#A69483" stroke-width="3" stroke-linecap="round" opacity="0.55" />
    <!-- Glowing ember mark on belly -->
    <path d="M50 58 C54 62 56 66 55 70 C54 73 52 75 50 75 C47 75 45 73 45 70 C45 66 47 62 50 58 Z" fill="#D15134" opacity="0.9" />
    <rect x="22" y="44" width="56" height="8" rx="4" fill="#B88A48" />
  </g>
  <path d="M34 79 L29 89 M66 79 L71 89" stroke="#382419" stroke-width="4.2" stroke-linecap="round" />
  <path d="M26 51 C21 69 31 85 50 85 C69 85 79 69 74 51" stroke="#382419" stroke-width="2.6" stroke-linejoin="round" />
  <rect x="22" y="44" width="56" height="8" rx="4" stroke="#382419" stroke-width="2.5" />
  <path d="M51 11 C59 21 65 29 63 40 C62 43 60 44 59 44 M40 44 C38 42 36 39 37 36 C37 30 41 26 44 22 C44 26 46 29 48 29 C47 22 48 16 51 11" stroke="#382419" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M50 58 C54 62 56 66 55 70 C54 73 52 75 50 75 C47 75 45 73 45 70 C45 66 47 62 50 58 Z" stroke="#382419" stroke-width="1.6" stroke-linejoin="round" />
  <circle cx="69" cy="22" r="2.2" stroke="#382419" stroke-width="1.4" />
</svg>`,"cauldron-neutral":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-cn-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="41" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-cn-v1-pot" cx="38%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8A786A" />
      <stop offset="55%" stop-color="#594A40" />
      <stop offset="100%" stop-color="#382B24" />
    </radialGradient>
    <linearGradient id="grad-cn-v1-rim" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#E2B55E" />
      <stop offset="55%" stop-color="#B88A48" />
      <stop offset="100%" stop-color="#6E4E24" />
    </linearGradient>
  </defs>
  <!-- Halo -->
  <path d="M25 46 C20 68 30 84 50 84 C70 84 80 68 75 46 Z M21 43 H79 M34 78 L29 89 M66 78 L71 89 M42 36 C37 28 45 20 49 14 M57 38 C53 30 61 23 63 16" stroke="#FCF6E8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-cn-v1)">
    <!-- Cozy steam curls -->
    <path d="M40 37 C36 28 43 21 48 15 C49 23 44 29 45 36 Z" fill="#F2E2BF" opacity="0.85" />
    <path d="M56 38 C53 29 59 23 63 17 C64 24 60 31 61 38 Z" fill="#E6CEA0" opacity="0.8" />
    <!-- Cauldron body -->
    <path d="M26 47 C20 68 31 84 50 84 C69 84 80 68 74 47 Z" fill="url(#grad-cn-v1-pot)" />
    <path d="M33 56 C31 65 35 74 42 78" stroke="#A69483" stroke-width="3.2" stroke-linecap="round" opacity="0.55" />
    <!-- Brass rim -->
    <rect x="22" y="41" width="56" height="8.5" rx="4.25" fill="url(#grad-cn-v1-rim)" />
  </g>
  <!-- Ink -->
  <path d="M34 78 L29 89 M66 78 L71 89" stroke="#382419" stroke-width="4.2" stroke-linecap="round" />
  <path d="M26 49 C21 68 31 84 50 84 C69 84 79 68 74 49" stroke="#382419" stroke-width="2.6" stroke-linejoin="round" />
  <rect x="22" y="41" width="56" height="8.5" rx="4.25" stroke="#382419" stroke-width="2.5" />
  <!-- Side lug handles -->
  <path d="M23 53 C17 53 16 61 23 62 M77 53 C83 53 84 61 77 62" stroke="#382419" stroke-width="2.4" stroke-linecap="round" />
  <!-- Steam wisps -->
  <path d="M41 36 C36 28 43 21 48 14" stroke="#5C402E" stroke-width="2.1" stroke-linecap="round" />
  <path d="M57 37 C53 29 60 22 63 16" stroke="#5C402E" stroke-width="2.1" stroke-linecap="round" />
  <circle cx="50" cy="28" r="2.2" fill="#F8EED8" stroke="#5C402E" stroke-width="1.3" />
</svg>`,"cauldron-water":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-cw-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="61" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-cw-v1-pot" cx="38%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8A786A" />
      <stop offset="55%" stop-color="#594A40" />
      <stop offset="100%" stop-color="#382B24" />
    </radialGradient>
    <radialGradient id="grad-cw-v1-drop" cx="40%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#D6EAF2" />
      <stop offset="45%" stop-color="#7BB6D9" />
      <stop offset="100%" stop-color="#285C82" />
    </radialGradient>
  </defs>
  <path d="M50 11 C58 22 64 31 64 39 C64 46 58 51 50 51 C42 51 36 46 36 39 C36 31 42 22 50 11 Z M25 49 C20 69 31 85 50 85 C69 85 80 69 75 49 Z M21 44 H79 M34 79 L29 89 M66 79 L71 89" stroke="#FCF6E8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-cw-v1)">
    <path d="M50 11 C58 22 64 31 64 39 C64 45 58 49 50 49 C42 49 36 45 36 39 C36 31 42 22 50 11 Z" fill="url(#grad-cw-v1-drop)" />
    <path d="M43 34 C42 39 44 43 48 45" stroke="#FCF6E8" stroke-width="2.4" stroke-linecap="round" opacity="0.85" />
    <circle cx="32" cy="31" r="3" fill="#7BB6D9" />
    <circle cx="69" cy="29" r="2.6" fill="#7BB6D9" />
    <path d="M26 50 C20 69 31 85 50 85 C69 85 80 69 74 50 Z" fill="url(#grad-cw-v1-pot)" />
    <path d="M33 58 C31 66 35 74 42 78" stroke="#A69483" stroke-width="3" stroke-linecap="round" opacity="0.55" />
    <path d="M50 58 C54 63 56 67 56 70 C56 73 53 76 50 76 C47 76 44 73 44 70 C44 67 46 63 50 58 Z" fill="#3A7CA5" opacity="0.92" />
    <rect x="22" y="44" width="56" height="8" rx="4" fill="#B88A48" />
  </g>
  <path d="M34 79 L29 89 M66 79 L71 89" stroke="#382419" stroke-width="4.2" stroke-linecap="round" />
  <path d="M26 51 C21 69 31 85 50 85 C69 85 79 69 74 51" stroke="#382419" stroke-width="2.6" stroke-linejoin="round" />
  <rect x="22" y="44" width="56" height="8" rx="4" stroke="#382419" stroke-width="2.5" />
  <path d="M38 44 C37 42 36 40 36 38 C36 31 42 22 50 11 C58 22 64 31 64 38 C64 40 63 42 62 44" stroke="#382419" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="32" cy="31" r="3" stroke="#382419" stroke-width="1.5" />
  <circle cx="69" cy="29" r="2.6" stroke="#382419" stroke-width="1.5" />
  <path d="M50 58 C54 63 56 67 56 70 C56 73 53 76 50 76 C47 76 44 73 44 70 C44 67 46 63 50 58 Z" stroke="#382419" stroke-width="1.6" stroke-linejoin="round" />
</svg>`,"element-air":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-air-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="9" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <linearGradient id="grad-air-v1" x1="20%" y1="15%" x2="75%" y2="88%">
      <stop offset="0%" stop-color="#FCF6E3" />
      <stop offset="48%" stop-color="#F2CE74" />
      <stop offset="100%" stop-color="#D1942E" />
    </linearGradient>
  </defs>
  <!-- Halo -->
  <path d="M21 27 C21 18 35 14 54 15 C73 16 82 24 80 32 C77 41 62 43 44 43 C29 43 23 36 27 29 M28 45 C32 52 46 54 63 52 C72 51 74 44 68 40 M35 58 C41 63 54 64 62 61 C67 59 66 54 60 52 M43 70 C48 73 57 73 60 70 M49 78 C51 82 49 85 45 87" stroke="#FCF6E8" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <!-- Watercolor tornado body wash -->
  <g filter="url(#wc-air-v1)">
    <path d="M20 27 C24 16 42 14 58 15 C75 16 82 24 78 33 C74 41 66 43 66 47 C66 51 61 58 59 62 C57 67 54 74 51 80 C49 84 46 87 44 87 C46 82 45 77 41 71 C37 65 32 57 30 49 C28 41 18 35 20 27 Z" fill="url(#grad-air-v1)" opacity="0.88" />
    <ellipse cx="50" cy="26" rx="22" ry="7" fill="#FCF6E8" opacity="0.52" />
    <path d="M33 49 C44 53 56 52 63 48 C58 55 46 57 36 54 Z" fill="#FCF6E8" opacity="0.55" />
    <circle cx="78" cy="46" r="2.3" fill="#F2CE74" />
    <circle cx="22" cy="52" r="2" fill="#F2CE74" />
  </g>
  <!-- Swirling sepia ink ribbons -->
  <path d="M21 27 C21 18 35 14 54 15 C73 16 82 24 80 32 C77 41 62 43 44 43 C31 43 24 37 26 30 C28 24 41 21 56 22 C67 23 73 27 71 32" stroke="#382419" stroke-width="2.5" stroke-linecap="round" />
  <path d="M28 46 C33 52 47 54 63 52 C71 51 74 44 69 40" stroke="#382419" stroke-width="2.5" stroke-linecap="round" />
  <path d="M35 58 C42 63 54 64 62 61 C66 59 66 55 61 53" stroke="#382419" stroke-width="2.4" stroke-linecap="round" />
  <path d="M42 70 C48 73 56 73 59 70 C61 68 60 65 56 64" stroke="#382419" stroke-width="2.2" stroke-linecap="round" />
  <path d="M47 78 C51 81 50 85 45 87" stroke="#382419" stroke-width="2.2" stroke-linecap="round" />
  <path d="M20 40 C22 44 25 46 28 47 M73 54 C76 52 78 50 79 47" stroke="#7D5312" stroke-width="1.5" stroke-linecap="round" opacity="0.7" />
</svg>`,"element-earth":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-earth-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="5" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <linearGradient id="grad-earth-v1-l" x1="15%" y1="30%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#CBE0B4" />
      <stop offset="45%" stop-color="#7DB46C" />
      <stop offset="100%" stop-color="#42824E" />
    </linearGradient>
    <linearGradient id="grad-earth-v1-r" x1="85%" y1="20%" x2="20%" y2="85%">
      <stop offset="0%" stop-color="#7DB46C" />
      <stop offset="55%" stop-color="#42824E" />
      <stop offset="100%" stop-color="#25522F" />
    </linearGradient>
  </defs>
  <!-- Halo -->
  <path d="M50 83 L50 38 M50 56 C32 56 20 44 20 28 C37 28 48 39 50 56 Z M50 46 C68 46 80 34 80 18 C63 18 52 29 50 46 Z M32 83 Q50 77 68 83" stroke="#FCF6E8" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-earth-v1)">
    <ellipse cx="50" cy="83" rx="19" ry="4.5" fill="#8B674B" opacity="0.45" />
    <path d="M50 56 C32 56 20 44 20 28 C37 28 48 39 50 56 Z" fill="url(#grad-earth-v1-l)" />
    <path d="M50 46 C68 46 80 34 80 18 C63 18 52 29 50 46 Z" fill="url(#grad-earth-v1-r)" />
    <path d="M27 33 C36 33 43 38 46 47" stroke="#FCF6E8" stroke-width="2.2" stroke-linecap="round" opacity="0.6" />
    <path d="M73 23 C64 24 58 29 55 37" stroke="#CBE0B4" stroke-width="2" stroke-linecap="round" opacity="0.7" />
  </g>
  <!-- Ink -->
  <path d="M50 83 C50 66 49 51 50 34" stroke="#382419" stroke-width="3.2" stroke-linecap="round" />
  <path d="M50 56 C32 56 20 44 20 28 C37 28 48 39 50 56 Z" stroke="#382419" stroke-width="2.5" stroke-linejoin="round" />
  <path d="M50 46 C68 46 80 34 80 18 C63 18 52 29 50 46 Z" stroke="#382419" stroke-width="2.5" stroke-linejoin="round" />
  <path d="M47 52 C40 46 33 40 27 35 M53 42 C60 36 67 30 73 25" stroke="#5C402E" stroke-width="1.5" stroke-linecap="round" opacity="0.7" />
  <path d="M32 83 Q50 77 68 83" stroke="#382419" stroke-width="2.5" stroke-linecap="round" />
</svg>`,"element-fire":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-fire-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-fire-v1-outer" cx="46%" cy="62%" r="58%">
      <stop offset="0%" stop-color="#F09B4B" />
      <stop offset="55%" stop-color="#D15134" />
      <stop offset="100%" stop-color="#872B1A" />
    </radialGradient>
    <radialGradient id="grad-fire-v1-core" cx="50%" cy="68%" r="48%">
      <stop offset="0%" stop-color="#FCF6E8" />
      <stop offset="55%" stop-color="#F5C469" />
      <stop offset="100%" stop-color="#E57A3C" />
    </radialGradient>
  </defs>
  <!-- Subtle warm halo for dark-background legibility -->
  <path d="M51 12 C60 27 74 39 73 59 C72 76 61 87 49 87 C35 87 25 75 26 58 C27 45 34 37 40 30 C40 38 43 42 46 43 C44 31 46 21 51 12 Z" stroke="#FCF6E8" stroke-width="5.2" stroke-linejoin="round" opacity="0.72" />
  <!-- Watercolor paint washes -->
  <g filter="url(#wc-fire-v1)">
    <path d="M51 12 C60 27 74 39 73 59 C72 76 61 87 49 87 C35 87 25 75 26 58 C27 45 34 37 40 30 C40 38 43 42 46 43 C44 31 46 21 51 12 Z" fill="url(#grad-fire-v1-outer)" />
    <path d="M47 28 C58 39 67 49 65 65 C64 76 57 83 49 83 C40 83 34 76 34 65 C34 55 40 48 44 43 C45 48 47 50 49 51 C47 43 47 36 47 28 Z" fill="#E8723E" opacity="0.48" />
    <path d="M51 43 C58 52 61 60 59 70 C58 77 54 81 49 81 C43 81 39 76 39 69 C39 61 43 55 47 50 C48 55 49 57 51 57 C50 52 50 48 51 43 Z" fill="url(#grad-fire-v1-core)" />
    <circle cx="71" cy="28" r="2.8" fill="#F09B4B" />
    <circle cx="31" cy="24" r="2.2" fill="#F09B4B" opacity="0.85" />
  </g>
  <!-- Crisp sepia ink linework -->
  <path d="M51 12 C60 27 74 39 73 59 C72 76 61 87 49 87 C35 87 25 75 26 58 C27 45 34 37 40 30 C40 38 43 42 46 43 C44 31 46 21 51 12 Z" stroke="#382419" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M51 45 C57 54 59 61 58 69 C57 75 53 79 49 79 C44 79 41 75 41 69 C41 62 44 57 47 53" stroke="#5C402E" stroke-width="1.5" stroke-linecap="round" opacity="0.6" />
  <circle cx="71" cy="28" r="2.8" stroke="#382419" stroke-width="1.7" />
  <circle cx="31" cy="24" r="2.1" stroke="#382419" stroke-width="1.5" opacity="0.85" />
</svg>`,"element-water":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-water-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.9" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-water-v1" cx="38%" cy="42%" r="62%">
      <stop offset="0%" stop-color="#D6EAF2" />
      <stop offset="35%" stop-color="#7BB6D9" />
      <stop offset="78%" stop-color="#3A7CA5" />
      <stop offset="100%" stop-color="#1F4B6E" />
    </radialGradient>
  </defs>
  <path d="M50 13 C63 32 75 47 75 63 C75 77 64 87 50 87 C36 87 25 77 25 63 C25 47 37 32 50 13 Z" stroke="#FCF6E8" stroke-width="5.2" stroke-linejoin="round" opacity="0.72" />
  <g filter="url(#wc-water-v1)">
    <path d="M50 13 C63 32 75 47 75 63 C75 77 64 87 50 87 C36 87 25 77 25 63 C25 47 37 32 50 13 Z" fill="url(#grad-water-v1)" />
    <path d="M31 64 C33 74 42 82 54 82 C64 82 70 75 72 67 C65 72 56 73 48 69 C40 65 35 61 31 64 Z" fill="#1F4B6E" opacity="0.32" />
    <path d="M38 52 C35 62 39 73 48 76" stroke="#FCF6E8" stroke-width="4.2" stroke-linecap="round" opacity="0.82" />
    <circle cx="42" cy="43" r="3.4" fill="#FCF6E8" opacity="0.88" />
  </g>
  <path d="M50 13 C63 32 75 47 75 63 C75 77 64 87 50 87 C36 87 25 77 25 63 C25 47 37 32 50 13 Z" stroke="#382419" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M39 54 C37 63 40 72 47 75" stroke="#5C402E" stroke-width="1.2" stroke-linecap="round" opacity="0.35" />
</svg>`,lock:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-lk-v1" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="141" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <linearGradient id="grad-lk-v1-brass" x1="20%" y1="15%" x2="80%" y2="85%">
      <stop offset="0%" stop-color="#F2CE74" />
      <stop offset="50%" stop-color="#C79647" />
      <stop offset="100%" stop-color="#7A5623" />
    </linearGradient>
    <linearGradient id="grad-lk-v1-iron" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#A69483" />
      <stop offset="100%" stop-color="#594A40" />
    </linearGradient>
  </defs>
  <path d="M32 47 V32 A18 18 0 0 1 68 32 V47" stroke="#FCF6E8" stroke-width="11" stroke-linecap="round" opacity="0.65" />
  <rect x="21" y="45" width="58" height="43" rx="9" stroke="#FCF6E8" stroke-width="5.6" stroke-linejoin="round" opacity="0.65" />
  <g filter="url(#wc-lk-v1)">
    <!-- Forged iron shackle -->
    <path d="M32 47 V32 A18 18 0 0 1 68 32 V47" stroke="url(#grad-lk-v1-iron)" stroke-width="9" stroke-linecap="round" />
    <!-- Warm brass lock body -->
    <rect x="21" y="45" width="58" height="43" rx="9" fill="url(#grad-lk-v1-brass)" />
    <path d="M26 52 H74" stroke="#FCF7EB" stroke-width="2.4" stroke-linecap="round" opacity="0.55" />
    <!-- Classic keyhole -->
    <circle cx="50" cy="63" r="6" fill="#382419" />
    <path d="M47 66 L45 78 H55 L53 66 Z" fill="#382419" />
  </g>
  <path d="M29 45 V32 A21 21 0 0 1 71 32 V45" stroke="#382419" stroke-width="2.6" stroke-linecap="round" />
  <path d="M36 45 V32 A14 14 0 0 1 64 32 V45" stroke="#382419" stroke-width="2.4" stroke-linecap="round" />
  <rect x="21" y="45" width="58" height="43" rx="9" stroke="#382419" stroke-width="2.8" />
  <circle cx="29" cy="53" r="1.8" fill="#5C402E" />
  <circle cx="71" cy="53" r="1.8" fill="#5C402E" />
  <circle cx="29" cy="80" r="1.8" fill="#5C402E" />
  <circle cx="71" cy="80" r="1.8" fill="#5C402E" />
</svg>`,"portal-air":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-pa-v8d" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="535" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-pa-v8d-core" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FCF7EB" />
      <stop offset="30%" stop-color="#F2CE74" />
      <stop offset="68%" stop-color="#D1942E" />
      <stop offset="100%" stop-color="#523707" />
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="40" stroke="#FCF6E8" stroke-width="5.2" opacity="0.62" />
  <g filter="url(#wc-pa-v8d)">
    <circle cx="50" cy="50" r="39.5" fill="#593F17" />
    <circle cx="50" cy="50" r="34.5" fill="url(#grad-pa-v8d-core)" />
    <g fill="#B88B42">
      <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
      <ellipse cx="83" cy="27" rx="3" ry="2.2" transform="rotate(62 83 27)" />
      <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
      <ellipse cx="72" cy="84" rx="2.8" ry="2.1" transform="rotate(-22 72 84)" />
      <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
      <ellipse cx="17" cy="72" rx="2.9" ry="2" transform="rotate(68 17 72)" />
      <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
      <ellipse cx="29" cy="15" rx="2.8" ry="2" transform="rotate(-18 29 15)" />
    </g>
    <circle cx="50" cy="50" r="29.5" stroke="#F2CE74" stroke-width="1.8" stroke-dasharray="16 9 7 11" opacity="0.85" />
    <circle cx="50" cy="50" r="23.5" stroke="#FCF7EB" stroke-width="2.1" stroke-dasharray="14 7 9 8" stroke-dashoffset="10" opacity="0.88" />
    <circle cx="50" cy="50" r="17" stroke="#F2CE74" stroke-width="2.3" stroke-dasharray="11 5 6 7" stroke-dashoffset="4" opacity="0.92" />
    <circle cx="50" cy="50" r="11" stroke="#FCF7EB" stroke-width="2.4" stroke-dasharray="8 4" opacity="0.96" />
    <circle cx="50" cy="50" r="7.2" fill="#FCF7EB" />
  </g>
  <circle cx="50" cy="50" r="39.5" stroke="#382419" stroke-width="2.2" />
  <circle cx="50" cy="50" r="34.5" stroke="#382419" stroke-width="1.9" />
  <g stroke="#382419" stroke-width="1.5">
    <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
    <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
    <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
    <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
  </g>
  <g>
    <g>
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" fill="#F2CE74" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M43.6 6.8 H56 M46.1 10.1 H53.9 M48.6 13.3 H51.8" stroke="#382419" stroke-width="1.5" stroke-linecap="round" />
    </g>
    <g transform="rotate(90 50 50)">
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" fill="#F2CE74" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M43.6 6.8 H56 M46.1 10.1 H53.9 M48.6 13.3 H51.8" stroke="#382419" stroke-width="1.5" stroke-linecap="round" />
    </g>
    <g transform="rotate(180 50 50)">
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" fill="#F2CE74" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M43.6 6.8 H56 M46.1 10.1 H53.9 M48.6 13.3 H51.8" stroke="#382419" stroke-width="1.5" stroke-linecap="round" />
    </g>
    <g transform="rotate(270 50 50)">
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M43 6.2 C43.4 4 47.4 3.4 52 3.8 C56.2 4.1 57.2 6.2 55.8 8.3 C54.2 10.5 52.8 13.6 50.6 16.5 C50 14.4 48.8 12.6 46.2 10.8 C43.8 9.2 42.7 7.6 43 6.2 Z" fill="#F2CE74" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M43.6 6.8 H56 M46.1 10.1 H53.9 M48.6 13.3 H51.8" stroke="#382419" stroke-width="1.5" stroke-linecap="round" />
    </g>
  </g>
</svg>`,"portal-earth":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-pe-v8d" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="534" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-pe-v8d-core" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FCF7EB" />
      <stop offset="30%" stop-color="#7DB46C" />
      <stop offset="68%" stop-color="#42824E" />
      <stop offset="100%" stop-color="#18381E" />
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="40" stroke="#FCF6E8" stroke-width="5.2" opacity="0.62" />
  <g filter="url(#wc-pe-v8d)">
    <circle cx="50" cy="50" r="39.5" fill="#2B472E" />
    <circle cx="50" cy="50" r="34.5" fill="url(#grad-pe-v8d-core)" />
    <g fill="#4A754D">
      <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
      <ellipse cx="83" cy="27" rx="3" ry="2.2" transform="rotate(62 83 27)" />
      <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
      <ellipse cx="72" cy="84" rx="2.8" ry="2.1" transform="rotate(-22 72 84)" />
      <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
      <ellipse cx="17" cy="72" rx="2.9" ry="2" transform="rotate(68 17 72)" />
      <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
      <ellipse cx="29" cy="15" rx="2.8" ry="2" transform="rotate(-18 29 15)" />
    </g>
    <circle cx="50" cy="50" r="29.5" stroke="#A6D98E" stroke-width="1.8" stroke-dasharray="16 9 7 11" opacity="0.85" />
    <circle cx="50" cy="50" r="23.5" stroke="#FCF7EB" stroke-width="2.1" stroke-dasharray="14 7 9 8" stroke-dashoffset="10" opacity="0.88" />
    <circle cx="50" cy="50" r="17" stroke="#A6D98E" stroke-width="2.3" stroke-dasharray="11 5 6 7" stroke-dashoffset="4" opacity="0.92" />
    <circle cx="50" cy="50" r="11" stroke="#FCF7EB" stroke-width="2.4" stroke-dasharray="8 4" opacity="0.96" />
    <circle cx="50" cy="50" r="7.2" fill="#FCF7EB" />
  </g>
  <circle cx="50" cy="50" r="39.5" stroke="#382419" stroke-width="2.2" />
  <circle cx="50" cy="50" r="34.5" stroke="#382419" stroke-width="1.9" />
  <g stroke="#382419" stroke-width="1.5">
    <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
    <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
    <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
    <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
  </g>
  <g>
    <g>
      <g stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M50 17 V9.2" />
        <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" />
        <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" />
      </g>
      <path d="M50 17 V9.2" stroke="#382419" stroke-width="1.9" stroke-linecap="round" />
      <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" fill="#A6D98E" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" fill="#6AA85C" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
    </g>
    <g transform="rotate(90 50 50)">
      <g stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M50 17 V9.2" />
        <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" />
        <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" />
      </g>
      <path d="M50 17 V9.2" stroke="#382419" stroke-width="1.9" stroke-linecap="round" />
      <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" fill="#A6D98E" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" fill="#6AA85C" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
    </g>
    <g transform="rotate(180 50 50)">
      <g stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M50 17 V9.2" />
        <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" />
        <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" />
      </g>
      <path d="M50 17 V9.2" stroke="#382419" stroke-width="1.9" stroke-linecap="round" />
      <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" fill="#A6D98E" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" fill="#6AA85C" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
    </g>
    <g transform="rotate(270 50 50)">
      <g stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
        <path d="M50 17 V9.2" />
        <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" />
        <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" />
      </g>
      <path d="M50 17 V9.2" stroke="#382419" stroke-width="1.9" stroke-linecap="round" />
      <path d="M50 15.6 C44.4 15.6 42.2 12.2 42.2 8.2 C46 8.2 49.1 11 50 15.6 Z" fill="#A6D98E" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
      <path d="M50 13.4 C55.6 13.4 57.8 10 57.8 6 C54 6 50.9 8.8 50 13.4 Z" fill="#6AA85C" stroke="#382419" stroke-width="1.65" stroke-linejoin="round" />
    </g>
  </g>
</svg>`,"portal-fire":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-pf-v8d" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="532" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-pf-v8d-core" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FCF7EB" />
      <stop offset="30%" stop-color="#F09B4B" />
      <stop offset="68%" stop-color="#D15134" />
      <stop offset="100%" stop-color="#5C1A0E" />
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="40" stroke="#FCF6E8" stroke-width="5.2" opacity="0.62" />
  <g filter="url(#wc-pf-v8d)">
    <circle cx="50" cy="50" r="39.5" fill="#4E2B23" />
    <circle cx="50" cy="50" r="34.5" fill="url(#grad-pf-v8d-core)" />
    <g fill="#A84836">
      <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
      <ellipse cx="83" cy="27" rx="3" ry="2.2" transform="rotate(62 83 27)" />
      <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
      <ellipse cx="72" cy="84" rx="2.8" ry="2.1" transform="rotate(-22 72 84)" />
      <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
      <ellipse cx="17" cy="72" rx="2.9" ry="2" transform="rotate(68 17 72)" />
      <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
      <ellipse cx="29" cy="15" rx="2.8" ry="2" transform="rotate(-18 29 15)" />
    </g>
    <circle cx="50" cy="50" r="29.5" stroke="#F09B4B" stroke-width="1.8" stroke-dasharray="16 9 7 11" opacity="0.85" />
    <circle cx="50" cy="50" r="23.5" stroke="#FCF7EB" stroke-width="2.1" stroke-dasharray="14 7 9 8" stroke-dashoffset="10" opacity="0.88" />
    <circle cx="50" cy="50" r="17" stroke="#F09B4B" stroke-width="2.3" stroke-dasharray="11 5 6 7" stroke-dashoffset="4" opacity="0.92" />
    <circle cx="50" cy="50" r="11" stroke="#FCF7EB" stroke-width="2.4" stroke-dasharray="8 4" opacity="0.96" />
    <circle cx="50" cy="50" r="7.2" fill="#FCF7EB" />
  </g>
  <circle cx="50" cy="50" r="39.5" stroke="#382419" stroke-width="2.2" />
  <circle cx="50" cy="50" r="34.5" stroke="#382419" stroke-width="1.9" />
  <g stroke="#382419" stroke-width="1.5">
    <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
    <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
    <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
    <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
  </g>
  <g>
    <g>
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" fill="#F09B4B" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
    <g transform="rotate(90 50 50)">
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" fill="#F09B4B" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
    <g transform="rotate(180 50 50)">
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" fill="#F09B4B" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
    <g transform="rotate(270 50 50)">
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50.3 2.5 C53.2 6.2 56.5 8.5 56 12.6 C55.5 15.4 53 16.8 49.9 16.8 C46.6 16.8 44 14.9 44 11.8 C44 9.1 45.9 7.1 47.4 5.5 C47.3 7.4 48.2 8.4 49.1 8.8 C48.6 6.4 49.2 4.1 50.3 2.5 Z" fill="#F09B4B" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
  </g>
</svg>`,"portal-neutral":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-pn-v8d" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="531" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-pn-v8d-core" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FCF7EB" />
      <stop offset="28%" stop-color="#E2B55E" />
      <stop offset="68%" stop-color="#6E5291" />
      <stop offset="100%" stop-color="#291B3D" />
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="40" stroke="#FCF6E8" stroke-width="5.2" opacity="0.62" />
  <g filter="url(#wc-pn-v8d)">
    <circle cx="50" cy="50" r="39.5" fill="#463854" />
    <circle cx="50" cy="50" r="34.5" fill="url(#grad-pn-v8d-core)" />
    <g fill="#8D8074">
      <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
      <ellipse cx="83" cy="27" rx="3" ry="2.2" transform="rotate(62 83 27)" />
      <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
      <ellipse cx="72" cy="84" rx="2.8" ry="2.1" transform="rotate(-22 72 84)" />
      <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
      <ellipse cx="17" cy="72" rx="2.9" ry="2" transform="rotate(68 17 72)" />
      <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
      <ellipse cx="29" cy="15" rx="2.8" ry="2" transform="rotate(-18 29 15)" />
    </g>
    <circle cx="50" cy="50" r="29.5" stroke="#C8A8F0" stroke-width="1.8" stroke-dasharray="16 9 7 11" opacity="0.82" />
    <circle cx="50" cy="50" r="23.5" stroke="#FCF7EB" stroke-width="2.1" stroke-dasharray="14 7 9 8" stroke-dashoffset="10" opacity="0.88" />
    <circle cx="50" cy="50" r="17" stroke="#F2CE74" stroke-width="2.3" stroke-dasharray="11 5 6 7" stroke-dashoffset="4" opacity="0.92" />
    <circle cx="50" cy="50" r="11" stroke="#FCF7EB" stroke-width="2.4" stroke-dasharray="8 4" opacity="0.96" />
    <circle cx="50" cy="50" r="7.2" fill="#FCF7EB" />
  </g>
  <!-- Slim rock ring ink lines drawn BEFORE crests so nothing cuts across crests -->
  <circle cx="50" cy="50" r="39.5" stroke="#382419" stroke-width="2.2" />
  <circle cx="50" cy="50" r="34.5" stroke="#382419" stroke-width="1.9" />
  <g stroke="#382419" stroke-width="1.5">
    <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
    <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
    <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
    <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
  </g>
  <g>
    <g>
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" stroke="#FCF6E8" stroke-width="3.6" stroke-linejoin="round" />
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" fill="#F2CE74" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
    <g transform="rotate(90 50 50)">
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" stroke="#FCF6E8" stroke-width="3.6" stroke-linejoin="round" />
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" fill="#F2CE74" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
    <g transform="rotate(180 50 50)">
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" stroke="#FCF6E8" stroke-width="3.6" stroke-linejoin="round" />
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" fill="#F2CE74" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
    <g transform="rotate(270 50 50)">
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" stroke="#FCF6E8" stroke-width="3.6" stroke-linejoin="round" />
      <polygon points="50,3 55.6,9.5 50,16 44.4,9.5" fill="#F2CE74" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
    </g>
  </g>
</svg>`,"portal-water":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" fill="none">
  <defs>
    <filter id="wc-pw-v8d" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="533" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="grad-pw-v8d-core" cx="50%" cy="50%" r="54%">
      <stop offset="0%" stop-color="#FCF7EB" />
      <stop offset="30%" stop-color="#7BB6D9" />
      <stop offset="68%" stop-color="#3A7CA5" />
      <stop offset="100%" stop-color="#143247" />
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="40" stroke="#FCF6E8" stroke-width="5.2" opacity="0.62" />
  <g filter="url(#wc-pw-v8d)">
    <circle cx="50" cy="50" r="39.5" fill="#244154" />
    <circle cx="50" cy="50" r="34.5" fill="url(#grad-pw-v8d-core)" />
    <g fill="#426F8C">
      <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
      <ellipse cx="83" cy="27" rx="3" ry="2.2" transform="rotate(62 83 27)" />
      <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
      <ellipse cx="72" cy="84" rx="2.8" ry="2.1" transform="rotate(-22 72 84)" />
      <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
      <ellipse cx="17" cy="72" rx="2.9" ry="2" transform="rotate(68 17 72)" />
      <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
      <ellipse cx="29" cy="15" rx="2.8" ry="2" transform="rotate(-18 29 15)" />
    </g>
    <circle cx="50" cy="50" r="29.5" stroke="#7BB6D9" stroke-width="1.8" stroke-dasharray="16 9 7 11" opacity="0.85" />
    <circle cx="50" cy="50" r="23.5" stroke="#FCF7EB" stroke-width="2.1" stroke-dasharray="14 7 9 8" stroke-dashoffset="10" opacity="0.88" />
    <circle cx="50" cy="50" r="17" stroke="#7BB6D9" stroke-width="2.3" stroke-dasharray="11 5 6 7" stroke-dashoffset="4" opacity="0.92" />
    <circle cx="50" cy="50" r="11" stroke="#FCF7EB" stroke-width="2.4" stroke-dasharray="8 4" opacity="0.96" />
    <circle cx="50" cy="50" r="7.2" fill="#FCF7EB" />
  </g>
  <circle cx="50" cy="50" r="39.5" stroke="#382419" stroke-width="2.2" />
  <circle cx="50" cy="50" r="34.5" stroke="#382419" stroke-width="1.9" />
  <g stroke="#382419" stroke-width="1.5">
    <ellipse cx="75" cy="18" rx="4.2" ry="2.6" transform="rotate(35 75 18)" />
    <ellipse cx="81" cy="76" rx="4.4" ry="2.8" transform="rotate(-40 81 76)" />
    <ellipse cx="24" cy="82" rx="4.2" ry="2.6" transform="rotate(42 24 82)" />
    <ellipse cx="20" cy="22" rx="4.2" ry="2.7" transform="rotate(-45 20 22)" />
  </g>
  <g>
    <g>
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" fill="#7BB6D9" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
      <path d="M47.3 11.4 C47 13 47.8 14.3 49.2 14.9" stroke="#FCF7EB" stroke-width="1.3" stroke-linecap="round" />
    </g>
    <g transform="rotate(90 50 50)">
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" fill="#7BB6D9" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
      <path d="M47.3 11.4 C47 13 47.8 14.3 49.2 14.9" stroke="#FCF7EB" stroke-width="1.3" stroke-linecap="round" />
    </g>
    <g transform="rotate(180 50 50)">
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" fill="#7BB6D9" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
      <path d="M47.3 11.4 C47 13 47.8 14.3 49.2 14.9" stroke="#FCF7EB" stroke-width="1.3" stroke-linecap="round" />
    </g>
    <g transform="rotate(270 50 50)">
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" stroke="#FCF6E8" stroke-width="3.8" stroke-linejoin="round" />
      <path d="M50 2.6 C53.4 7.2 55.6 10 55.6 12.8 C55.6 15.5 53.1 17 50 17 C46.9 17 44.4 15.5 44.4 12.8 C44.4 10 46.6 7.2 50 2.6 Z" fill="#7BB6D9" stroke="#382419" stroke-width="1.75" stroke-linejoin="round" />
      <path d="M47.3 11.4 C47 13 47.8 14.3 49.2 14.9" stroke="#FCF7EB" stroke-width="1.3" stroke-linecap="round" />
    </g>
  </g>
</svg>`},V=[{id:"element-fire",category:"elements",kind:"element",element:"fire",labelCs:"Oheň",legacyFilenames:["icon_fire.svg"]},{id:"element-water",category:"elements",kind:"element",element:"water",labelCs:"Voda",legacyFilenames:["icon_water.svg"]},{id:"element-earth",category:"elements",kind:"element",element:"earth",labelCs:"Země",legacyFilenames:["icon_sprout.svg"]},{id:"element-air",category:"elements",kind:"element",element:"air",labelCs:"Vzduch (Tornádo)",legacyFilenames:["icon_wind.svg"]},{id:"cauldron-neutral",category:"cauldrons",kind:"cauldron",element:"neutral",labelCs:"Kotlík (Neutrální)",legacyFilenames:["cauldron_neutral.svg"]},{id:"cauldron-fire",category:"cauldrons",kind:"cauldron",element:"fire",labelCs:"Kotlík (Oheň)",legacyFilenames:["cauldron_fire.svg"]},{id:"cauldron-water",category:"cauldrons",kind:"cauldron",element:"water",labelCs:"Kotlík (Voda)",legacyFilenames:["cauldron_water.svg"]},{id:"cauldron-earth",category:"cauldrons",kind:"cauldron",element:"earth",labelCs:"Kotlík (Země)",legacyFilenames:["cauldron_sprout.svg"]},{id:"cauldron-air",category:"cauldrons",kind:"cauldron",element:"air",labelCs:"Kotlík (Vzduch)",legacyFilenames:["cauldron_wind.svg"]},{id:"portal-neutral",category:"portals",kind:"portal",element:"neutral",labelCs:"Výdejní pult (Neutrální)",legacyFilenames:["portal_neutral.svg"]},{id:"portal-fire",category:"portals",kind:"portal",element:"fire",labelCs:"Výdejní pult (Oheň)",legacyFilenames:["portal_fire.svg"]},{id:"portal-water",category:"portals",kind:"portal",element:"water",labelCs:"Výdejní pult (Voda)",legacyFilenames:["portal_water.svg"]},{id:"portal-earth",category:"portals",kind:"portal",element:"earth",labelCs:"Výdejní pult (Země)",legacyFilenames:["portal_sprout.svg"]},{id:"portal-air",category:"portals",kind:"portal",element:"air",labelCs:"Výdejní pult (Vzduch)",legacyFilenames:["portal_wind.svg"]},{id:"lock",category:"locks",kind:"lock",element:"neutral",labelCs:"Zámek (Nepohyblivý dílek)",legacyFilenames:["icon_lock.svg"]}],H=V.reduce((t,e)=>(t[e.id]=e,t),{});function f(t,e="neutral"){const s=M(e);return`element-${s==="neutral"?"fire":s}`}function T(t,e={}){const s=N[t];if(!s)throw new Error(`Icon "${t}" is not built yet. Run "pnpm build" in magoreni-game-theme.`);const r=H[t],o=e.uniqueIds?G("m"):"";let n=e.badge&&e.badge!=="bare"?L(s,{badge:e.badge,element:r.element,innerScale:e.innerScale,idPrefix:o}):o?u(s,o):s;return(e.size!==void 0||e.className||e.ariaLabel||e.ariaHidden)&&(n=j(n,{width:e.size,height:e.size,className:e.className,ariaLabel:e.ariaLabel,ariaHidden:e.ariaHidden})),n}function C(t,e={}){return D(T(t,{...e,uniqueIds:!1}))}const k=[{id:"fire",label:"Živel ohně",emoji:"🔥",cssVar:"--color-fire",iconDataUri:C(f("element","fire"),{badge:"bare"})},{id:"wind",label:"Živel větru",emoji:"🌪️",cssVar:"--color-wind",iconDataUri:C(f("element","air"),{badge:"bare"})},{id:"water",label:"Živel vody",emoji:"💧",cssVar:"--color-water",iconDataUri:C(f("element","water"),{badge:"bare"})},{id:"earth",label:"Živel přírody",emoji:"🌱",cssVar:"--color-earth",iconDataUri:C(f("element","earth"),{badge:"bare"})}],F={fire:k[0],wind:k[1],water:k[2],earth:k[3]};function R(){const t=document.getElementById("landingMain")??document.getElementById("heroSection"),e=document.querySelectorAll("[data-magic-button]"),s=document.querySelectorAll("[data-element-btn]");s.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.elementBtn;if(!o||!(o in F))return;const n=F[o];s.forEach(i=>{const l=i===r;i.setAttribute("aria-pressed",String(l))}),t?.style.setProperty("--active-element",`var(${n.cssVar})`),t&&(t.dataset.activeElement=n.id),e.forEach(i=>{const l=i.querySelector(".emoji-left img.magic-btn-icon"),a=i.querySelector(".emoji-right img.magic-btn-icon");if(l)l.src=n.iconDataUri;else{const c=i.querySelector(".emoji-left");c&&(c.textContent=n.emoji)}if(a)a.src=n.iconDataUri;else{const c=i.querySelector(".emoji-right");c&&(c.textContent=n.emoji)}})})})}R();
