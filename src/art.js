// Vector art: stays sharp on any screen density. Each picture is a 100x100 SVG body.

const g = (id, a, b) => `<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;

export const PICTURES = {
  apple: `<defs>${g('ap', '#ff6b6b', '#c81d25')}</defs>
    <path d="M50 30c-8-6-30-8-32 16-2 22 14 40 24 40 4 0 6-2 8-2s4 2 8 2c10 0 26-18 24-40-2-24-24-22-32-16z" fill="url(#ap)"/>
    <path d="M50 30c0-8 2-14 6-18" stroke="#6b3e1e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M54 22c6-10 18-10 22-6-6 8-16 10-22 6z" fill="#3fae49"/>
    <ellipse cx="34" cy="44" rx="5" ry="9" fill="#fff" opacity=".35" transform="rotate(20 34 44)"/>`,

  strawberry: `<defs>${g('sb', '#ff5a6e', '#d1123f')}</defs>
    <path d="M50 88C30 76 18 56 22 40c3-12 18-14 28-10 10-4 25-2 28 10 4 16-8 36-28 48z" fill="url(#sb)"/>
    <g fill="#ffe08a">${[[36,44],[50,42],[64,44],[42,56],[58,56],[50,68],[36,62],[64,62]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.6"/>`).join('')}</g>
    <path d="M50 32l-14-8 10 2-4-12 8 10 8-10-4 12 10-2z" fill="#2f9e44"/>`,

  watermelon: `<path d="M10 40a40 40 0 0 0 80 0z" fill="#2f9e44"/>
    <path d="M16 40a34 34 0 0 0 68 0z" fill="#e9fac8"/>
    <path d="M20 40a30 30 0 0 0 60 0z" fill="#ff4d5e"/>
    <g fill="#222">${[[34,50],[50,54],[66,50],[42,62],[58,62]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="3"/>`).join('')}</g>`,

  cherry: `<defs>${g('ch', '#ff4d6d', '#a4161a')}</defs>
    <path d="M34 66C38 44 48 26 62 16M66 70C64 50 64 32 62 16" stroke="#3a7d2c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M62 16c8-6 20-4 24 2-8 6-18 6-24-2z" fill="#3fae49"/>
    <circle cx="32" cy="72" r="15" fill="url(#ch)"/><circle cx="68" cy="74" r="15" fill="url(#ch)"/>
    <circle cx="27" cy="67" r="4" fill="#fff" opacity=".45"/><circle cx="63" cy="69" r="4" fill="#fff" opacity=".45"/>`,

  orange: `<defs>${g('or', '#ffc04d', '#f76707')}</defs>
    <circle cx="50" cy="54" r="34" fill="url(#or)"/>
    <g fill="#e8590c" opacity=".35">${[[38,48],[60,44],[48,66],[66,62],[34,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g>
    <path d="M50 22c4-8 14-10 20-6-6 8-14 8-20 6z" fill="#37b24d"/>
    <ellipse cx="38" cy="40" rx="6" ry="9" fill="#fff" opacity=".3" transform="rotate(30 38 40)"/>`,

  carrot: `<path d="M64 30L22 84c-2 3 1 5 4 3L74 42z" fill="#fd7e14"/>
    <path d="M40 58l6 4M34 68l5 3M52 46l6 4" stroke="#d9480f" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M66 34c-2-12 0-20 4-24 2 8 2 16-4 24zM70 38c8-6 16-8 22-6-4 6-12 8-22 6zM68 36c4-10 12-16 18-16-2 8-10 14-18 16z" fill="#40c057"/>`,

  sun: `<g stroke="#fcc419" stroke-width="5" stroke-linecap="round">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,c=Math.cos(a),s=Math.sin(a);return `<line x1="${50+c*32}" y1="${50+s*32}" x2="${50+c*42}" y2="${50+s*42}"/>`}).join('')}</g>
    <defs>${g('su', '#fff3bf', '#fab005')}</defs><circle cx="50" cy="50" r="25" fill="url(#su)"/>
    <circle cx="42" cy="47" r="2.6" fill="#5c3c00"/><circle cx="58" cy="47" r="2.6" fill="#5c3c00"/>
    <path d="M42 56q8 7 16 0" stroke="#5c3c00" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,

  star: `<defs>${g('st', '#fff3bf', '#f59f00')}</defs>
    <path d="M50 10l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="url(#st)" stroke="#e67700" stroke-width="2" stroke-linejoin="round"/>`,

  fish: `<defs>${g('fi', '#74c0fc', '#1c7ed6')}</defs>
    <path d="M78 50l16-16v32z" fill="#1971c2"/>
    <ellipse cx="48" cy="50" rx="34" ry="22" fill="url(#fi)"/>
    <path d="M44 30c6-8 18-8 22 0z" fill="#1971c2"/>
    <path d="M56 36q-6 14 0 28" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5"/>
    <circle cx="30" cy="46" r="5" fill="#fff"/><circle cx="29" cy="46" r="2.6" fill="#111"/>`,

  balloon: `<defs>${g('ba', '#b197fc', '#6741d9')}</defs>
    <path d="M50 70q-4 10 2 16t-2 10" stroke="#868e96" stroke-width="2" fill="none"/>
    <ellipse cx="50" cy="40" rx="24" ry="29" fill="url(#ba)"/>
    <path d="M46 69h8l-4-5z" fill="#6741d9"/>
    <ellipse cx="40" cy="30" rx="5" ry="9" fill="#fff" opacity=".4" transform="rotate(20 40 30)"/>`,

  cat: `<defs>${g('ct', '#ffc078', '#fd9a3c')}</defs>
    <path d="M18 46Q16 18 24 12q8 2 22 18zM82 46Q84 18 76 12q-8 2-22 18z" fill="#fd9a3c"/>
    <path d="M24 38Q23 24 27 19q5 2 12 10zM76 38Q77 24 73 19q-5 2-12 10z" fill="#ffb3c6"/>
    <ellipse cx="50" cy="56" rx="36" ry="31" fill="url(#ct)"/>
    <path d="M44 27q1 5 0 9M50 26v10M56 27q-1 5 0 9" stroke="#f08c2e" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="68" rx="16" ry="11" fill="#fff4e6"/>
    <ellipse cx="36" cy="53" rx="7" ry="8.5" fill="#2b1a10"/><ellipse cx="64" cy="53" rx="7" ry="8.5" fill="#2b1a10"/>
    <circle cx="38.5" cy="49.5" r="3" fill="#fff"/><circle cx="66.5" cy="49.5" r="3" fill="#fff"/>
    <circle cx="34" cy="56.5" r="1.4" fill="#fff"/><circle cx="62" cy="56.5" r="1.4" fill="#fff"/>
    <ellipse cx="24" cy="64" rx="6" ry="4" fill="#ff8fab" opacity=".55"/><ellipse cx="76" cy="64" rx="6" ry="4" fill="#ff8fab" opacity=".55"/>
    <path d="M47 62.5q3-2 6 0l-3 3z" fill="#f06595" stroke="#f06595" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M50 65.5q0 4-4.5 4t-4.5-3M50 65.5q0 4 4.5 4t4.5-3" stroke="#7a3d00" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M14 60l12 2M15 68l11-3M86 60l-12 2M85 68l-11-3" stroke="#c2671d" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`,

  butterfly: `<defs>${g('bf', '#ffa8d0', '#d6336c')}</defs>
    <path d="M48 48C36 20 10 18 12 38c2 14 22 16 36 10zM52 48c12-28 38-30 36-10-2 14-22 16-36 10z" fill="url(#bf)"/>
    <path d="M48 52c-14-4-30 4-28 18 2 10 20 8 28-18zM52 52c14-4 30 4 28 18-2 10-20 8-28-18z" fill="#f783ac"/>
    <circle cx="28" cy="36" r="5" fill="#fff" opacity=".6"/><circle cx="72" cy="36" r="5" fill="#fff" opacity=".6"/>
    <ellipse cx="50" cy="52" rx="4" ry="18" fill="#343a40"/>
    <path d="M48 36q-4-12-10-14M52 36q4-12 10-14" stroke="#343a40" stroke-width="2" fill="none" stroke-linecap="round"/>`,

  dog: `<ellipse cx="22" cy="44" rx="10" ry="20" fill="#8d5524" transform="rotate(15 22 44)"/>
    <ellipse cx="78" cy="44" rx="10" ry="20" fill="#8d5524" transform="rotate(-15 78 44)"/>
    <ellipse cx="50" cy="52" rx="28" ry="30" fill="#e0ac69"/>
    <ellipse cx="50" cy="66" rx="16" ry="12" fill="#f6d7b0"/>
    <circle cx="39" cy="48" r="4" fill="#222"/><circle cx="61" cy="48" r="4" fill="#222"/>
    <circle cx="40" cy="46.5" r="1.3" fill="#fff"/><circle cx="62" cy="46.5" r="1.3" fill="#fff"/>
    <ellipse cx="50" cy="60" rx="6" ry="4.5" fill="#3b2314"/>
    <path d="M50 64v5M50 69q-5 4-9 1M50 69q5 4 9 1" stroke="#3b2314" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M46 72q4 8 8 0z" fill="#ff6b81"/>`,

  bunny: `<ellipse cx="38" cy="24" rx="8" ry="20" fill="#f1f3f5"/><ellipse cx="62" cy="24" rx="8" ry="20" fill="#f1f3f5"/>
    <ellipse cx="38" cy="26" rx="4" ry="14" fill="#ffc9d6"/><ellipse cx="62" cy="26" rx="4" ry="14" fill="#ffc9d6"/>
    <circle cx="50" cy="60" r="28" fill="#f8f9fa" stroke="#dee2e6" stroke-width="2"/>
    <circle cx="40" cy="56" r="3.6" fill="#222"/><circle cx="60" cy="56" r="3.6" fill="#222"/>
    <circle cx="32" cy="66" r="5" fill="#ffc9d6"/><circle cx="68" cy="66" r="5" fill="#ffc9d6"/>
    <path d="M47 64h6l-3 3z" fill="#f06595"/>
    <path d="M50 67q-4 4-7 2M50 67q4 4 7 2" stroke="#495057" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,

  frog: `<defs>${g('fr', '#8ce99a', '#2f9e44')}</defs>
    <circle cx="32" cy="34" r="14" fill="url(#fr)"/><circle cx="68" cy="34" r="14" fill="url(#fr)"/>
    <ellipse cx="50" cy="60" rx="38" ry="28" fill="url(#fr)"/>
    <circle cx="32" cy="32" r="8" fill="#fff"/><circle cx="68" cy="32" r="8" fill="#fff"/>
    <circle cx="33" cy="33" r="4" fill="#222"/><circle cx="67" cy="33" r="4" fill="#222"/>
    <path d="M30 64q20 16 40 0" stroke="#1b5e20" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="26" cy="58" r="4" fill="#ff8787" opacity=".6"/><circle cx="74" cy="58" r="4" fill="#ff8787" opacity=".6"/>`,

  owl: `<path d="M22 30l8 14M78 30l-8 14" stroke="#7048e8" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="50" cy="56" rx="30" ry="34" fill="#845ef7"/>
    <ellipse cx="50" cy="68" rx="18" ry="18" fill="#d0bfff"/>
    <circle cx="38" cy="46" r="11" fill="#fff"/><circle cx="62" cy="46" r="11" fill="#fff"/>
    <circle cx="38" cy="46" r="5.5" fill="#222"/><circle cx="62" cy="46" r="5.5" fill="#222"/>
    <circle cx="39.5" cy="44.5" r="1.8" fill="#fff"/><circle cx="63.5" cy="44.5" r="1.8" fill="#fff"/>
    <path d="M45 56l5 8 5-8z" fill="#fab005"/>
    <path d="M42 68q4 3 8 0q4 3 8 0M42 76q4 3 8 0q4 3 8 0" stroke="#9775fa" stroke-width="2" fill="none"/>`,

  car: `<path d="M14 62v-10q0-6 6-8l12-2 10-12q3-4 8-4h14q5 0 8 4l8 12 6 2q6 2 6 8v10z" fill="#fa5252"/>
    <path d="M44 32h10v12H36zM58 32h8l6 12H58z" fill="#d0ebff"/>
    <rect x="14" y="58" width="74" height="8" rx="3" fill="#e03131"/>
    <circle cx="32" cy="68" r="10" fill="#343a40"/><circle cx="32" cy="68" r="4" fill="#adb5bd"/>
    <circle cx="72" cy="68" r="10" fill="#343a40"/><circle cx="72" cy="68" r="4" fill="#adb5bd"/>
    <rect x="80" y="50" width="6" height="5" rx="2" fill="#ffe066"/>`,

  rocket: `<path d="M50 10q18 16 18 44v14H32V54q0-28 18-44z" fill="#e9ecef" stroke="#adb5bd" stroke-width="2"/>
    <path d="M50 10q10 9 14 22H36q4-13 14-22z" fill="#fa5252"/>
    <circle cx="50" cy="46" r="8" fill="#4dabf7" stroke="#1971c2" stroke-width="3"/>
    <path d="M32 56l-12 16v6l12-6zM68 56l12 16v6l-12-6z" fill="#fa5252"/>
    <path d="M40 68q10 26 20 0z" fill="#ffa94d"/><path d="M44 68q6 16 12 0z" fill="#ffe066"/>`,

  iceCream: `<path d="M34 50l16 42 16-42z" fill="#e8a04a"/>
    <path d="M38 56l22 8M42 66l14 6M62 56l-22 8M58 66l-14 6" stroke="#c47b28" stroke-width="2"/>
    <circle cx="50" cy="30" r="15" fill="#ffc9de"/>
    <circle cx="38" cy="46" r="13" fill="#b2f2bb"/><circle cx="62" cy="46" r="13" fill="#fff3bf"/>
    <circle cx="50" cy="16" r="5" fill="#e03131"/>
    <g fill="#fff" opacity=".7"><circle cx="44" cy="26" r="2"/><circle cx="34" cy="42" r="2"/><circle cx="58" cy="42" r="2"/></g>`,

  flower: `<path d="M50 60v32" stroke="#2f9e44" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 80q-14-12-22-4 10 10 22 4zM50 74q14-12 22-4-10 10-22 4z" fill="#40c057"/>
    <g fill="#ff8fab">${Array.from({length:6},(_,i)=>`<ellipse cx="50" cy="22" rx="10" ry="15" transform="rotate(${i*60} 50 40)"/>`).join('')}</g>
    <circle cx="50" cy="40" r="10" fill="#ffd43b"/><circle cx="50" cy="40" r="10" fill="none" stroke="#fab005" stroke-width="2"/>`,
  dino: `<path d="M26 64L4 74l24 0z" fill="#40c057"/>
    <rect x="32" y="70" width="9" height="18" rx="4" fill="#37b24d"/><rect x="54" y="70" width="9" height="18" rx="4" fill="#37b24d"/>
    <path d="M30 50l5-10 5 10zM41 47l5-10 5 10zM52 48l5-10 5 10z" fill="#ffd43b"/>
    <ellipse cx="46" cy="64" rx="26" ry="17" fill="#51cf66"/><ellipse cx="46" cy="70" rx="16" ry="9" fill="#d3f9d8"/>
    <path d="M58 58q2-18 8-24l12 2q-4 14-6 28z" fill="#51cf66"/>
    <ellipse cx="74" cy="30" rx="15" ry="12" fill="#51cf66"/>
    <circle cx="77" cy="27" r="3.4" fill="#2b1a10"/><circle cx="78.2" cy="25.8" r="1.2" fill="#fff"/>
    <path d="M80 35q4 2 7-1" stroke="#2b8a3e" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="70" cy="34" rx="3" ry="2" fill="#ff8fab" opacity=".6"/>`,
  ball: `<circle cx="50" cy="50" r="38" fill="#fff" stroke="#343a40" stroke-width="3"/>
    <path d="M50 37l12.4 9-4.7 14.6H42.3L37.6 46z" fill="#343a40"/>
    <path d="M50 37V14M62.4 46l21-7M57.7 60.6l13 18.4M42.3 60.6l-13 18.4M37.6 46l-21-7" stroke="#343a40" stroke-width="2.6"/>
    <path d="M40 13l10 1 10-1M84 36l-1 12M78 74l-9 8M22 74l9 8M16 36l1 12" stroke="#343a40" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 26q8-8 18-10" stroke="#dee2e6" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  plane: `<path d="M44 46L34 18h11l20 22z" fill="#339af0"/>
    <path d="M10 58l66-22q14-4 15 3t-11 12L24 70z" fill="#74c0fc"/>
    <path d="M48 58l-6 24h11l15-28z" fill="#339af0"/><path d="M16 56L8 38h9l12 14z" fill="#ff6b6b"/>
    <circle cx="58" cy="47" r="3.4" fill="#fff"/><circle cx="67" cy="44" r="3.4" fill="#fff"/><circle cx="76" cy="41" r="3.4" fill="#fff"/>
    <path d="M82 38q5-1 6 2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
};

// card back designs, unlocked by stars (see BACKS in logic.js)
// each back carries a small emblem in the same style as the app icons: flat colors, white outline
export const CARD_BACKS = [
  { name: 'Üzüm', css: 'radial-gradient(#ffffff24 1.5px, transparent 1.6px) 0 0 / 12px 12px, #5b2d8e', mark: '#ffc933',
    emblem: '<path d="M12 5c1-2 3-3 5-2-1 2-3 3-5 2z" fill="#8ce99a" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><g fill="#d0bfff" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"><circle cx="9" cy="8" r="2.6"/><circle cx="14.5" cy="8" r="2.6"/><circle cx="6.6" cy="12" r="2.6"/><circle cx="11.8" cy="12" r="2.6"/><circle cx="17" cy="12" r="2.6"/><circle cx="9.2" cy="16" r="2.6"/><circle cx="14.4" cy="16" r="2.6"/><circle cx="11.8" cy="20" r="2.6"/></g>' },
  { name: 'Roket', css: 'radial-gradient(#fff 1px, transparent 1.4px) 0 0 / 18px 18px, radial-gradient(#ffffff88 .8px, transparent 1.2px) 9px 9px / 18px 18px, #1b2a6b', mark: '#fff',
    emblem: '<path d="M10 15h4l-2 6.5z" fill="#ffd43b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M8.6 12.5L5 17l3.6.6zM15.4 12.5L19 17l-3.6.6z" fill="#ff6b6b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 2c4 3 5 8.5 3.6 13H8.4C7 10.5 8 5 12 2z" fill="#fff" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="12" cy="9" r="2.2" fill="#74c0fc" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>' },
  { name: 'Dondurma', css: 'repeating-linear-gradient(90deg, #f06595 0 14px, #f783ac 14px 28px)', mark: '#fff',
    emblem: '<path d="M7.5 12.5h9L12 22.5z" fill="#ffc078" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.5 15l4 0M10.5 17.5h3" stroke="#e8590c" stroke-width="1" stroke-linecap="round"/><circle cx="9" cy="10" r="3.6" fill="#99e9f2" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="15" cy="10" r="3.6" fill="#ffd8a8" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="12" cy="6.2" r="3.8" fill="#ffa8c5" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="12" cy="2.6" r="1.4" fill="#fa5252" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>' },
  { name: 'Dinozor', css: 'radial-gradient(circle at 50% 0, #ffffff22 5px, transparent 5.5px) 0 0 / 14px 10px, #0ca678', mark: '#fff',
    emblem: '<path d="M6 15l-4 4 6-1z" fill="#b2f2bb" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M7.5 10.5l1.5-2.5 1.5 2.5zM10.5 9.6l1.5-2.5 1.5 2.5z" fill="#ffd43b"/><ellipse cx="11" cy="15" rx="6.5" ry="4.6" fill="#b2f2bb" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M14.5 12.5q.5-4 2.5-5.5" stroke="#b2f2bb" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="18" cy="6.6" rx="3.8" ry="3" fill="#b2f2bb" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="18.8" cy="6" r=".9" fill="#2b1a10"/><path d="M8.5 19v2.5M13 19v2.5" stroke="#b2f2bb" stroke-width="2.4" stroke-linecap="round"/>' },
  { name: 'Lavanta', css: 'radial-gradient(circle at 50% 50%, #ffffff26 3px, transparent 3.5px) 0 0 / 14px 14px, #7048e8', mark: '#fff',
    emblem: '<g fill="#fcc2d7" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"><circle cx="12" cy="6" r="3.6"/><circle cx="17.7" cy="10.2" r="3.6"/><circle cx="15.5" cy="17" r="3.6"/><circle cx="8.5" cy="17" r="3.6"/><circle cx="6.3" cy="10.2" r="3.6"/></g><circle cx="12" cy="12" r="3.2" fill="#ffd43b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>' },
  { name: 'Futbol', css: 'repeating-linear-gradient(90deg, #37b24d 0 12px, #2f9e44 12px 24px)', mark: '#fff',
    emblem: '<circle cx="12" cy="12" r="9" fill="#fff" stroke="#fff" stroke-width="1.3"/><circle cx="12" cy="12" r="8.2" fill="none" stroke="#343a40" stroke-width="1"/><path d="M12 8.6l3.2 2.3-1.2 3.8h-4l-1.2-3.8z" fill="#343a40"/><path d="M12 8.6V4M15.2 10.9l4.2-1.4M14 14.7l2.6 3.6M10 14.7l-2.6 3.6M8.8 10.9l-4.2-1.4" stroke="#343a40" stroke-width="1"/>' },
  { name: 'Kalp', css: 'radial-gradient(#ffffff33 2px, transparent 2.5px) 0 0 / 14px 14px, #f06595', mark: '#fff',
    emblem: '<path d="M12 20.5S3.5 15 3.5 9.2A4.4 4.4 0 0 1 12 6.8a4.4 4.4 0 0 1 8.5 2.4C20.5 15 12 20.5 12 20.5z" fill="#ffdeeb" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M7.6 8.6q1-1.4 2.6-1" stroke="#fff" stroke-width="1.3" stroke-linecap="round" fill="none"/>' },
  { name: 'Araba', css: 'repeating-conic-gradient(#343a40 0 25%, #495057 0 50%) 0 0 / 16px 16px', mark: '#fff',
    emblem: '<path d="M2.5 16v-3.5l3.5-1 2.5-4.5h7l3.5 4.5 2.5 1V16z" fill="#ff6b6b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.3 8.3h2.6v3.2H7.6zM13.1 8.3h2l2.2 3.2h-4.2z" fill="#d0ebff"/><circle cx="7" cy="16.4" r="2.5" fill="#343a40" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="17" cy="16.4" r="2.5" fill="#343a40" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M3 13.2h2" stroke="#ffd43b" stroke-width="1.4" stroke-linecap="round"/>' },
  { name: 'Kelebek', css: 'repeating-linear-gradient(-45deg, #ffffff1f 0 6px, transparent 6px 14px), linear-gradient(160deg, #cc5de8, #845ef7)', mark: '#fff',
    emblem: '<path d="M12 11C9 4 2.5 4 3.5 9.5 4.3 13 9 12.5 12 11zM12 11c3-7 9.5-7 8.5-1.5-.8 3.5-5.5 3-8.5 1.5z" fill="#fcc2d7" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 11.5c-3 1-6.5 2-5.5 5.5 1 2.5 4.5 1 5.5-2.5zM12 11.5c3 1 6.5 2 5.5 5.5-1 2.5-4.5 1-5.5-2.5z" fill="#ffd43b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 7.5v11" stroke="#5f3dc4" stroke-width="1.8" stroke-linecap="round"/><path d="M12 7.5l-1.5-3M12 7.5l1.5-3" stroke="#5f3dc4" stroke-width="1" stroke-linecap="round"/>' },
  { name: 'Robot', css: 'radial-gradient(circle, #ffffff40 1.6px, transparent 2px) 0 0 / 16px 16px, linear-gradient(#5c7cfa, #4263eb)', mark: '#fff',
    emblem: '<path d="M12 3v3" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="2.8" r="1.4" fill="#ff6b6b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><rect x="5" y="6" width="14" height="12" rx="3" fill="#dee2e6" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><rect x="7.2" y="8.8" width="3.6" height="3.6" rx="1" fill="#22b8cf"/><rect x="13.2" y="8.8" width="3.6" height="3.6" rx="1" fill="#22b8cf"/><path d="M8.5 15h7" stroke="#495057" stroke-width="1.4" stroke-linecap="round"/><rect x="2.8" y="10" width="2.2" height="4" rx="1" fill="#ffd43b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><rect x="19" y="10" width="2.2" height="4" rx="1" fill="#ffd43b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>' },
  { name: 'Tekboynuz', css: 'radial-gradient(#ffffff55 1px, transparent 1.4px) 0 0 / 12px 12px, linear-gradient(150deg, #faa2c1, #b197fc 55%, #74c0fc)', mark: '#fff',
    emblem: '<path d="M14 2l1.2 7-3 .6z" fill="#ffd43b" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M7 21c-1-5 0-9 3-11 3-2 7-1.5 8.5 1.5 1 2-.5 3.5-2.5 3l-2-.5c0 3 .5 5 1.5 7z" fill="#fff" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M10 10c-3-1-5 1-5.5 4 1.5-1 2.5-1 3.5 0-1 1-1.5 3-1 5" fill="#faa2c1" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="14.6" cy="12" r=".9" fill="#3b1f5c"/>' },
  { name: 'Gökkuşağı', css: 'linear-gradient(135deg, #ff6b6b, #ffd43b, #51cf66, #339af0, #845ef7)', mark: '#fff',
    emblem: '<path d="M12 2.8l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z" fill="#fff" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><circle cx="10" cy="11.5" r=".9" fill="#5b2d8e"/><circle cx="14" cy="11.5" r=".9" fill="#5b2d8e"/><path d="M10.4 13.8q1.6 1.4 3.2 0" stroke="#5b2d8e" stroke-width="1" fill="none" stroke-linecap="round"/>' },
];
export const emblemSVG = b => `<svg viewBox="0 0 24 24" aria-hidden="true">${b.emblem}</svg>`;
export const emblemURL = b => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>${b.emblem}</svg>`)}")`;

export const pictureSVG = name => `<svg viewBox="0 0 100 100" aria-hidden="true">${PICTURES[name]}</svg>`;

// --- Pizza --------------------------------------------------------------

const SAUCE_COLOR = { tomato: '#d9381e', cream: '#f4ead2', pesto: '#5c940d' };

const TOPPING_ART = {
  pepperoni: `<circle r="6.5" fill="#b02a1a"/><circle r="6.5" fill="none" stroke="#8a1c10" stroke-width="1"/><circle cx="-2" cy="-2" r="1.2" fill="#e8703a"/><circle cx="2.5" cy="1.5" r="1" fill="#e8703a"/>`,
  mushroom: `<path d="M-7 0a7 6 0 0 1 14 0z" fill="#d8c3a5"/><rect x="-2.5" y="0" width="5" height="6" rx="1.5" fill="#efe3cf"/><path d="M-7 0h14" stroke="#a68a64" stroke-width="1"/>`,
  olive: `<circle r="4.5" fill="none" stroke="#1d1d1f" stroke-width="3.2"/>`,
  pepper: `<path d="M-7 3q7-10 14 0" stroke="#2f9e44" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  corn: `<ellipse rx="2.6" ry="2" fill="#ffd43b"/><ellipse cx="4" cy="2" rx="2.6" ry="2" fill="#fcc419"/>`,
  tomatoSlice: `<circle r="6" fill="#f03e3e"/><circle r="4.2" fill="#ff8787"/><g fill="#ffe066"><circle cx="-1.8" cy="-1" r=".9"/><circle cx="1.8" cy="-1" r=".9"/><circle cy="2" r=".9"/></g>`,
};

// fixed scatter so the same order always looks the same
function spots(type) {
  const seed = Object.keys(TOPPING_ART).indexOf(type);
  return Array.from({ length: 6 }, (_, i) => {
    const a = i * 2.4 + seed * 1.05;
    const r = 12 + ((i * 7 + seed * 5) % 4) * 6;
    return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r, (i * 53 + seed * 30) % 360];
  });
}

// `fresh` names the layer just added ('sauce', 'cheese' or a topping) so only it plays its entry animation
export function pizzaSVG({ sauce, cheese, toppings }, baked = false, fresh = '') {
  const crust = baked ? '#c98a3e' : '#f1d9a8';
  const anim = (k, cls) => fresh === k ? ` class="${cls}"` : '';
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="47" fill="${crust}"/>
    <circle cx="50" cy="50" r="47" fill="none" stroke="${baked ? '#9c6326' : '#dcbf86'}" stroke-width="2"/>
    <circle cx="50" cy="50" r="40" fill="${baked ? '#d9a35a' : '#f6e4bd'}"/>
    ${sauce ? `<circle cx="50" cy="50" r="40" fill="${SAUCE_COLOR[sauce]}"${anim('sauce', 'spread')}/>` : ''}
    ${cheese ? `<path d="M50 14c10 0 14 6 22 6s12 10 10 18 6 14 2 22-12 8-14 14-12 10-20 8-14 4-22 0-12-10-14-16-8-12-4-20-2-14 6-18 12-4 18-10 6-4 12-4z" fill="${baked ? '#f8c84a' : '#ffe8a3'}" opacity=".95"${anim('cheese', 'melt')}/>` : ''}
    ${toppings.map(t => spots(t).map(([x, y, r], i) => `<g${fresh === t ? ` class="drop" style="animation-delay:${i * 45}ms"` : ''}><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})">${TOPPING_ART[t]}</g></g>`).join('')).join('')}
  </svg>`;
}

// pizza boards, unlocked by stars like the card backs
const plate = inner => `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>${inner}</svg>`).replace(/'/g, '%27')}')`;
const around = (n, r, fn) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return fn(100 + Math.cos(a) * r, 100 + Math.sin(a) * r, a * 180 / Math.PI); }).join('');
const HEART = "M0 4S-6 0-6-3.5A3 3 0 0 1 0-5a3 3 0 0 1 6 1.5C6 0 0 4 0 4z";
export const BOARDS = [
  { name: 'Ahşap', bg: plate(`<circle cx='100' cy='100' r='99' fill='#b9773d'/><circle cx='100' cy='100' r='92' fill='#d9a066'/>
      ${[80, 66, 52, 38].map(r => `<circle cx='100' cy='100' r='${r}' fill='none' stroke='#c98a4f' stroke-width='2'/>`).join('')}
      <path d='M30 70q30-8 50 4M118 140q30 6 48-8' stroke='#c4834a' stroke-width='2' fill='none'/>${around(12, 95, (x, y) => `<circle cx='${x}' cy='${y}' r='2' fill='#8f5626'/>`)}`) },
  { name: 'Mermer', bg: plate(`<circle cx='100' cy='100' r='99' fill='#ced4da'/><circle cx='100' cy='100' r='93' fill='#f8f9fa'/>
      <path d='M14 70q40 10 60-10t70 6M20 130q50-14 80 6t74-20M60 180q20-30 60-28' stroke='#adb5bd' stroke-width='2' fill='none' opacity='.7'/>
      <path d='M40 40q30 20 50 10' stroke='#dee2e6' stroke-width='5' fill='none'/>`) },
  { name: 'Saha', bg: plate(`<clipPath id='c'><circle cx='100' cy='100' r='99'/></clipPath><g clip-path='url(#c)'>${Array.from({ length: 10 }, (_, i) => `<rect x='${i * 20}' width='20' height='200' fill='${i % 2 ? '#2f9e44' : '#37b24d'}'/>`).join('')}</g>
      <circle cx='100' cy='100' r='93' fill='none' stroke='#fff' stroke-width='3'/><circle cx='100' cy='100' r='99' fill='none' stroke='#2b8a3e' stroke-width='4'/>
      <path d='M100 7v186' stroke='#fff' stroke-width='3'/><circle cx='100' cy='100' r='30' fill='none' stroke='#fff' stroke-width='3'/>`) },
  { name: 'Çiçekli', bg: plate(`<circle cx='100' cy='100' r='99' fill='#ff8fab'/>${around(24, 96, (x, y) => `<circle cx='${x}' cy='${y}' r='8' fill='#ff8fab'/>`)}
      <circle cx='100' cy='100' r='90' fill='#fff5f7'/>${around(10, 90, (x, y) => `<g transform='translate(${x} ${y})'>${[0, 72, 144, 216, 288].map(r => `<ellipse cy='-5' rx='3.4' ry='5' fill='#fcc2d7' transform='rotate(${r})'/>`).join('')}<circle r='2.6' fill='#ffd43b'/></g>`)}`) },
  { name: 'Uzay', bg: plate(`<circle cx='100' cy='100' r='99' fill='#364fc7'/><circle cx='100' cy='100' r='93' fill='#1b2a6b'/>
      ${around(18, 87, (x, y, a) => `<circle cx='${x}' cy='${y}' r='${a % 40 < 20 ? 2.2 : 1.3}' fill='#fff'/>`)}
      <circle cx='38' cy='44' r='9' fill='#ffa94d'/><ellipse cx='38' cy='44' rx='15' ry='4' fill='none' stroke='#ffe066' stroke-width='2.5' transform='rotate(-20 38 44)'/>
      <circle cx='166' cy='150' r='6' fill='#74c0fc'/><path d='M160 40l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z' fill='#ffd43b'/>`) },
  { name: 'Kalpli', bg: plate(`<circle cx='100' cy='100' r='99' fill='#f06595'/><circle cx='100' cy='100' r='92' fill='#ffdeeb'/>
      ${around(14, 91, (x, y, a) => `<path d='${HEART}' fill='${a % 51 < 26 ? '#f06595' : '#ffffff'}' transform='translate(${x} ${y}) rotate(${a + 90}) scale(1.3)'/>`)}`) },
];

export const toppingIcon = t => `<svg viewBox="-10 -10 20 20" aria-hidden="true">${TOPPING_ART[t]}</svg>`;
export const sauceIcon = s => `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="${SAUCE_COLOR[s]}" stroke="#ffffff22"/></svg>`;
export const cheeseIcon = () => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 14L16 4l2 10z" fill="#ffd43b"/><circle cx="12" cy="11" r="1.5" fill="#fab005"/><circle cx="8" cy="12" r="1" fill="#fab005"/></svg>`;

// Kitty's outfits (collection): drawn on top of the cat, in the cat's 0..100 space; hats may reach above it
export const COSTUMES = [
  { name: 'Sade', art: '' },
  { name: 'Astronot', art: `<circle cx="50" cy="52" r="47" fill="#d0ebff40" stroke="#fff" stroke-width="4"/>
    <path d="M22 32q8-14 20-19" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8" fill="none"/>
    <path d="M50 5V-7" stroke="#adb5bd" stroke-width="3"/><circle cx="50" cy="-9" r="4.5" fill="#ff6b6b" stroke="#fff" stroke-width="1.5"/>` },
  { name: 'Prenses', art: `<path d="M30 25l-3-21 12 10 11-17 11 17 12-10-3 21z" fill="#ffd43b" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="50" cy="16" r="3.2" fill="#f06595"/><circle cx="37" cy="19" r="2.3" fill="#4dabf7"/><circle cx="63" cy="19" r="2.3" fill="#51cf66"/>` },
  { name: 'Kral', art: `<path d="M31 22q0-20 19-20t19 20z" fill="#c92a2a" stroke="#fff" stroke-width="2"/>
    <path d="M27 25l-2-16 9 7 7-13 9 10 9-10 7 13 9-7-2 16z" fill="#fcc419" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="50" cy="-4" r="4" fill="#fcc419" stroke="#fff" stroke-width="1.5"/>
    <rect x="23" y="21" width="54" height="9" rx="4.5" fill="#fff" stroke="#e9ecef" stroke-width="1"/>
    <circle cx="50" cy="15" r="3" fill="#4dabf7"/><circle cx="38" cy="17" r="2.2" fill="#e03131"/><circle cx="62" cy="17" r="2.2" fill="#e03131"/>` },
  { name: 'Çiçek tacı', art: `${[22, 34, 46, 58, 70, 80].map((x, i) => `<g transform="translate(${x} ${[22, 15, 12, 12, 15, 22][i]})">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-4.5" rx="3.4" ry="4.8" fill="${['#ff8fab', '#ffd43b', '#b197fc', '#ff8fab', '#74c0fc', '#ffd43b'][i]}" stroke="#fff" stroke-width="1" transform="rotate(${r})"/>`).join('')}<circle r="2.4" fill="#fff"/></g>`).join('')}
    <path d="M14 26q10-4 14 2M86 26q-10-4-14 2" stroke="#51cf66" stroke-width="3" fill="none" stroke-linecap="round"/>` },
  { name: 'Prens', art: `<path d="M29 24q1-23 21-23t21 23z" fill="#4263eb" stroke="#fff" stroke-width="2"/>
    <path d="M40 6q10 6 20 0" stroke="#748ffc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="25" y="19" width="50" height="10" rx="3.5" fill="#ffd43b" stroke="#fff" stroke-width="2"/>
    <circle cx="37" cy="24" r="2.4" fill="#e03131"/><circle cx="50" cy="24" r="2.8" fill="#51cf66"/><circle cx="63" cy="24" r="2.4" fill="#e03131"/>
    <circle cx="50" cy="-1" r="4" fill="#ffd43b" stroke="#fff" stroke-width="1.5"/>` },
  { name: 'Peri', art: `<path d="M8 50Q-6 30 4 16q14 4 16 30zM92 50q14-20 4-34-14 4-16 30z" fill="#d0ebff" stroke="#fff" stroke-width="2" opacity=".9"/>
    <path d="M50 6V-6" stroke="#ffd43b" stroke-width="2.5"/><path d="M50 -16l2.4 5 5.4.6-4 3.6 1.1 5.3L50 -4.2l-4.9 2.7 1.1-5.3-4-3.6 5.4-.6z" fill="#ffd43b" stroke="#fff" stroke-width="1.2"/>
    ${[[28, 74], [72, 74], [20, 40], [80, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}` },
];
export const catSVG = (outfit = 0) => `<svg viewBox="0 -16 100 116" aria-hidden="true">${PICTURES.cat}${COSTUMES[outfit]?.art || ''}</svg>`;
