// Енот Raccoin во весь рост: стоит на задних лапах, вся одежда нарисована по его фигуре.
// raccoonSVG(wear, uid) → строка <svg>. wear = { body, head, eyes, neck, hand } — id вещей из GAME.WARDROBE.
// Система координат 300×400: голова (150,138), глаза (118,130) и (182,130), шея y≈205,
// туловище — эллипс (150,275) 70×82, животик (150,292), правая лапа (218,296).
(function (root) {
  const EYE_L = [118, 130], EYE_R = [182, 130];

  function star(cx, cy, r, fill, extra = '') {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return `<path d="${d}Z" fill="${fill}" ${extra}/>`;
  }

  // ---------- одежда на туловище (обрезается по форме тела) ----------
  const BODY = {
    tee: { c1: '#3f7fe0', c2: '#2b5fb4', sleeve: 'short', draw: (u) => `
      <path d="M118,200 Q150,222 182,200" fill="none" stroke="#1f4a8f" stroke-width="5"/>
      <path d="M80,330 Q150,342 220,330" fill="none" stroke="#1f4a8f" stroke-width="4" opacity=".7"/>` },
    tank: { c1: '#e8443c', c2: '#b52a24', sleeve: 'none', draw: () => `
      <path d="M112,196 Q150,236 188,196" fill="none" stroke="#fff" stroke-width="6"/>
      <rect x="70" y="262" width="160" height="10" fill="#fff" opacity=".9"/>
      <text x="150" y="312" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="30" fill="#fff" opacity=".95">7</text>` },
    vest: { c1: '#ff8a1f', c2: '#e0600c', sleeve: 'none', front: true, draw: () => `
      <rect x="70" y="250" width="160" height="11" fill="#e9eef2"/><rect x="70" y="252" width="160" height="2" fill="#fff"/>
      <rect x="70" y="292" width="160" height="11" fill="#e9eef2"/><rect x="70" y="294" width="160" height="2" fill="#fff"/>
      <path d="M150,205 L150,360" stroke="#b44e0a" stroke-width="3"/>` },
    labcoat: { c1: '#ffffff', c2: '#dfe5ea', sleeve: 'long', long: true, draw: () => `
      <path d="M128,198 L150,262 L172,198" fill="none" stroke="#b9c3cc" stroke-width="3"/>
      <path d="M150,262 L150,360" stroke="#b9c3cc" stroke-width="3"/>
      <circle cx="158" cy="280" r="3.2" fill="#9aa6b1"/><circle cx="158" cy="306" r="3.2" fill="#9aa6b1"/><circle cx="158" cy="332" r="3.2" fill="#9aa6b1"/>
      <rect x="96" y="232" width="30" height="22" rx="3" fill="none" stroke="#b9c3cc" stroke-width="2.5"/>
      <rect x="104" y="228" width="4" height="12" rx="2" fill="#2f6fe0"/>` },
    coat: { c1: '#5a4232', c2: '#3b2a1f', sleeve: 'long', long: true, draw: () => `
      <path d="M124,198 L150,272 L176,198 L196,206 L168,262 L150,276 L132,262 L104,206 Z" fill="#46331f"/>
      <path d="M150,276 L150,360" stroke="#2a1c12" stroke-width="3"/>
      <circle cx="138" cy="292" r="4" fill="#c9a65a"/><circle cx="162" cy="292" r="4" fill="#c9a65a"/>
      <circle cx="138" cy="320" r="4" fill="#c9a65a"/><circle cx="162" cy="320" r="4" fill="#c9a65a"/>
      <path d="M92,312 L118,312" stroke="#2a1c12" stroke-width="3"/><path d="M182,312 L208,312" stroke="#2a1c12" stroke-width="3"/>` },
    kimono: { c1: '#f7f5ef', c2: '#dcd8cd', sleeve: 'long', long: true, draw: () => `
      <path d="M118,198 L170,268" stroke="#c9c3b5" stroke-width="7"/><path d="M182,198 L140,252" stroke="#c9c3b5" stroke-width="7"/>
      <rect x="76" y="282" width="148" height="15" fill="#18191d"/>
      <path d="M158,296 L150,336 L161,336 L168,297 Z M168,296 L182,332 L191,328 L176,295 Z" fill="#18191d"/>` }
  };

  function bodyLayer(id, u) {
    const b = BODY[id]; if (!b) return '';
    const g = `cl${u}`;
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b.c1}"/><stop offset="1" stop-color="${b.c2}"/></linearGradient></defs>
      <g clip-path="url(#torso${u})">
        <rect x="60" y="190" width="180" height="${b.long ? 180 : 140}" fill="url(#${g})"/>
        ${b.draw(u)}
        <ellipse cx="150" cy="300" rx="80" ry="90" fill="url(#shade${u})"/>
      </g>`;
  }
  function sleeves(id, u) {
    const b = BODY[id]; if (!b || b.sleeve === 'none') return '';
    const g = `cl${u}`;
    if (b.sleeve === 'short') return `
      <path d="M102,222 Q84,236 82,258" stroke="url(#${g})" stroke-width="31" stroke-linecap="round" fill="none"/>
      <path d="M198,222 Q216,236 218,258" stroke="url(#${g})" stroke-width="31" stroke-linecap="round" fill="none"/>`;
    return `
      <path d="M102,222 Q72,250 81,284" stroke="url(#${g})" stroke-width="31" stroke-linecap="round" fill="none"/>
      <path d="M198,222 Q228,250 219,284" stroke="url(#${g})" stroke-width="31" stroke-linecap="round" fill="none"/>
      <path d="M68,280 Q81,290 94,280" stroke="rgba(0,0,0,.18)" stroke-width="4" fill="none"/>
      <path d="M206,280 Q219,290 232,280" stroke="rgba(0,0,0,.18)" stroke-width="4" fill="none"/>`;
  }

  // ---------- шея ----------
  const NECK = {
    bow: () => `<g transform="translate(150,212)"><path d="M0,0 L-30,-15 Q-36,0 -30,15 Z" fill="#ff4f8b"/><path d="M0,0 L30,-15 Q36,0 30,15 Z" fill="#ff4f8b"/>
      <path d="M0,0 L-30,-15 L-24,-4 Z M0,0 L30,-15 L24,-4 Z" fill="#c92a64" opacity=".6"/><ellipse cx="0" cy="0" rx="8" ry="9" fill="#e23a76"/></g>`,
    tie: () => `<path d="M141,204 L159,204 L156,219 L144,219 Z" fill="#c62f2f"/><path d="M144,219 L156,219 L165,268 L150,284 L135,268 Z" fill="#d93a3a"/>
      <path d="M140,236 L160,226 M138,252 L162,242 M137,267 L163,257" stroke="#a82222" stroke-width="3.5"/>`,
    scarf: () => `<path d="M94,198 C118,216 182,216 206,198 L208,216 C182,236 118,236 92,216 Z" fill="#d23a35"/>
      <path d="M100,206 C120,220 180,220 200,206" stroke="#f3d9b5" stroke-width="3" fill="none" stroke-dasharray="7 6"/>
      <path d="M164,216 L190,214 L186,268 L162,262 Z" fill="#c03130"/><path d="M164,248 L188,250" stroke="#f3d9b5" stroke-width="3"/>
      <path d="M163,262 L162,272 M169,263 L168,273 M175,265 L174,275 M181,266 L181,276" stroke="#c03130" stroke-width="3"/>`,
    medal: () => `<path d="M118,198 L150,246 L182,198" fill="none" stroke="#2f5fd0" stroke-width="12"/>
      <path d="M118,198 L150,246 L182,198" fill="none" stroke="#e23a3a" stroke-width="4"/>
      <circle cx="150" cy="256" r="18" fill="url(#gold)" stroke="#a86f12" stroke-width="2.5"/>${star(150, 256, 10, '#fff4c2')}`
  };

  // ---------- глаза: очки садятся точно по центрам глаз ----------
  const EYES = {
    glasses: () => `<g fill="rgba(200,230,255,.18)" stroke="#1d1f24" stroke-width="4.5">
      <circle cx="${EYE_L[0]}" cy="${EYE_L[1]}" r="21"/><circle cx="${EYE_R[0]}" cy="${EYE_R[1]}" r="21"/></g>
      <path d="M139,127 Q150,119 161,127" fill="none" stroke="#1d1f24" stroke-width="4.5"/>
      <path d="M97,126 L70,118 M203,126 L230,118" stroke="#1d1f24" stroke-width="4" stroke-linecap="round"/>
      <path d="M106,118 Q112,112 120,112 M170,118 Q176,112 184,112" stroke="#fff" stroke-width="2.5" opacity=".7" fill="none"/>`,
    shades: () => `<defs><linearGradient id="shd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f4a"/><stop offset="1" stop-color="#07080a"/></linearGradient></defs>
      <path d="M92,116 Q94,110 102,110 L136,110 Q142,110 141,117 L138,138 Q135,150 118,150 Q99,150 95,136 Z" fill="url(#shd)" stroke="#0b0c0e" stroke-width="3"/>
      <path d="M208,116 Q206,110 198,110 L164,110 Q158,110 159,117 L162,138 Q165,150 182,150 Q201,150 205,136 Z" fill="url(#shd)" stroke="#0b0c0e" stroke-width="3"/>
      <path d="M141,116 Q150,111 159,116" fill="none" stroke="#0b0c0e" stroke-width="4"/>
      <path d="M93,115 L69,110 M207,115 L231,110" stroke="#0b0c0e" stroke-width="4" stroke-linecap="round"/>
      <path d="M102,118 L114,118 M168,118 L180,118" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>`,
    goggles: () => `<path d="M68,126 L232,126" stroke="#2b2e35" stroke-width="12"/>
      <rect x="94" y="110" width="112" height="40" rx="20" fill="#1d1f24"/>
      <rect x="99" y="114" width="45" height="32" rx="16" fill="rgba(255,170,60,.75)"/><rect x="156" y="114" width="45" height="32" rx="16" fill="rgba(255,170,60,.75)"/>
      <path d="M106,122 Q114,117 124,118 M163,122 Q171,117 181,118" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/>`
  };

  // ---------- голова ----------
  const HEAD = {
    cap: () => `<path d="M74,104 C74,40 226,40 226,104 Z" fill="url(#capg)"/>
      <defs><linearGradient id="capg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b8cf0"/><stop offset="1" stop-color="#2557b0"/></linearGradient></defs>
      <path d="M150,58 L150,102 M112,66 L122,102 M188,66 L178,102" stroke="#1e4a96" stroke-width="2.5" opacity=".7"/>
      <path d="M150,98 C190,92 246,96 258,108 C238,118 186,114 150,108 Z" fill="#1e4a96"/>
      <circle cx="150" cy="56" r="6" fill="#1e4a96"/>`,
    sunhat: () => `<ellipse cx="150" cy="96" rx="116" ry="20" fill="#e4c27a"/><ellipse cx="150" cy="92" rx="116" ry="16" fill="#efd395"/>
      <path d="M98,94 C98,44 202,44 202,94 Z" fill="#e8c67f"/><path d="M98,94 C98,44 202,44 202,94" fill="none" stroke="#c9a258" stroke-width="2"/>
      <path d="M99,80 C120,86 180,86 201,80 L201,92 C180,98 120,98 99,92 Z" fill="#d94a5a"/>`,
    helmet: () => `<path d="M72,106 C72,38 228,38 228,106 Z" fill="url(#helg)"/>
      <defs><linearGradient id="helg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d7dde3"/></linearGradient></defs>
      <ellipse cx="150" cy="106" rx="90" ry="10" fill="#c3cbd3"/><path d="M150,46 L150,104" stroke="#c3cbd3" stroke-width="6"/>
      <rect x="138" y="62" width="24" height="8" fill="#e03b3b"/><rect x="146" y="54" width="8" height="24" fill="#e03b3b"/>`,
    tophat: () => `<ellipse cx="150" cy="86" rx="72" ry="13" fill="#15161a"/><rect x="108" y="12" width="84" height="74" rx="6" fill="url(#thg)"/>
      <defs><linearGradient id="thg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2c33"/><stop offset=".5" stop-color="#3b3e47"/><stop offset="1" stop-color="#16171b"/></linearGradient></defs>
      <rect x="108" y="64" width="84" height="12" fill="#b3262e"/><ellipse cx="150" cy="12" rx="42" ry="7" fill="#3b3e47"/>`,
    grad: () => `<path d="M102,76 C102,104 198,104 198,76 L198,92 C198,110 102,110 102,92 Z" fill="#1d1f24"/>
      <path d="M150,40 L246,64 L150,88 L54,64 Z" fill="#26282e" stroke="#111" stroke-width="2"/>
      <circle cx="150" cy="64" r="5" fill="#d7a93a"/><path d="M150,64 L228,72 L228,104" stroke="#d7a93a" stroke-width="3.5" fill="none"/>
      <path d="M222,104 L234,104 L231,120 L225,120 Z" fill="#d7a93a"/>`,
    crown: () => `<path d="M90,96 L90,50 L118,74 L150,36 L182,74 L210,50 L210,96 Z" fill="url(#gold)" stroke="#a86f12" stroke-width="3" stroke-linejoin="round"/>
      <rect x="90" y="86" width="120" height="12" rx="3" fill="#c98d1d"/>
      <circle cx="150" cy="70" r="7" fill="#e23a5a"/><circle cx="118" cy="82" r="5" fill="#3a8ce2"/><circle cx="182" cy="82" r="5" fill="#2fb36b"/>
      <circle cx="90" cy="50" r="4" fill="#ffe38a"/><circle cx="150" cy="36" r="4" fill="#ffe38a"/><circle cx="210" cy="50" r="4" fill="#ffe38a"/>`,
    starcrown: () => `<g filter="url(#glow)">${[[84, 84, 11], [100, 62, 12], [124, 46, 13], [150, 40, 15], [176, 46, 13], [200, 62, 12], [216, 84, 11]]
      .map(([x, y, r]) => star(x, y, r, 'url(#gold)', 'stroke="#fff4b0" stroke-width="1.5"')).join('')}</g>`
  };

  // ---------- в лапе: предмет держит правая лапа ----------
  const big = id => id === 'guitar' || id === 'umbrella' || id === 'rocket';
  const HAND = { coffee: '☕', umbrella: '🌂', bag: '💼', phone: '📱', guitar: '🎸', diamond: '💎', rocket: '🚀', trophy: '🏆' };

  function raccoonSVG(wear, uid) {
    const w = wear || {}, u = uid || 'r';
    const body = w.body && BODY[w.body] ? w.body : '';
    const fur = `url(#fur${u})`;
    return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" class="raccoon" aria-label="Енот">
  <defs>
    <linearGradient id="fur${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aab0ba"/><stop offset="1" stop-color="#6d737e"/></linearGradient>
    <linearGradient id="dark${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4e58"/><stop offset="1" stop-color="#2a2d34"/></linearGradient>
    <radialGradient id="bel${u}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#f4f1ea"/><stop offset="1" stop-color="#d3cec4"/></radialGradient>
    <radialGradient id="head${u}" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#b9bfc8"/><stop offset="1" stop-color="#737984"/></radialGradient>
    <radialGradient id="shade${u}" cx=".35" cy=".25" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#f3b63a"/><stop offset="1" stop-color="#c8861a"/></linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <clipPath id="torso${u}"><ellipse cx="150" cy="275" rx="70" ry="82"/></clipPath>
    <clipPath id="tailc${u}"><path d="M196,318 C252,330 290,292 280,244 C276,222 258,210 246,220 C262,250 254,286 206,300 Z"/></clipPath>
  </defs>
  <ellipse cx="150" cy="390" rx="78" ry="9" fill="rgba(0,0,0,.35)"/>
  <!-- хвост -->
  <path d="M196,318 C252,330 290,292 280,244 C276,222 258,210 246,220 C262,250 254,286 206,300 Z" fill="${fur}"/>
  <g clip-path="url(#tailc${u})" stroke="#2b2e35" stroke-width="13"><path d="M222,290 L248,316"/><path d="M246,270 L278,282"/><path d="M252,242 L286,240"/></g>
  <!-- задние лапы -->
  <ellipse cx="116" cy="336" rx="30" ry="33" fill="${fur}"/><ellipse cx="184" cy="336" rx="30" ry="33" fill="${fur}"/>
  <ellipse cx="110" cy="378" rx="29" ry="12" fill="url(#dark${u})"/><ellipse cx="190" cy="378" rx="29" ry="12" fill="url(#dark${u})"/>
  <path d="M96,376 L96,384 M106,377 L106,386 M116,377 L116,385 M184,377 L184,385 M194,377 L194,386 M204,376 L204,384" stroke="#1d1f24" stroke-width="2" opacity=".6"/>
  <!-- туловище и животик (сюда тапают) -->
  <g class="torso">
    <ellipse cx="150" cy="275" rx="70" ry="82" fill="${fur}"/>
    <ellipse class="belly" cx="150" cy="292" rx="45" ry="56" fill="url(#bel${u})"/>
    ${body ? bodyLayer(body, u) : `<ellipse cx="150" cy="275" rx="70" ry="82" fill="url(#shade${u})"/>`}
  </g>
  <!-- передние лапы -->
  <path d="M102,222 Q72,250 81,290" stroke="${fur}" stroke-width="27" stroke-linecap="round" fill="none"/>
  <path d="M198,222 Q228,250 219,290" stroke="${fur}" stroke-width="27" stroke-linecap="round" fill="none"/>
  ${body ? sleeves(body, u) : ''}
  <!-- предмет в лапе: поверх руки, лапа держит его снизу -->
  ${w.hand && HAND[w.hand] ? `<text x="${big(w.hand) ? 236 : 230}" y="${big(w.hand) ? 262 : 276}" font-size="${big(w.hand) ? 70 : 54}" text-anchor="middle" dominant-baseline="central">${HAND[w.hand]}</text>` : ''}
  <circle cx="82" cy="296" r="14" fill="url(#dark${u})"/><circle cx="218" cy="296" r="14" fill="url(#dark${u})"/>
  ${w.neck && NECK[w.neck] ? NECK[w.neck](u) : ''}
  <!-- голова -->
  <path d="M80,104 C64,64 80,34 110,48 C118,66 114,86 102,100 Z" fill="${fur}"/><path d="M86,92 C78,68 88,52 104,58 C108,70 104,82 98,92 Z" fill="#2f323a"/>
  <path d="M220,104 C236,64 220,34 190,48 C182,66 186,86 198,100 Z" fill="${fur}"/><path d="M214,92 C222,68 212,52 196,58 C192,70 196,82 202,92 Z" fill="#2f323a"/>
  <path d="M80,104 C64,64 80,34 110,48" fill="none" stroke="#e9e6df" stroke-width="3.5"/><path d="M220,104 C236,64 220,34 190,48" fill="none" stroke="#e9e6df" stroke-width="3.5"/>
  <ellipse cx="150" cy="140" rx="84" ry="70" fill="url(#head${u})"/>
  <path d="M68,148 C64,176 86,200 112,204 C104,190 98,172 100,156 Z" fill="#e9e6df"/><path d="M232,148 C236,176 214,200 188,204 C196,190 202,172 200,156 Z" fill="#e9e6df"/>
  <ellipse cx="150" cy="172" rx="44" ry="32" fill="#f1eee8"/>
  <ellipse cx="116" cy="106" rx="22" ry="8" fill="#eeebe4" transform="rotate(-8 116 106)"/><ellipse cx="184" cy="106" rx="22" ry="8" fill="#eeebe4" transform="rotate(8 184 106)"/>
  <path d="M70,128 C78,108 112,106 140,120 C145,124 155,124 160,120 C188,106 222,108 230,128 C226,150 196,158 168,146 C158,142 142,142 132,146 C104,158 74,150 70,128 Z" fill="#2b2e35"/>
  <circle cx="${EYE_L[0]}" cy="${EYE_L[1]}" r="11" fill="#0d0e11"/><circle cx="${EYE_R[0]}" cy="${EYE_R[1]}" r="11" fill="#0d0e11"/>
  <circle cx="122" cy="126" r="3.8" fill="#fff"/><circle cx="186" cy="126" r="3.8" fill="#fff"/><circle cx="114" cy="134" r="1.6" fill="#fff" opacity=".8"/><circle cx="178" cy="134" r="1.6" fill="#fff" opacity=".8"/>
  <ellipse cx="150" cy="162" rx="13" ry="9" fill="#1a1b1f"/><ellipse cx="146" cy="159" rx="4.5" ry="2.2" fill="#fff" opacity=".55"/>
  <path d="M150,171 Q150,181 140,183 M150,171 Q150,181 160,183" stroke="#2b2e35" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M112,170 L84,166 M112,176 L86,180 M188,170 L216,166 M188,176 L214,180" stroke="#9aa0a8" stroke-width="1.4" opacity=".7"/>
  ${w.eyes && EYES[w.eyes] ? EYES[w.eyes](u) : ''}
  ${w.head && HEAD[w.head] ? HEAD[w.head](u) : ''}
</svg>`;
  }

  root.raccoonSVG = raccoonSVG;
  root.RACCOON_DRAWN = Object.keys(BODY).concat(Object.keys(NECK), Object.keys(EYES), Object.keys(HEAD), Object.keys(HAND));
})(typeof window !== 'undefined' ? window : globalThis);
